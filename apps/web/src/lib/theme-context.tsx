import * as React from "react";
import { swapPrimaryAccent, type CompiledTheme } from "@ragam-ui/theme-engine";
import { DEFAULT_THEME_ID, getThemeById } from "@ragam-ui/registry";

export type ColorMode = "light" | "dark";

interface ThemeContextValue {
  activeTheme: CompiledTheme;
  customTheme: CompiledTheme | null;
  customEmblemUrl: string | null;
  mode: ColorMode;
  radius: string;
  swapped: boolean;
  setThemeById: (id: string) => void;
  applyCustomTheme: (theme: CompiledTheme, emblemUrl?: string | null) => void;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
  setRadius: (radius: string) => void;
  toggleSwap: () => void;
  getShareUrl: () => string;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function readInitialQuery() {
  if (typeof window === "undefined") {
    return { theme: null, mode: null, swap: false, radius: null };
  }
  const params = new URLSearchParams(window.location.search);
  const theme = params.get("theme");
  const mode = params.get("mode");
  const swap = params.get("swap") === "1";
  const radius = params.get("radius");
  return { theme, mode, swap, radius };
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

  const [radius, setRadiusState] = React.useState<string>(() => {
    const allowed = ["0rem", "0.375rem", "0.5rem", "0.75rem"];
    return initialQuery.radius && allowed.includes(initialQuery.radius)
      ? initialQuery.radius
      : "0.5rem";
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
    root.dataset.ragamTheme = activeTheme.seed.id;
    window.localStorage.setItem("ragam:mode", mode);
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
      if (radius === "0.5rem") url.searchParams.delete("radius");
      else url.searchParams.set("radius", radius);
      const nextSearch = url.searchParams.toString();
      const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ""}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.replaceState({}, "", nextUrl);
      }
    }
  }, [activeTheme, mode, radius, themeId, swapped]);

  const setThemeById = React.useCallback((id: string) => {
    if (getThemeById(id)) {
      setThemeId(id);
      setSwapped(false);
    }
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
    return url.toString();
  }, [themeId, mode, swapped]);

  const value = React.useMemo(
    () => ({
      activeTheme,
      customTheme,
      customEmblemUrl: themeId === "__custom__" ? customEmblemUrl : null,
      mode,
      radius,
      swapped,
      setThemeById,
      applyCustomTheme,
      toggleMode,
      setMode: setModeState,
      setRadius: setRadiusState,
      toggleSwap,
      getShareUrl,
    }),
    [
      activeTheme,
      customTheme,
      customEmblemUrl,
      mode,
      radius,
      swapped,
      setThemeById,
      applyCustomTheme,
      toggleMode,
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
