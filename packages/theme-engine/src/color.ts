export interface Rgb {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
}

export interface Oklch {
  l: number; // 0..1
  c: number; // 0..0.4
  h: number; // 0..360
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function normalizeHex(input: string): string {
  const cleaned = input.trim().replace(/^#/, "");
  if (cleaned.length === 3) {
    return `#${cleaned[0]}${cleaned[0]}${cleaned[1]}${cleaned[1]}${cleaned[2]}${cleaned[2]}`.toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  throw new Error(`Invalid hex color: ${input}`);
}

export function hexToRgb(hex: string): Rgb {
  const normalized = normalizeHex(hex).slice(1);
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const toHex = (n: number) =>
    clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function sRgbChannelToLinear(c255: number): number {
  const c = clamp(c255 / 255, 0, 1);
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearChannelToSrgb(lin: number): number {
  const c = clamp(lin, 0, 1);
  const s = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  return clamp(Math.round(s * 255), 0, 255);
}

export function relativeLuminance(rgb: Rgb): number {
  const r = sRgbChannelToLinear(rgb.r);
  const g = sRgbChannelToLinear(rgb.g);
  const b = sRgbChannelToLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexToRgb(hexA));
  const lumB = relativeLuminance(hexToRgb(hexB));
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function rgbToOklch(rgb: Rgb): Oklch {
  const r = sRgbChannelToLinear(rgb.r);
  const g = sRgbChannelToLinear(rgb.g);
  const b = sRgbChannelToLinear(rgb.b);

  const l_ = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m_ = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s_ = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l = Math.cbrt(l_);
  const m = Math.cbrt(m_);
  const s = Math.cbrt(s_);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bOk = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const C = Math.sqrt(a * a + bOk * bOk);
  let H = (Math.atan2(bOk, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    l: clamp(L, 0, 1),
    c: C < 0.0001 ? 0 : C,
    h: C < 0.0001 ? 0 : H,
  };
}

export function oklchToRgb(oklch: Oklch): Rgb {
  const L = clamp(oklch.l, 0, 1);
  const C = Math.max(0, oklch.c);
  const hRad = ((oklch.h % 360) * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const bOk = C * Math.sin(hRad);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * bOk;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * bOk;
  const s_ = L - 0.0894841775 * a - 1.291485548 * bOk;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  return {
    r: linearChannelToSrgb(r),
    g: linearChannelToSrgb(g),
    b: linearChannelToSrgb(b),
  };
}

export function hexToOklch(hex: string): Oklch {
  return rgbToOklch(hexToRgb(hex));
}

export function oklchToHex(oklch: Oklch): string {
  return rgbToHex(oklchToRgb(oklch));
}

export function formatOklch(oklch: Oklch): string {
  const l = oklch.l.toFixed(3);
  const c = oklch.c.toFixed(3);
  const h = oklch.c < 0.001 ? "0" : oklch.h.toFixed(1);
  return `oklch(${l} ${c} ${h})`;
}

export function hexToOklchCss(hex: string): string {
  return formatOklch(hexToOklch(hex));
}

export function rgbToHslChannels(rgb: Rgb): string {
  const r = clamp(rgb.r / 255, 0, 1);
  const g = clamp(rgb.g / 255, 0, 1);
  const b = clamp(rgb.b / 255, 0, 1);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
  }

  return `${h.toFixed(1)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`;
}

export function hexToHslChannels(hex: string): string {
  return rgbToHslChannels(hexToRgb(hex));
}

export function pickReadableForeground(
  bgHex: string,
  lightCandidate = "#fafafa",
  darkCandidate = "#09090b"
): string {
  const lightRatio = contrastRatio(lightCandidate, bgHex);
  const darkRatio = contrastRatio(darkCandidate, bgHex);
  return lightRatio >= darkRatio ? lightCandidate : darkCandidate;
}

export function tuneLightnessForContrast(
  baseHex: string,
  againstBgHex: string,
  direction: "darker" | "lighter",
  minRatio = 4.5
): string {
  if (contrastRatio(baseHex, againstBgHex) >= minRatio) {
    return normalizeHex(baseHex);
  }
  const oklch = hexToOklch(baseHex);
  const step = direction === "darker" ? -0.02 : 0.02;
  let current = { ...oklch };
  for (let i = 0; i < 48; i++) {
    current = {
      l: clamp(current.l + step, 0.12, 0.96),
      c: clamp(current.c * (current.l > 0.85 || current.l < 0.25 ? 0.94 : 1), 0, 0.28),
      h: current.h,
    };
    const hex = oklchToHex(current);
    if (contrastRatio(hex, againstBgHex) >= minRatio) {
      return hex;
    }
  }
  return direction === "darker" ? "#18181b" : "#f4f4f5";
}
