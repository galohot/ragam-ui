import {
  clamp,
  contrastRatio,
  hexToOklch,
  hexToOklchCss,
  normalizeHex,
  oklchToHex,
  pickReadableForeground,
  tuneLightnessForContrast,
} from "./color.js";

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
    primaryOnBackground: number;
    accentForegroundOnAccent: number;
    passesAA: boolean;
  };
  dark: {
    foregroundOnBackground: number;
    primaryForegroundOnPrimary: number;
    primaryOnBackground: number;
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
): {
  lightBg: string;
  lightCard: string;
  lightFg: string;
  lightMuted: string;
  lightMutedFg: string;
  lightBorder: string;
  darkBg: string;
  darkCard: string;
  darkFg: string;
  darkMuted: string;
  darkMutedFg: string;
  darkBorder: string;
} {
  const chroma = tint === "slate" ? 0.008 : tint === "stone" || tint === "warm" ? 0.006 : 0.003;
  const baseHue = tint === "warm" || tint === "stone" ? 65 : tint === "slate" ? 255 : hue;
  return {
    lightBg: tint === "warm" ? "#fcfbf9" : "#ffffff",
    lightCard: "#ffffff",
    lightFg: "#09090b",
    lightMuted: oklchToHex({ l: 0.962, c: chroma, h: baseHue }),
    lightMutedFg: "#52525b",
    lightBorder: oklchToHex({ l: 0.905, c: chroma * 1.4, h: baseHue }),
    darkBg: "#09090b",
    darkCard: oklchToHex({ l: 0.148, c: chroma * 1.2, h: baseHue }),
    darkFg: "#fafafa",
    darkMuted: oklchToHex({ l: 0.215, c: chroma * 1.4, h: baseHue }),
    darkMutedFg: "#a1a1aa",
    darkBorder: oklchToHex({ l: 0.265, c: chroma * 1.5, h: baseHue }),
  };
}

function toOklchTokenMap(map: TokenMap): TokenMap {
  const out = {} as TokenMap;
  for (const [k, v] of Object.entries(map) as [keyof TokenMap, string][]) {
    out[k] = k === "radius" ? v : hexToOklchCss(v);
  }
  return out;
}

export function compileTheme(seed: ThemeSeed): CompiledTheme {
  const rawPrimary = normalizeHex(seed.primary);
  const rawAccent = normalizeHex(seed.accent);
  const primaryOk = hexToOklch(rawPrimary);
  const accentOk = hexToOklch(rawAccent);
  const radius = seed.radius ?? "0.5rem";

  const n = tintNeutral(primaryOk.h, seed.neutralTint);

  // Light mode: ensure primary has >= 4.9:1 against lightBg so both primary-on-bg
  // and pure-white primary-foreground-on-primary strictly clear WCAG AA (>= 4.5:1).
  const lightPrimary = tuneLightnessForContrast(rawPrimary, n.lightBg, "darker", 4.9);
  const lightPrimaryFg = pickReadableForeground(lightPrimary, "#ffffff", "#09090b");

  // Subtle tinted secondary/accent surfaces for light mode (shadcn style)
  const lightSecondary = oklchToHex({
    l: 0.955,
    c: clamp(primaryOk.c * 0.16, 0.005, 0.028),
    h: primaryOk.h,
  });
  const lightSecondaryFg = tuneLightnessForContrast(lightPrimary, lightSecondary, "darker", 5.0);

  const lightAccent = oklchToHex({
    l: 0.95,
    c: clamp(accentOk.c * 0.22, 0.008, 0.036),
    h: accentOk.h,
  });
  const lightAccentFg = tuneLightnessForContrast(rawAccent, lightAccent, "darker", 5.0);

  const lightDestructive = "#dc2626";
  const lightDestructiveFg = "#ffffff";

  // Dark mode: lift dark brand primaries so they glow cleanly on #09090b while
  // strictly clearing WCAG AA (>= 4.5:1) for both primary-on-bg and foreground-on-primary.
  const darkPrimaryBase = oklchToHex({
    l: clamp(Math.max(primaryOk.l, 0.72), 0.7, 0.84),
    c: clamp(primaryOk.c * 0.9, 0.04, 0.18),
    h: primaryOk.h,
  });
  const darkPrimary = tuneLightnessForContrast(darkPrimaryBase, n.darkBg, "lighter", 5.2);
  const darkPrimaryFg = pickReadableForeground(darkPrimary, "#ffffff", "#09090b");

  const darkSecondary = oklchToHex({
    l: 0.225,
    c: clamp(primaryOk.c * 0.18, 0.008, 0.03),
    h: primaryOk.h,
  });
  const darkSecondaryFg = "#f4f4f5";

  const darkAccent = oklchToHex({
    l: 0.24,
    c: clamp(accentOk.c * 0.25, 0.01, 0.04),
    h: accentOk.h,
  });
  const darkAccentFg = "#fafafa";

  const darkDestructive = "#ef4444";
  const darkDestructiveFg = "#09090b";

  // Chart palette derived harmonically from primary + accent
  const chart3Light = oklchToHex({ l: 0.56, c: 0.13, h: (primaryOk.h + 135) % 360 });
  const chart4Light = oklchToHex({ l: 0.64, c: 0.14, h: (accentOk.h + 45) % 360 });
  const chart5Light = oklchToHex({ l: 0.52, c: 0.12, h: (primaryOk.h + 240) % 360 });

  const chart3Dark = oklchToHex({ l: 0.72, c: 0.14, h: (primaryOk.h + 135) % 360 });
  const chart4Dark = oklchToHex({ l: 0.76, c: 0.14, h: (accentOk.h + 45) % 360 });
  const chart5Dark = oklchToHex({ l: 0.7, c: 0.13, h: (primaryOk.h + 240) % 360 });

  const lightAccentStrip = tuneLightnessForContrast(rawAccent, n.lightBg, "darker", 3.0);
  const darkAccentStrip = tuneLightnessForContrast(rawAccent, n.darkBg, "lighter", 4.5);

  const light: TokenMap = {
    background: n.lightBg,
    foreground: n.lightFg,
    card: n.lightCard,
    "card-foreground": n.lightFg,
    popover: n.lightCard,
    "popover-foreground": n.lightFg,
    primary: lightPrimary,
    "primary-foreground": lightPrimaryFg,
    secondary: lightSecondary,
    "secondary-foreground": lightSecondaryFg,
    muted: n.lightMuted,
    "muted-foreground": n.lightMutedFg,
    accent: lightAccent,
    "accent-foreground": lightAccentFg,
    destructive: lightDestructive,
    "destructive-foreground": lightDestructiveFg,
    border: n.lightBorder,
    input: n.lightBorder,
    ring: lightPrimary,
    "chart-1": lightPrimary,
    "chart-2": lightAccentStrip,
    "chart-3": chart3Light,
    "chart-4": chart4Light,
    "chart-5": chart5Light,
    sidebar: n.lightMuted,
    "sidebar-foreground": n.lightFg,
    "sidebar-primary": lightPrimary,
    "sidebar-primary-foreground": lightPrimaryFg,
    "sidebar-accent": lightSecondary,
    "sidebar-accent-foreground": lightSecondaryFg,
    "sidebar-border": n.lightBorder,
    "sidebar-ring": lightPrimary,
    "ragam-accent-strip": lightAccentStrip,
    "ragam-gold": "#b45309",
    "ragam-kop-border": lightPrimary,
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
    secondary: darkSecondary,
    "secondary-foreground": darkSecondaryFg,
    muted: n.darkMuted,
    "muted-foreground": n.darkMutedFg,
    accent: darkAccent,
    "accent-foreground": darkAccentFg,
    destructive: darkDestructive,
    "destructive-foreground": darkDestructiveFg,
    border: n.darkBorder,
    input: n.darkBorder,
    ring: darkPrimary,
    "chart-1": darkPrimary,
    "chart-2": darkAccentStrip,
    "chart-3": chart3Dark,
    "chart-4": chart4Dark,
    "chart-5": chart5Dark,
    sidebar: n.darkCard,
    "sidebar-foreground": n.darkFg,
    "sidebar-primary": darkPrimary,
    "sidebar-primary-foreground": darkPrimaryFg,
    "sidebar-accent": darkSecondary,
    "sidebar-accent-foreground": darkSecondaryFg,
    "sidebar-border": n.darkBorder,
    "sidebar-ring": darkPrimary,
    "ragam-accent-strip": darkAccentStrip,
    "ragam-gold": "#fbbf24",
    "ragam-kop-border": darkPrimary,
    radius,
  };

  const lightAudit = {
    foregroundOnBackground: Number(contrastRatio(light.foreground, light.background).toFixed(2)),
    primaryForegroundOnPrimary: Number(
      contrastRatio(light["primary-foreground"], light.primary).toFixed(2)
    ),
    primaryOnBackground: Number(contrastRatio(light.primary, light.background).toFixed(2)),
    accentForegroundOnAccent: Number(
      contrastRatio(light["accent-foreground"], light.accent).toFixed(2)
    ),
  };

  const darkAudit = {
    foregroundOnBackground: Number(contrastRatio(dark.foreground, dark.background).toFixed(2)),
    primaryForegroundOnPrimary: Number(
      contrastRatio(dark["primary-foreground"], dark.primary).toFixed(2)
    ),
    primaryOnBackground: Number(contrastRatio(dark.primary, dark.background).toFixed(2)),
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
        lightAudit.primaryOnBackground >= 4.5 &&
        lightAudit.accentForegroundOnAccent >= 4.5,
    },
    dark: {
      ...darkAudit,
      passesAA:
        darkAudit.foregroundOnBackground >= 4.5 &&
        darkAudit.primaryForegroundOnPrimary >= 4.5 &&
        darkAudit.primaryOnBackground >= 4.5 &&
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
    audit,
  };
}

export function emitThemeCss(
  theme: CompiledTheme,
  options: { selector?: string; format?: "oklch" | "hex"; includeThemeBlock?: boolean } = {}
): string {
  const format = options.format ?? "oklch";
  const tokens = format === "oklch" ? theme.oklch : theme.hex;
  const selector = options.selector ?? ":root";
  const darkSelector =
    selector === ":root" ? ".dark" : `.dark ${selector}, ${selector}.dark`;

  const renderVars = (map: TokenMap) =>
    Object.entries(map)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n");

  const blocks = [
    `/* ragam/ui theme: ${theme.seed.name} (${theme.seed.acronym}) */`,
    `${selector} {\n${renderVars(tokens.light)}\n}`,
    `${darkSelector} {\n${renderVars(tokens.dark)}\n}`,
  ];

  if (options.includeThemeBlock) {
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
