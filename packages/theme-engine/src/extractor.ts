import { hexToOklch, normalizeHex, rgbToHex, rgbToOklch } from "./color.js";

export interface ExtractedLogoPalette {
  primary: string;
  accent: string;
  swatches: string[];
  sampleCount: number;
}

interface Bucket {
  rSum: number;
  gSum: number;
  bSum: number;
  count: number;
  chromaSum: number;
}

function hueDistance(h1: number, h2: number): number {
  const diff = Math.abs(h1 - h2) % 360;
  return diff > 180 ? 360 - diff : diff;
}

/**
 * Deterministic quantized logo palette extractor for Canvas RGBA pixel buffers.
 * Filters out transparent pixels and pure white/near-black canvas margins,
 * scores buckets by coverage + perceptual chroma, and returns a harmonious
 * primary + secondary/accent pair.
 */
export function extractPaletteFromPixels(
  rgba: Uint8ClampedArray,
  stride = 4
): ExtractedLogoPalette {
  const buckets = new Map<string, Bucket>();
  let sampled = 0;

  const step = Math.max(1, stride) * 4;
  for (let i = 0; i < rgba.length; i += step) {
    const r = rgba[i] ?? 0;
    const g = rgba[i + 1] ?? 0;
    const b = rgba[i + 2] ?? 0;
    const a = rgba[i + 3] ?? 255;

    if (a < 140) continue;
    // Skip pure white/near-white and pure black backgrounds
    if (r > 242 && g > 242 && b > 242) continue;
    if (r < 14 && g < 14 && b < 14) continue;

    sampled++;
    const ok = rgbToOklch({ r, g, b });
    // Quantize into 5-bit per channel (32x32x32)
    const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.rSum += r;
      existing.gSum += g;
      existing.bSum += b;
      existing.count += 1;
      existing.chromaSum += ok.c;
    } else {
      buckets.set(key, {
        rSum: r,
        gSum: g,
        bSum: b,
        count: 1,
        chromaSum: ok.c,
      });
    }
  }

  if (buckets.size === 0) {
    return {
      primary: "#c8102e",
      accent: "#d97706",
      swatches: ["#c8102e", "#d97706"],
      sampleCount: 0,
    };
  }

  const ranked = Array.from(buckets.values())
    .map((bucket) => {
      const hex = rgbToHex({
        r: bucket.rSum / bucket.count,
        g: bucket.gSum / bucket.count,
        b: bucket.bSum / bucket.count,
      });
      const ok = hexToOklch(hex);
      const avgChroma = bucket.chromaSum / bucket.count;
      // Favor dominant colors that also carry clear brand identity (chroma)
      const score = bucket.count * (0.35 + avgChroma * 4.5);
      return { hex, ok, count: bucket.count, score };
    })
    .sort((a, b) => b.score - a.score);

  const distinct: typeof ranked = [];
  for (const item of ranked) {
    const tooClose = distinct.some(
      (d) =>
        hueDistance(d.ok.h, item.ok.h) < 22 &&
        Math.abs(d.ok.l - item.ok.l) < 0.18
    );
    if (!tooClose) {
      distinct.push(item);
    }
    if (distinct.length >= 6) break;
  }

  const primary = distinct[0]?.hex ?? "#c8102e";
  const primaryOk = hexToOklch(primary);

  // Pick accent that has distinct hue separation from primary
  const accentCandidate =
    distinct.slice(1).find((d) => hueDistance(d.ok.h, primaryOk.h) >= 32) ??
    distinct[1];

  const accent = accentCandidate?.hex ?? "#d97706";

  return {
    primary,
    accent,
    swatches: distinct.map((d) => d.hex),
    sampleCount: sampled,
  };
}

/**
 * Extracts brand hex colors from an SVG string (fill / stroke / stop-color attributes).
 */
export function extractPaletteFromSvg(svgText: string): ExtractedLogoPalette {
  const matches = svgText.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) ?? [];
  const counts = new Map<string, number>();

  for (const raw of matches) {
    let hex: string;
    try {
      hex = normalizeHex(raw);
    } catch {
      continue;
    }
    if (hex === "#ffffff" || hex === "#000000" || hex === "#fafafa" || hex === "#f8fafc") {
      continue;
    }
    counts.set(hex, (counts.get(hex) ?? 0) + 1);
  }

  const sorted = Array.from(counts.entries())
    .map(([hex, count]) => ({ hex, count, ok: hexToOklch(hex) }))
    .sort((a, b) => b.count * (0.4 + b.ok.c * 4) - a.count * (0.4 + a.ok.c * 4));

  if (sorted.length === 0) {
    return {
      primary: "#c8102e",
      accent: "#d97706",
      swatches: ["#c8102e", "#d97706"],
      sampleCount: 0,
    };
  }

  const primary = sorted[0]!.hex;
  const primaryOk = sorted[0]!.ok;
  const accent =
    sorted.slice(1).find((c) => hueDistance(c.ok.h, primaryOk.h) >= 28)?.hex ??
    sorted[1]?.hex ??
    "#d97706";

  return {
    primary,
    accent,
    swatches: sorted.slice(0, 6).map((s) => s.hex),
    sampleCount: matches.length,
  };
}
