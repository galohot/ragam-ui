import * as React from "react";
import type { CompiledTheme } from "@ragam-ui/theme-engine";
import { DEFAULT_THEME_ID, getThemeById } from "@ragam-ui/registry";

export type ColorMode = "light" | "dark";

interface ThemeContextValue {
  activeTheme: CompiledTheme;
  customTheme: CompiledTheme | null;
  customEmblemUrl: string | null;
  mode: ColorMode;
  radius: string;
  setThemeById: (id: string) => void;
  applyCustomTheme: (theme: CompiledTheme, emblemUrl?: string | null) => void;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
  setRadius: (radius: string) => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = React.useState<string>(() => {
    if (typeof window === "undefined") return DEFAULT_THEME_ID;
    const saved = window.localStorage.getItem("ragam:theme-id");
    return saved && getThemeById(saved) ? saved : DEFAULT_THEME_ID;
  });

  const [customTheme, setCustomTheme] = React.useState<CompiledTheme | null>(null);
  const [customEmblemUrl, setCustomEmblemUrl] = React.useState<string | null>(null);

  const [mode, setModeState] = React.useState<ColorMode>(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("ragam:mode");
    return saved === "dark" ? "dark" : "light";
  });

  const [radius, setRadiusState] = React.useState<string>("0.5rem");

  const activeTheme = React.useMemo(() => {
    if (customTheme && themeId === "__custom__") return customTheme;
    return getThemeById(themeId) ?? getThemeById(DEFAULT_THEME_ID)!;
  }, [themeId, customTheme]);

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
    }
  }, [activeTheme, mode, radius, themeId]);

  const setThemeById = React.useCallback((id: string) => {
    if (getThemeById(id)) {
      setThemeId(id);
    }
  }, []);

  const applyCustomTheme = React.useCallback(
    (theme: CompiledTheme, emblemUrl?: string | null) => {
      setCustomTheme(theme);
      setCustomEmblemUrl(emblemUrl ?? null);
      setThemeId("__custom__");
    },
    []
  );

  const toggleMode = React.useCallback(() => {
    setModeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const value = React.useMemo(
    () => ({
      activeTheme,
      customTheme,
      customEmblemUrl: themeId === "__custom__" ? customEmblemUrl : null,
      mode,
      radius,
      setThemeById,
      applyCustomTheme,
      toggleMode,
      setMode: setModeState,
      setRadius: setRadiusState,
    }),
    [activeTheme, customTheme, customEmblemUrl, mode, radius, setThemeById, applyCustomTheme, toggleMode, themeId]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useRagamTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useRagamTheme must be used within ThemeProvider");
  return ctx;
}
