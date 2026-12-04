import {
  clamp,
  contrastRatio,
  hexToHslChannels,
  hexToOklch,
  hexToOklchCss,
  normalizeHex,
  oklchToHex,
  tuneLightnessForContrast,
} from "./color.js";
import { emitGovDegreeCss, type GovDegree } from "./gov-degree.js";

export type ThemeCategory =
  | "national"
  | "kementerian"
  | "lembaga"
  | "provinsi"
  | "ecosystem"
  | "custom";

export type EmblemMotif =
  | "shield"
  | "star"
  | "arch"
  | "diamond"
  | "crest"
  | "wave"
  | "compass"
  | "pillars";

export interface LogoSwatch {
  hex: string;
  pct: number;
}

export interface LogoSourceMeta {
  file: string;
  url: string;
}

export interface ThemeSeed {
  id: string;
  name: string;
  shortName: string;
  acronym: string;
  category: ThemeCategory;
  region?: string;
  provinceCode?: string;
  primary: string;
  accent: string;
  logoPalette?: LogoSwatch[];
  logoSource?: LogoSourceMeta;
  neutralTint?: "zinc" | "slate" | "stone" | "warm";
  radius?: string;
  portalUrl?: string;
  tagline: string;
  motif: EmblemMotif;
  keywords?: string[];
}

export interface TokenMap {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  "primary-ink": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  border: string;
  input: string;
  ring: string;
  "chart-1": string;
  "chart-2": string;
  "chart-3": string;
  "chart-4": string;
  "chart-5": string;
  sidebar: string;
  "sidebar-foreground": string;
  "sidebar-primary": string;
  "sidebar-primary-foreground": string;
  "sidebar-accent": string;
  "sidebar-accent-foreground": string;
  "sidebar-border": string;
  "sidebar-ring": string;
  "ragam-accent-strip": string;
  "ragam-gold": string;
  "ragam-kop-border": string;
  radius: string;
}

export interface ContrastAudit {
  light: {
    foregroundOnBackground: number;
    primaryForegroundOnPrimary: number;
    primaryInkOnBackground: number;
    accentForegroundOnAccent: number;
    passesAA: boolean;
  };
  dark: {
    foregroundOnBackground: number;
    primaryForegroundOnPrimary: number;
    primaryInkOnBackground: number;
    accentForegroundOnAccent: number;
    passesAA: boolean;
  };
}

export interface CompiledTheme {
  seed: ThemeSeed;
  hex: {
    light: TokenMap;
    dark: TokenMap;
  };
  oklch: {
    light: TokenMap;
    dark: TokenMap;
  };
  hsl: {
    light: TokenMap;
    dark: TokenMap;
  };
  audit: ContrastAudit;
}

export interface ShadcnRegistryTheme {
  $schema: string;
  name: string;
  type: "registry:theme";
  title: string;
  description: string;
  meta: {
    acronym: string;
    category: ThemeCategory;
    region?: string;
    provinceCode?: string;
    portalUrl?: string;
    motif: EmblemMotif;
    wcagAA: boolean;
    logoPalette: LogoSwatch[];
    logoSource?: LogoSourceMeta;
  };
  cssVars: {
    theme: Record<string, string>;
    light: Record<string, string>;
    dark: Record<string, string>;
  };
}

function tintNeutral(
  hue: number,
  tint: ThemeSeed["neutralTint"] = "zinc"
) {
  const chroma = tint === "slate" ? 0.007 : tint === "stone" || tint === "warm" ? 0.005 : 0.002;
  const baseHue = tint === "warm" || tint === "stone" ? 65 : tint === "slate" ? 255 : hue;
  return {
    lightBg: tint === "warm" ? "#fcfbf9" : "#ffffff",
    lightCard: "#ffffff",
    lightFg: "#09090b",
    lightMuted: oklchToHex({ l: 0.962, c: chroma, h: baseHue }),
    lightMutedFg: "#52525b",
    lightBorder: oklchToHex({ l: 0.905, c: chroma * 1.3, h: baseHue }),
    darkBg: "#09090b",
    darkCard: oklchToHex({ l: 0.145, c: chroma * 1.1, h: baseHue }),
    darkFg: "#fafafa",
    darkMuted: oklchToHex({ l: 0.21, c: chroma * 1.3, h: baseHue }),
    darkMutedFg: "#a1a1aa",
    darkBorder: oklchToHex({ l: 0.265, c: chroma * 1.4, h: baseHue }),
  };
}

function toOklchTokenMap(map: TokenMap): TokenMap {
  const out = {} as TokenMap;
  for (const [k, v] of Object.entries(map) as [keyof TokenMap, string][]) {
    out[k] = k === "radius" ? v : hexToOklchCss(v);
  }
  return out;
}

function toHslTokenMap(map: TokenMap): TokenMap {
  const out = {} as TokenMap;
  for (const [k, v] of Object.entries(map) as [keyof TokenMap, string][]) {
    out[k] = k === "radius" ? v : hexToHslChannels(v);
  }
  return out;
}

/**
 * Preserves the authentic extracted logo hue/saturation for `--primary` while
 * guaranteeing the chosen button foreground (`#ffffff` or `#09090b`) clears
 * WCAG AA (>= 4.6:1). Never turns bright golds/yellows (like Kemlu #febc01 or
 * UI #fddd04) into muddy brown!
 */
function preserveAuthenticPrimary(rawHex: string): { primary: string; foreground: string } {
  const normalized = normalizeHex(rawHex);
  const wRatio = contrastRatio("#ffffff", normalized);
  const bRatio = contrastRatio("#09090b", normalized);

  if (Math.max(wRatio, bRatio) >= 4.6) {
    return {
      primary: normalized,
      foreground: wRatio >= bRatio ? "#ffffff" : "#09090b",
    };
  }

  // Only tiny nudge (<= 0.04 L) if color sits in the exact 0.175-0.19 luminance dead-zone
  const ok = hexToOklch(normalized);
  const dir = bRatio >= wRatio ? "lighter" : "darker";
  const fg = dir === "lighter" ? "#09090b" : "#ffffff";
  const adjusted = tuneLightnessForContrast(
    oklchToHex({ l: ok.l, c: ok.c, h: ok.h }),
    fg,
    dir,
    4.7
  );
  return { primary: adjusted, foreground: fg };
}

export function compileTheme(seed: ThemeSeed): CompiledTheme {
  const rawPrimary = normalizeHex(seed.primary);
  const rawAccent = normalizeHex(seed.accent);
  const primaryOk = hexToOklch(rawPrimary);
  const accentOk = hexToOklch(rawAccent);
  const radius = seed.radius ?? "0.5rem";
  const n = tintNeutral(primaryOk.h, seed.neutralTint);

  // Light Mode: authentic primary color with guaranteed AA button text
  const lightBtn = preserveAuthenticPrimary(rawPrimary);
  const lightPrimary = lightBtn.primary;
  const lightPrimaryFg = lightBtn.foreground;

  // Light primary-ink: always >= 4.6:1 readable as text/links on lightBg.
  // If rawPrimary is bright yellow/cyan (e.g. Kemlu gold #febc01) and rawAccent is darker/readable
  // (e.g. Kemlu royal blue #4a64c5), use the readable logo companion for ink!
  let lightPrimaryInk: string;
  if (contrastRatio(rawPrimary, n.lightBg) >= 4.6) {
    lightPrimaryInk = rawPrimary;
  } else if (contrastRatio(rawAccent, n.lightBg) >= 4.6) {
    lightPrimaryInk = rawAccent;
  } else {
    lightPrimaryInk = tuneLightnessForContrast(rawPrimary, n.lightBg, "darker", 4.8);
  }

  // Subtle tinted secondary surface
  const lightSecondary = oklchToHex({
    l: 0.955,
    c: clamp(primaryOk.c * 0.18, 0.005, 0.032),
    h: primaryOk.h,
  });
  const lightSecondaryFg = tuneLightnessForContrast(lightPrimaryInk, lightSecondary, "darker", 4.8);

  const lightAccent = oklchToHex({
    l: 0.948,
    c: clamp(accentOk.c * 0.22, 0.008, 0.038),
    h: accentOk.h,
  });
  const lightAccentFg = tuneLightnessForContrast(rawAccent, lightAccent, "darker", 4.8);

  // Dark Mode: keep bright golds/cyans vibrant as-is; lift dark navies/greens cleanly so they pop on #09090b
  const darkPrimaryRaw =
    contrastRatio(rawPrimary, n.darkBg) >= 5.0
      ? rawPrimary
      : oklchToHex({
          l: clamp(Math.max(primaryOk.l, 0.72), 0.7, 0.84),
          c: clamp(primaryOk.c * 0.92, 0.05, 0.19),
          h: primaryOk.h,
        });
  const darkPrimaryLifted = tuneLightnessForContrast(darkPrimaryRaw, n.darkBg, "lighter", 5.0);
  const darkBtn = preserveAuthenticPrimary(darkPrimaryLifted);
  const darkPrimary = darkBtn.primary;
  const darkPrimaryFg = darkBtn.foreground;
  const darkPrimaryInk = tuneLightnessForContrast(darkPrimary, n.darkBg, "lighter", 5.0);

  const darkSecondary = oklchToHex({
    l: 0.225,
    c: clamp(primaryOk.c * 0.2, 0.008, 0.034),
    h: primaryOk.h,
  });
  const darkSecondaryFg = "#f4f4f5";

  const darkAccent = oklchToHex({
    l: 0.24,
    c: clamp(accentOk.c * 0.25, 0.01, 0.042),
    h: accentOk.h,
  });
  const darkAccentFg = "#fafafa";

  // Seed chart colors directly from the authentic extracted logo palette!
  const logoHexes = (seed.logoPalette ?? [])
    .map((s) => {
      try {
        return normalizeHex(s.hex);
      } catch {
        return null;
      }
    })
    .filter((x): x is string => Boolean(x));

  const c1Light = logoHexes[0] ?? lightPrimary;
  const c2Light = logoHexes[1] ?? rawAccent;
  const c3Light =
    logoHexes[2] ?? oklchToHex({ l: 0.56, c: 0.13, h: (primaryOk.h + 135) % 360 });
  const c4Light =
    logoHexes[3] ?? oklchToHex({ l: 0.64, c: 0.14, h: (accentOk.h + 45) % 360 });
  const c5Light =
    logoHexes[4] ?? oklchToHex({ l: 0.52, c: 0.12, h: (primaryOk.h + 240) % 360 });

  const liftForDarkChart = (hex: string) =>
    contrastRatio(hex, n.darkBg) >= 4.2
      ? hex
      : tuneLightnessForContrast(hex, n.darkBg, "lighter", 4.5);

  const light: TokenMap = {
    background: n.lightBg,
    foreground: n.lightFg,
    card: n.lightCard,
    "card-foreground": n.lightFg,
    popover: n.lightCard,
    "popover-foreground": n.lightFg,
    primary: lightPrimary,
    "primary-foreground": lightPrimaryFg,
    "primary-ink": lightPrimaryInk,
    secondary: lightSecondary,
    "secondary-foreground": lightSecondaryFg,
    muted: n.lightMuted,
    "muted-foreground": n.lightMutedFg,
    accent: lightAccent,
    "accent-foreground": lightAccentFg,
    destructive: "#dc2626",
    "destructive-foreground": "#ffffff",
    border: n.lightBorder,
    input: n.lightBorder,
    ring: lightPrimaryInk,
    "chart-1": c1Light,
    "chart-2": c2Light,
    "chart-3": c3Light,
    "chart-4": c4Light,
    "chart-5": c5Light,
    sidebar: n.lightMuted,
    "sidebar-foreground": n.lightFg,
    "sidebar-primary": lightPrimary,
    "sidebar-primary-foreground": lightPrimaryFg,
    "sidebar-accent": lightSecondary,
    "sidebar-accent-foreground": lightSecondaryFg,
    "sidebar-border": n.lightBorder,
    "sidebar-ring": lightPrimaryInk,
    "ragam-accent-strip": rawAccent,
    "ragam-gold": "#b45309",
    "ragam-kop-border": lightPrimaryInk,
    radius,
  };

  const dark: TokenMap = {
    background: n.darkBg,
    foreground: n.darkFg,
    card: n.darkCard,
    "card-foreground": n.darkFg,
    popover: n.darkCard,
    "popover-foreground": n.darkFg,
    primary: darkPrimary,
    "primary-foreground": darkPrimaryFg,
    "primary-ink": darkPrimaryInk,
    secondary: darkSecondary,
    "secondary-foreground": darkSecondaryFg,
    muted: n.darkMuted,
    "muted-foreground": n.darkMutedFg,
    accent: darkAccent,
    "accent-foreground": darkAccentFg,
    destructive: "#ef4444",
    "destructive-foreground": "#09090b",
    border: n.darkBorder,
    input: n.darkBorder,
    ring: darkPrimaryInk,
    "chart-1": liftForDarkChart(c1Light),
    "chart-2": liftForDarkChart(c2Light),
    "chart-3": liftForDarkChart(c3Light),
    "chart-4": liftForDarkChart(c4Light),
    "chart-5": liftForDarkChart(c5Light),
    sidebar: n.darkCard,
    "sidebar-foreground": n.darkFg,
    "sidebar-primary": darkPrimary,
    "sidebar-primary-foreground": darkPrimaryFg,
    "sidebar-accent": darkSecondary,
    "sidebar-accent-foreground": darkSecondaryFg,
    "sidebar-border": n.darkBorder,
    "sidebar-ring": darkPrimaryInk,
    "ragam-accent-strip": liftForDarkChart(rawAccent),
    "ragam-gold": "#fbbf24",
    "ragam-kop-border": darkPrimaryInk,
    radius,
  };

  const lightAudit = {
    foregroundOnBackground: Number(contrastRatio(light.foreground, light.background).toFixed(2)),
    primaryForegroundOnPrimary: Number(
      contrastRatio(light["primary-foreground"], light.primary).toFixed(2)
    ),
    primaryInkOnBackground: Number(contrastRatio(light["primary-ink"], light.background).toFixed(2)),
    accentForegroundOnAccent: Number(
      contrastRatio(light["accent-foreground"], light.accent).toFixed(2)
    ),
  };

  const darkAudit = {
    foregroundOnBackground: Number(contrastRatio(dark.foreground, dark.background).toFixed(2)),
    primaryForegroundOnPrimary: Number(
      contrastRatio(dark["primary-foreground"], dark.primary).toFixed(2)
    ),
    primaryInkOnBackground: Number(contrastRatio(dark["primary-ink"], dark.background).toFixed(2)),
    accentForegroundOnAccent: Number(
      contrastRatio(dark["accent-foreground"], dark.accent).toFixed(2)
    ),
  };

  const audit: ContrastAudit = {
    light: {
      ...lightAudit,
      passesAA:
        lightAudit.foregroundOnBackground >= 4.5 &&
        lightAudit.primaryForegroundOnPrimary >= 4.5 &&
        lightAudit.primaryInkOnBackground >= 4.5 &&
        lightAudit.accentForegroundOnAccent >= 4.5,
    },
    dark: {
      ...darkAudit,
      passesAA:
        darkAudit.foregroundOnBackground >= 4.5 &&
        darkAudit.primaryForegroundOnPrimary >= 4.5 &&
        darkAudit.primaryInkOnBackground >= 4.5 &&
        darkAudit.accentForegroundOnAccent >= 4.5,
    },
  };

  return {
    seed,
    hex: { light, dark },
    oklch: {
      light: toOklchTokenMap(light),
      dark: toOklchTokenMap(dark),
    },
    hsl: {
      light: toHslTokenMap(light),
      dark: toHslTokenMap(dark),
    },
    audit,
  };
}

/**
 * Re-compiles a theme with its Primary and Accent seed colors swapped.
 * Ideal for multi-hue K/L/P/D emblems (e.g. Kemlu Gold <-> Diplomatic Royal Blue).
 */
export function swapPrimaryAccent(theme: CompiledTheme): CompiledTheme {
  const swappedPalette = theme.seed.logoPalette
    ? [
        ...(theme.seed.logoPalette[1] ? [theme.seed.logoPalette[1]] : []),
        ...(theme.seed.logoPalette[0] ? [theme.seed.logoPalette[0]] : []),
        ...theme.seed.logoPalette.slice(2),
      ]
    : undefined;

  return compileTheme({
    ...theme.seed,
    primary: theme.seed.accent,
    accent: theme.seed.primary,
    logoPalette: swappedPalette,
  });
}

export function emitThemeCss(
  theme: CompiledTheme,
  options: {
    selector?: string;
    format?: "oklch" | "hsl" | "hex";
    includeThemeBlock?: boolean;
    gov?: GovDegree;
  } = {}
): string {
  const format = options.format ?? "oklch";
  const tokens = format === "oklch" ? theme.oklch : format === "hsl" ? theme.hsl : theme.hex;
  const selector = options.selector ?? ":root";
  const darkSelector =
    selector === ":root" ? ".dark" : `.dark ${selector}, ${selector}.dark`;

  const renderVars = (map: TokenMap) =>
    Object.entries(map)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n");

  const sourceComment = theme.seed.logoSource
    ? `/* Extracted from official logo: ${theme.seed.logoSource.file} */`
    : `/* ragam/ui curated national/ecosystem preset */`;

  const formatNote =
    format === "hsl"
      ? `/* Tailwind CSS v3 HSL channels — use with hsl(var(--primary)) */`
      : format === "hex"
        ? `/* Framework-agnostic Hex CSS custom properties */`
        : `/* Tailwind CSS v4 OKLCH custom properties */`;

  const blocks = [
    `/* ragam/ui theme: ${theme.seed.name} (${theme.seed.acronym}) */\n${sourceComment}\n${formatNote}`,
    `${selector} {\n${renderVars(tokens.light)}\n}`,
    `${darkSelector} {\n${renderVars(tokens.dark)}\n}`,
  ];

  if (options.includeThemeBlock && format === "oklch") {
    blocks.push(
      `@theme inline {\n` +
        `  --color-background: var(--background);\n` +
        `  --color-foreground: var(--foreground);\n` +
        `  --color-card: var(--card);\n` +
        `  --color-card-foreground: var(--card-foreground);\n` +
        `  --color-popover: var(--popover);\n` +
        `  --color-popover-foreground: var(--popover-foreground);\n` +
        `  --color-primary: var(--primary);\n` +
        `  --color-primary-foreground: var(--primary-foreground);\n` +
        `  --color-primary-ink: var(--primary-ink);\n` +
        `  --color-secondary: var(--secondary);\n` +
        `  --color-secondary-foreground: var(--secondary-foreground);\n` +
        `  --color-muted: var(--muted);\n` +
        `  --color-muted-foreground: var(--muted-foreground);\n` +
        `  --color-accent: var(--accent);\n` +
        `  --color-accent-foreground: var(--accent-foreground);\n` +
        `  --color-destructive: var(--destructive);\n` +
        `  --color-destructive-foreground: var(--destructive-foreground);\n` +
        `  --color-border: var(--border);\n` +
        `  --color-input: var(--input);\n` +
        `  --color-ring: var(--ring);\n` +
        `  --radius-sm: calc(var(--radius) - 4px);\n` +
        `  --radius-md: calc(var(--radius) - 2px);\n` +
        `  --radius-lg: var(--radius);\n` +
        `  --radius-xl: calc(var(--radius) + 4px);\n` +
        `}`
    );
  }

  if (options.gov) {
    blocks.push(emitGovDegreeCss(options.gov));
  }

  return blocks.join("\n\n");
}

export function emitShadcnThemeJson(theme: CompiledTheme): ShadcnRegistryTheme {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `ragam-theme-${theme.seed.id}`,
    type: "registry:theme",
    title: theme.seed.name,
    description: theme.seed.tagline,
    meta: {
      acronym: theme.seed.acronym,
      category: theme.seed.category,
      region: theme.seed.region,
      provinceCode: theme.seed.provinceCode,
      portalUrl: theme.seed.portalUrl,
      motif: theme.seed.motif,
      wcagAA: theme.audit.light.passesAA && theme.audit.dark.passesAA,
      logoPalette: theme.seed.logoPalette ?? [
        { hex: theme.seed.primary, pct: 65 },
        { hex: theme.seed.accent, pct: 35 },
      ],
      logoSource: theme.seed.logoSource,
    },
    cssVars: {
      theme: {
        radius: theme.oklch.light.radius,
      },
      light: { ...theme.oklch.light },
      dark: { ...theme.oklch.dark },
    },
  };
}
