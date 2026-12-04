import * as React from "react";
import {
  DEFAULT_GOV_DEGREE,
  GOV_DEGREES_BY_ID,
  isGovDegree,
  swapPrimaryAccent,
  type CompiledTheme,
  type GovDegree,
} from "@ragam-ui/theme-engine";
import { DEFAULT_THEME_ID, getThemeById } from "@ragam-ui/registry";

export type ColorMode = "light" | "dark";
export type FontScale = 100 | 115 | 130;
export type LocaleCode = "id" | "en";

interface ThemeContextValue {
  activeTheme: CompiledTheme;
  customTheme: CompiledTheme | null;
  customEmblemUrl: string | null;
  mode: ColorMode;
  radius: string;
  govDegree: GovDegree;
  fontScale: FontScale;
  highContrast: boolean;
  reducedMotion: boolean;
  locale: LocaleCode;
  swapped: boolean;
  setThemeById: (id: string) => void;
  applyCustomTheme: (theme: CompiledTheme, emblemUrl?: string | null) => void;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
  setRadius: (radius: string) => void;
  setGovDegree: (degree: GovDegree) => void;
  setFontScale: (scale: FontScale) => void;
  setHighContrast: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  setLocale: (locale: LocaleCode) => void;
  toggleSwap: () => void;
  getShareUrl: () => string;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function readInitialQuery() {
  if (typeof window === "undefined") {
    return { theme: null, mode: null, swap: false, radius: null, gov: null };
  }
  const params = new URLSearchParams(window.location.search);
  const theme = params.get("theme");
  const mode = params.get("mode");
  const swap = params.get("swap") === "1";
  const radius = params.get("radius");
  const gov = params.get("gov");
  return { theme, mode, swap, radius, gov };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const initialQuery = React.useMemo(() => readInitialQuery(), []);

  const [themeId, setThemeId] = React.useState<string>(() => {
    if (initialQuery.theme && getThemeById(initialQuery.theme)) {
      return initialQuery.theme;
    }
    if (typeof window === "undefined") return DEFAULT_THEME_ID;
    const saved = window.localStorage.getItem("ragam:theme-id");
    return saved && getThemeById(saved) ? saved : DEFAULT_THEME_ID;
  });

  const [customTheme, setCustomTheme] = React.useState<CompiledTheme | null>(null);
  const [customEmblemUrl, setCustomEmblemUrl] = React.useState<string | null>(null);
  const [swapped, setSwapped] = React.useState<boolean>(() => initialQuery.swap);

  const [mode, setModeState] = React.useState<ColorMode>(() => {
    if (initialQuery.mode === "dark" || initialQuery.mode === "light") {
      return initialQuery.mode;
    }
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("ragam:mode");
    return saved === "dark" ? "dark" : "light";
  });

  const [govDegree, setGovDegreeState] = React.useState<GovDegree>(() => {
    if (isGovDegree(initialQuery.gov)) return initialQuery.gov;
    if (typeof window === "undefined") return DEFAULT_GOV_DEGREE;
    const saved = window.localStorage.getItem("ragam:gov");
    return isGovDegree(saved) ? saved : DEFAULT_GOV_DEGREE;
  });

  const [fontScale, setFontScaleState] = React.useState<FontScale>(() => {
    if (typeof window === "undefined") return 100;
    const saved = Number(window.localStorage.getItem("ragam:scale"));
    return saved === 115 || saved === 130 ? saved : 100;
  });

  const [highContrast, setHighContrastState] = React.useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("ragam:contrast") === "high";
  });

  const [reducedMotion, setReducedMotionState] = React.useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("ragam:motion") === "reduce";
  });

  const [locale, setLocaleState] = React.useState<LocaleCode>(() => {
    if (typeof window === "undefined") return "id";
    return window.localStorage.getItem("ragam:locale") === "en" ? "en" : "id";
  });

  const [radius, setRadiusState] = React.useState<string>(() => {
    const allowed = ["0rem", "0.1875rem", "0.375rem", "0.5rem", "0.625rem", "0.75rem"];
    if (initialQuery.radius && allowed.includes(initialQuery.radius)) {
      return initialQuery.radius;
    }
    const initGov = isGovDegree(initialQuery.gov)
      ? initialQuery.gov
      : typeof window !== "undefined" && isGovDegree(window.localStorage.getItem("ragam:gov"))
        ? (window.localStorage.getItem("ragam:gov") as GovDegree)
        : DEFAULT_GOV_DEGREE;
    return GOV_DEGREES_BY_ID[initGov].radius;
  });

  const baseTheme = React.useMemo(() => {
    if (customTheme && themeId === "__custom__") return customTheme;
    return getThemeById(themeId) ?? getThemeById(DEFAULT_THEME_ID)!;
  }, [themeId, customTheme]);

  const activeTheme = React.useMemo(
    () => (swapped ? swapPrimaryAccent(baseTheme) : baseTheme),
    [baseTheme, swapped]
  );

  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    const tokens = mode === "dark" ? activeTheme.oklch.dark : activeTheme.oklch.light;
    for (const [key, value] of Object.entries(tokens)) {
      root.style.setProperty(`--${key}`, key === "radius" ? radius : value);
    }
    if (highContrast) {
      const hc =
        mode === "dark"
          ? {
              background: "#000000",
              foreground: "#ffffff",
              card: "#0a0a0a",
              "card-foreground": "#ffffff",
              muted: "#181818",
              "muted-foreground": "#ededed",
              border: "#ffffff",
              input: "#ffffff",
            }
          : {
              background: "#ffffff",
              foreground: "#000000",
              card: "#ffffff",
              "card-foreground": "#000000",
              muted: "#f2f2f2",
              "muted-foreground": "#1f1f1f",
              border: "#000000",
              input: "#000000",
            };
      for (const [k, v] of Object.entries(hc)) {
        root.style.setProperty(`--${k}`, v);
      }
    }
    root.dataset.ragamTheme = activeTheme.seed.id;
    root.dataset.ragamGov = govDegree;
    root.dataset.ragamScale = String(fontScale);
    root.dataset.ragamContrast = highContrast ? "high" : "normal";
    root.dataset.ragamMotion = reducedMotion ? "reduce" : "normal";
    root.lang = locale;
    window.localStorage.setItem("ragam:mode", mode);
    window.localStorage.setItem("ragam:gov", govDegree);
    window.localStorage.setItem("ragam:scale", String(fontScale));
    window.localStorage.setItem("ragam:contrast", highContrast ? "high" : "normal");
    window.localStorage.setItem("ragam:motion", reducedMotion ? "reduce" : "normal");
    window.localStorage.setItem("ragam:locale", locale);
    if (themeId !== "__custom__") {
      window.localStorage.setItem("ragam:theme-id", themeId);
      // Sync URL search params cleanly for shareable links without creating history spam
      const url = new URL(window.location.href);
      if (themeId === DEFAULT_THEME_ID) url.searchParams.delete("theme");
      else url.searchParams.set("theme", themeId);
      if (mode === "light") url.searchParams.delete("mode");
      else url.searchParams.set("mode", mode);
      if (!swapped) url.searchParams.delete("swap");
      else url.searchParams.set("swap", "1");
      if (govDegree === DEFAULT_GOV_DEGREE) url.searchParams.delete("gov");
      else url.searchParams.set("gov", govDegree);
      if (radius === GOV_DEGREES_BY_ID[govDegree].radius) url.searchParams.delete("radius");
      else url.searchParams.set("radius", radius);
      const nextSearch = url.searchParams.toString();
      const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ""}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.replaceState({}, "", nextUrl);
      }
    }
  }, [activeTheme, mode, radius, govDegree, fontScale, highContrast, reducedMotion, locale, themeId, swapped]);

  const setThemeById = React.useCallback((id: string) => {
    if (getThemeById(id)) {
      setThemeId(id);
      setSwapped(false);
    }
  }, []);

  const setGovDegree = React.useCallback((degree: GovDegree) => {
    setGovDegreeState(degree);
    setRadiusState(GOV_DEGREES_BY_ID[degree].radius);
  }, []);

  const applyCustomTheme = React.useCallback(
    (theme: CompiledTheme, emblemUrl?: string | null) => {
      setCustomTheme(theme);
      setCustomEmblemUrl(emblemUrl ?? null);
      setThemeId("__custom__");
      setSwapped(false);
    },
    []
  );

  const toggleMode = React.useCallback(() => {
    setModeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const toggleSwap = React.useCallback(() => {
    setSwapped((prev) => !prev);
  }, []);

  const getShareUrl = React.useCallback(() => {
    if (typeof window === "undefined") return "https://staging.ragam-ui.pages.dev";
    const url = new URL(window.location.href);
    if (themeId !== "__custom__") url.searchParams.set("theme", themeId);
    if (mode === "dark") url.searchParams.set("mode", "dark");
    if (swapped) url.searchParams.set("swap", "1");
    url.searchParams.set("gov", govDegree);
    return url.toString();
  }, [themeId, mode, swapped, govDegree]);

  const value = React.useMemo(
    () => ({
      activeTheme,
      customTheme,
      customEmblemUrl: themeId === "__custom__" ? customEmblemUrl : null,
      mode,
      radius,
      govDegree,
      fontScale,
      highContrast,
      reducedMotion,
      locale,
      swapped,
      setThemeById,
      applyCustomTheme,
      toggleMode,
      setMode: setModeState,
      setRadius: setRadiusState,
      setGovDegree,
      setFontScale: setFontScaleState,
      setHighContrast: setHighContrastState,
      setReducedMotion: setReducedMotionState,
      setLocale: setLocaleState,
      toggleSwap,
      getShareUrl,
    }),
    [
      activeTheme,
      customTheme,
      customEmblemUrl,
      mode,
      radius,
      govDegree,
      fontScale,
      highContrast,
      reducedMotion,
      locale,
      swapped,
      setThemeById,
      applyCustomTheme,
      toggleMode,
      setGovDegree,
      toggleSwap,
      getShareUrl,
      themeId,
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useRagamTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useRagamTheme must be used within ThemeProvider");
  return ctx;
}
