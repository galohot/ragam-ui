import * as React from "react";
import { ThemeProvider } from "@/lib/theme-context";
import { SiteFooter, SiteHeader, type RoutePath } from "@/components/layout/site-chrome";
import { CommandPalette } from "@/components/layout/command-palette";
import { HomePage } from "@/pages/home-page";
import { ThemesPage } from "@/pages/themes-page";
import { StudioPage } from "@/pages/studio-page";
import { ComponentsPage } from "@/pages/components-page";
import { BlocksPage } from "@/pages/blocks-page";
import { AiPage } from "@/pages/ai-page";
import { DocsPage } from "@/pages/docs-page";

const VALID_ROUTES: RoutePath[] = [
  "/",
  "/themes",
  "/studio",
  "/components",
  "/blocks",
  "/ai",
  "/docs",
];

function getInitialRoute(): RoutePath {
  if (typeof window === "undefined") return "/";
  const path = window.location.pathname as RoutePath;
  return VALID_ROUTES.includes(path) ? path : "/";
}

function AppShell() {
  const [route, setRoute] = React.useState<RoutePath>(getInitialRoute);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [selectedComponent, setSelectedComponent] = React.useState("nik-input");

  const navigate = React.useCallback((next: RoutePath) => {
    setRoute(next);
    if (typeof window !== "undefined" && window.location.pathname !== next) {
      window.history.pushState({}, "", next);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  React.useEffect(() => {
    const onPop = () => setRoute(getInitialRoute());
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <SiteHeader
        currentPath={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="min-w-0 flex-1">
        {route === "/" && <HomePage onNavigate={navigate} />}
        {route === "/themes" && <ThemesPage />}
        {route === "/studio" && <StudioPage />}
        {route === "/components" && (
          <ComponentsPage
            selectedName={selectedComponent}
            onSelectName={setSelectedComponent}
          />
        )}
        {route === "/blocks" && <BlocksPage />}
        {route === "/ai" && <AiPage />}
        {route === "/docs" && <DocsPage />}
      </main>

      <SiteFooter onNavigate={navigate} />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onSelectComponent={setSelectedComponent}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
