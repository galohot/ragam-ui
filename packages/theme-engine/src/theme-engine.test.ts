import { describe, expect, it } from "vitest";
import {
  compileTheme,
  contrastRatio,
  emitShadcnThemeJson,
  emitThemeCss,
  emitW3cDesignTokens,
  extractPaletteFromPixels,
  extractPaletteFromSvg,
  hexToOklch,
  oklchToHex,
  swapPrimaryAccent,
} from "./index.js";

describe("@ragam-ui/theme-engine", () => {
  it("round-trips sRGB hex through OKLCH within small rounding tolerance", () => {
    const samples = ["#c8102e", "#003d79", "#0f766e", "#d97706", "#18181b"];
    for (const hex of samples) {
      const roundTripped = oklchToHex(hexToOklch(hex));
      expect(contrastRatio(hex, roundTripped)).toBeLessThan(1.03);
    }
  });

  it("enforces WCAG AA >= 4.5:1 for very dark and very bright brand primaries in both modes", () => {
    const extremeSeeds = [
      { primary: "#001b44", accent: "#f5c518" },
      { primary: "#facc15", accent: "#38bdf8" },
      { primary: "#c8102e", accent: "#111827" },
    ];

    for (const pair of extremeSeeds) {
      const compiled = compileTheme({
        id: "test",
        name: "Test Instansi",
        shortName: "Test",
        acronym: "TST",
        category: "custom",
        primary: pair.primary,
        accent: pair.accent,
        tagline: "Test tagline",
        motif: "shield",
      });

      expect(compiled.audit.light.passesAA).toBe(true);
      expect(compiled.audit.dark.passesAA).toBe(true);
      expect(compiled.audit.light.primaryInkOnBackground).toBeGreaterThanOrEqual(4.5);
      expect(compiled.audit.light.primaryForegroundOnPrimary).toBeGreaterThanOrEqual(4.5);
      expect(compiled.audit.dark.primaryInkOnBackground).toBeGreaterThanOrEqual(4.5);
      expect(compiled.audit.dark.primaryForegroundOnPrimary).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("preserves authentic bright gold/yellow brand colors like Kemlu without muddying them", () => {
    const kemlu = compileTheme({
      id: "kemenlu",
      name: "Kementerian Luar Negeri",
      shortName: "Kemenlu",
      acronym: "KEMENLU",
      category: "kementerian",
      primary: "#febc01",
      accent: "#4a64c5",
      logoPalette: [
        { hex: "#febc01", pct: 41.4 },
        { hex: "#4a64c5", pct: 33.4 },
        { hex: "#006e27", pct: 5.9 },
      ],
      tagline: "Caraka Bhuwana.",
      motif: "compass",
    });
    expect(kemlu.hex.light.primary).toBe("#febc01");
    expect(kemlu.hex.light["primary-foreground"]).toBe("#09090b");
    expect(kemlu.hex.light["primary-ink"]).toBe("#4a64c5");
    expect(kemlu.audit.light.passesAA).toBe(true);
    expect(kemlu.audit.dark.passesAA).toBe(true);
  });

  it("extracts dominant primary and distinct accent from pixel buffer", () => {
    const rgba = new Uint8ClampedArray(100 * 4);
    for (let i = 0; i < 100; i++) {
      const offset = i * 4;
      if (i < 60) {
        rgba[offset] = 0;
        rgba[offset + 1] = 74;
        rgba[offset + 2] = 153;
        rgba[offset + 3] = 255;
      } else if (i < 90) {
        rgba[offset] = 234;
        rgba[offset + 1] = 179;
        rgba[offset + 2] = 8;
        rgba[offset + 3] = 255;
      } else {
        rgba[offset] = 255;
        rgba[offset + 1] = 255;
        rgba[offset + 2] = 255;
        rgba[offset + 3] = 255;
      }
    }
    const palette = extractPaletteFromPixels(rgba, 1);
    expect(palette.sampleCount).toBe(90);
    expect(palette.swatches.length).toBeGreaterThanOrEqual(2);
    expect(hexToOklch(palette.primary).h).toBeGreaterThan(220);
    expect(hexToOklch(palette.accent).h).toBeLessThan(120);
  });

  it("extracts brand palette from SVG markup", () => {
    const svg = `<svg><rect fill="#ffffff"/><path fill="#00529b"/><path fill="#00529b"/><circle fill="#f39200"/></svg>`;
    const palette = extractPaletteFromSvg(svg);
    expect(palette.primary).toBe("#00529b");
    expect(palette.accent).toBe("#f39200");
  });

  it("emits valid OKLCH CSS and shadcn registry JSON", () => {
    const compiled = compileTheme({
      id: "indonesia",
      name: "Republik Indonesia",
      shortName: "Indonesia",
      acronym: "RI",
      category: "national",
      primary: "#c8102e",
      accent: "#b45309",
      tagline: "Identitas nasional Merah Putih.",
      motif: "star",
    });
    const css = emitThemeCss(compiled, { includeThemeBlock: true });
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("@theme inline {");
    expect(css).toContain("oklch(");

    const json = emitShadcnThemeJson(compiled);
    expect(json.type).toBe("registry:theme");
    expect(json.meta.wcagAA).toBe(true);
    expect(json.cssVars.light.primary).toContain("oklch(");
  });

  it("supports Tailwind v3 HSL emission, plain hex emission, and primary/accent swap", () => {
    const kemlu = compileTheme({
      id: "kemenlu",
      name: "Kementerian Luar Negeri",
      shortName: "Kemenlu",
      acronym: "KEMENLU",
      category: "kementerian",
      primary: "#febc01",
      accent: "#4a64c5",
      tagline: "Caraka Bhuwana.",
      motif: "compass",
    });

    const hslCss = emitThemeCss(kemlu, { format: "hsl" });
    expect(hslCss).toContain("Tailwind CSS v3 HSL");
    expect(hslCss).toMatch(/--primary:\s+\d+\.\d+\s+\d+\.\d+%\s+\d+\.\d+%;/);

    const hexCss = emitThemeCss(kemlu, { format: "hex" });
    expect(hexCss).toContain("--primary: #febc01;");

    const swapped = swapPrimaryAccent(kemlu);
    expect(swapped.hex.light.primary).toBe("#4a64c5");
    expect(swapped.hex.light["primary-foreground"]).toBe("#ffffff");
    expect(swapped.audit.light.passesAA).toBe(true);
    expect(swapped.audit.dark.passesAA).toBe(true);
  });

  it("emits all 4 Gov Register degrees (modern, civic, birokrasi, protokoler)", async () => {
    const { GOV_DEGREES, emitGovDegreeCss } = await import("./index.js");
    expect(GOV_DEGREES.map((g) => g.id)).toEqual([
      "modern",
      "civic",
      "birokrasi",
      "protokoler",
    ]);
    const allCss = emitGovDegreeCss();
    expect(allCss).toContain('[data-ragam-gov="modern"]');
    expect(allCss).toContain('[data-ragam-gov="civic"]');
    expect(allCss).toContain('[data-ragam-gov="birokrasi"]');
    expect(allCss).toContain('[data-ragam-gov="protokoler"]');
    expect(allCss).toContain("Newsreader");
  });

  it("emits W3C DTCG design tokens JSON compatible with Figma Variables", () => {
    const kemlu = compileTheme({
      id: "kemenlu",
      name: "Kementerian Luar Negeri",
      shortName: "Kemenlu",
      acronym: "KEMLU",
      category: "kementerian",
      primary: "#FEBC01",
      accent: "#4A64C5",
      tagline: "Diplomatic identity",
      motif: "compass",
    });
    const tokens = emitW3cDesignTokens(kemlu, "protokoler");
    expect(tokens.$extensions["dev.ragam-ui"].govDegree).toBe("protokoler");
    expect(tokens.$extensions["dev.ragam-ui"].wcagAA).toBe(true);
    expect(tokens.color.light.primary?.$type).toBe("color");
    expect(tokens.color.light.primary?.$value).toMatch(/^#[0-9a-f]{6}$/i);
    expect(tokens.gov.radius.$value).toBe("0rem");
    expect(tokens.gov.fontHeading.$value).toContain("Newsreader");
  });
});
