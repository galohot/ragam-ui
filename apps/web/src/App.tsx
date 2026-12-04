import * as React from "react";
import { COMPONENTS_BY_NAME } from "@ragam-ui/registry";
import { ThemeProvider } from "@/lib/theme-context";
import { SiteFooter, SiteHeader, type RoutePath } from "@/components/layout/site-chrome";
import { CommandPalette } from "@/components/layout/command-palette";
import { LiveGovMasthead } from "@/components/id/national-gov-playgrounds";

const HomePage = React.lazy(() =>
  import("@/pages/home-page").then((m) => ({ default: m.HomePage }))
);
const ThemesPage = React.lazy(() =>
  import("@/pages/themes-page").then((m) => ({ default: m.ThemesPage }))
);
const StudioPage = React.lazy(() =>
  import("@/pages/studio-page").then((m) => ({ default: m.StudioPage }))
);
const ComponentsPage = React.lazy(() =>
  import("@/pages/components-page").then((m) => ({ default: m.ComponentsPage }))
);
const BlocksPage = React.lazy(() =>
  import("@/pages/blocks-page").then((m) => ({ default: m.BlocksPage }))
);
const AiPage = React.lazy(() =>
  import("@/pages/ai-page").then((m) => ({ default: m.AiPage }))
);
const DocsPage = React.lazy(() =>
  import("@/pages/docs-page").then((m) => ({ default: m.DocsPage }))
);

const VALID_ROUTES: RoutePath[] = [
  "/",
  "/themes",
  "/studio",
  "/components",
  "/blocks",
  "/ai",
  "/docs",
];

function parseLocation(): { route: RoutePath; componentSlug: string | null } {
  if (typeof window === "undefined") return { route: "/", componentSlug: null };
  const pathname = window.location.pathname;
  if (pathname.startsWith("/components/")) {
    const slug = pathname.slice("/components/".length).replace(/\/+$/, "");
    if (slug && COMPONENTS_BY_NAME[slug]) {
      return { route: "/components", componentSlug: slug };
    }
    return { route: "/components", componentSlug: null };
  }
  return {
    route: VALID_ROUTES.includes(pathname as RoutePath) ? (pathname as RoutePath) : "/",
    componentSlug: null,
  };
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 py-12 sm:px-6">
      <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
      <div className="h-4 w-96 max-w-full animate-pulse rounded-md bg-muted" />
      <div className="grid gap-4 pt-4 sm:grid-cols-3">
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
      </div>
    </div>
  );
}

function AppShell() {
  const initial = React.useMemo(() => parseLocation(), []);
  const [route, setRoute] = React.useState<RoutePath>(initial.route);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [selectedComponent, setSelectedComponent] = React.useState(
    initial.componentSlug ?? "button"
  );

  const navigate = React.useCallback((next: RoutePath) => {
    setRoute(next);
    if (typeof window !== "undefined") {
      const search = window.location.search;
      const target = `${next}${search}`;
      if (`${window.location.pathname}${search}` !== target) {
        window.history.pushState({}, "", target);
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }, []);

  const selectComponent = React.useCallback((name: string) => {
    setSelectedComponent(name);
    if (typeof window !== "undefined") {
      const search = window.location.search;
      const target = `/components/${name}${search}`;
      if (`${window.location.pathname}${search}` !== target) {
        window.history.pushState({}, "", target);
      }
    }
  }, []);

  React.useEffect(() => {
    const onPop = () => {
      const parsed = parseLocation();
      setRoute(parsed.route);
      if (parsed.componentSlug) setSelectedComponent(parsed.componentSlug);
    };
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground focus:shadow-md focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Lewati ke konten utama
      </a>
      <LiveGovMasthead />
      <SiteHeader
        currentPath={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <React.Suspense fallback={<PageFallback />}>
          {route === "/" && <HomePage onNavigate={navigate} />}
          {route === "/themes" && <ThemesPage />}
          {route === "/studio" && <StudioPage />}
          {route === "/components" && (
            <ComponentsPage
              selectedName={selectedComponent}
              onSelectName={selectComponent}
            />
          )}
          {route === "/blocks" && <BlocksPage />}
          {route === "/ai" && <AiPage />}
          {route === "/docs" && <DocsPage />}
        </React.Suspense>
      </main>

      <SiteFooter onNavigate={navigate} />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onSelectComponent={(name) => {
          setRoute("/components");
          selectComponent(name);
        }}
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
