import { compileTheme, type CompiledTheme, type ThemeCategory, type ThemeSeed } from "@ragam-ui/theme-engine";
import { NATIONAL_THEMES } from "./national.js";
import { KEMENTERIAN_THEMES } from "./kementerian.js";
import { LEMBAGA_THEMES } from "./lembaga.js";
import { PROVINSI_THEMES } from "./provinsi.js";
import { ECOSYSTEM_THEMES } from "./ecosystem.js";
import { EXTRACTED_OFFICIAL_PALETTES } from "./extracted-palettes.js";

function hydrateOfficialPalette(seed: ThemeSeed): ThemeSeed {
  const extracted = EXTRACTED_OFFICIAL_PALETTES[seed.id];
  if (!extracted) {
    return {
      ...seed,
      logoPalette: seed.logoPalette ?? [
        { hex: seed.primary, pct: 68 },
        { hex: seed.accent, pct: 32 },
      ],
    };
  }
  return {
    ...seed,
    primary: extracted.primary,
    accent: extracted.accent,
    logoPalette: extracted.logoPalette,
    logoSource: extracted.logoSource,
  };
}

export const ALL_THEME_SEEDS: ThemeSeed[] = [
  ...NATIONAL_THEMES,
  ...KEMENTERIAN_THEMES,
  ...LEMBAGA_THEMES,
  ...PROVINSI_THEMES,
  ...ECOSYSTEM_THEMES,
].map(hydrateOfficialPalette);

export const ALL_THEMES: CompiledTheme[] = ALL_THEME_SEEDS.map(compileTheme);

export const THEMES_BY_ID: Record<string, CompiledTheme> = Object.fromEntries(
  ALL_THEMES.map((t) => [t.seed.id, t])
);

export const DEFAULT_THEME_ID = "indonesia";

export const THEME_COUNTS: Record<ThemeCategory | "all", number> = {
  all: ALL_THEMES.length,
  national: NATIONAL_THEMES.length,
  kementerian: KEMENTERIAN_THEMES.length,
  lembaga: LEMBAGA_THEMES.length,
  provinsi: PROVINSI_THEMES.length,
  ecosystem: ECOSYSTEM_THEMES.length,
  custom: 0,
};

export function getThemeById(id: string): CompiledTheme | undefined {
  return THEMES_BY_ID[id];
}

export function searchThemes(
  query: string,
  category: ThemeCategory | "all" = "all"
): CompiledTheme[] {
  const q = query.trim().toLowerCase();
  return ALL_THEMES.filter((theme) => {
    if (category !== "all" && theme.seed.category !== category) return false;
    if (!q) return true;
    const haystack = [
      theme.seed.id,
      theme.seed.name,
      theme.seed.shortName,
      theme.seed.acronym,
      theme.seed.region ?? "",
      theme.seed.provinceCode ?? "",
      theme.seed.tagline,
      ...(theme.seed.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export {
  NATIONAL_THEMES,
  KEMENTERIAN_THEMES,
  LEMBAGA_THEMES,
  PROVINSI_THEMES,
  ECOSYSTEM_THEMES,
  EXTRACTED_OFFICIAL_PALETTES,
};
