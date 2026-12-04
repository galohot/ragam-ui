import * as React from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { GOV_DEGREES_BY_ID } from "@ragam-ui/theme-engine";
import { useRagamTheme } from "@/lib/theme-context";
import { GeometricEmblem } from "@/components/id/emblem";
import { Button } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

export type RoutePath =
  | "/"
  | "/themes"
  | "/studio"
  | "/components"
  | "/blocks"
  | "/ai"
  | "/docs";

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: "Docs", path: "/docs" },
  { label: "Themes", path: "/themes" },
  { label: "Logo Studio", path: "/studio" },
  { label: "Components", path: "/components" },
  { label: "Blocks", path: "/blocks" },
  { label: "AI & MCP", path: "/ai" },
];

export function SiteHeader({
  currentPath,
  onNavigate,
  onOpenSearch,
}: {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onOpenSearch: () => void;
}) {
  const { activeTheme, customEmblemUrl, mode, toggleMode, govDegree } = useRagamTheme();
  const activeGov = GOV_DEGREES_BY_ID[govDegree];
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navigate = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 18L10 6H14L8 18H4Z" fill="currentColor" />
                <path d="M12.5 18L16.5 10H20L16 18H12.5Z" fill="currentColor" fillOpacity="0.55" />
              </svg>
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-foreground">
              ragam<span className="text-muted-foreground">/ui</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                  currentPath === item.path
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden h-8 w-52 cursor-pointer items-center justify-between rounded-md border border-input bg-muted/40 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted sm:flex lg:w-60"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Cari K/L/P/D, komponen...</span>
            </span>
            <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenSearch}
            aria-label="Cari tema dan komponen"
            className="sm:hidden"
          >
            <Search className="h-4 w-4" />
          </Button>

          <button
            type="button"
            onClick={() => navigate("/themes")}
            title={`Tema aktif: ${activeTheme.seed.name}`}
            className="hidden cursor-pointer items-center gap-2 rounded-md border border-border bg-card px-2 py-1 text-xs transition-colors hover:border-primary/50 lg:flex"
          >
            <GeometricEmblem
              motif={activeTheme.seed.motif}
              primary={activeTheme.seed.primary}
              accent={activeTheme.seed.accent}
              acronym={activeTheme.seed.acronym}
              emblemSrc={customEmblemUrl}
              size={18}
            />
            <span className="max-w-28 truncate font-medium text-foreground">
              {activeTheme.seed.shortName}
            </span>
            <span className="rounded bg-muted px-1 py-0.5 font-mono text-[10px] text-muted-foreground">
              {activeGov.percent}%
            </span>
          </button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMode}
            aria-label={mode === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          >
            {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu navigasi"
            className="md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-3 md:hidden">
          <div className="mb-3 flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
            <span className="text-muted-foreground">Tema &amp; Register</span>
            <span className="font-semibold text-foreground">
              {activeTheme.seed.shortName} · {activeGov.percent}% {activeGov.shortLabel}
            </span>
          </div>
          <nav className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={cn(
                  "cursor-pointer rounded-md px-3 py-2 text-left text-xs font-medium",
                  currentPath === item.path
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/40 text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <footer className="mt-20 border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-medium text-foreground">
            ragam/ui — Open-source AI-first Indonesian UI component registry &amp; K/L/P/D token engine.
          </p>
          <p>
            Lisensi MIT. Preset tema K/L/P/D merupakan kontribusi komunitas independen; gunakan emblem resmi sesuai UU No. 24/2009.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href="/llms.txt" className="font-mono hover:text-foreground">
            /llms.txt
          </a>
          <a href="/r/index.json" className="font-mono hover:text-foreground">
            /r/index.json
          </a>
          <a href="/SKILL.md" className="font-mono hover:text-foreground">
            /SKILL.md
          </a>
          <button
            type="button"
            onClick={() => onNavigate("/docs")}
            className="cursor-pointer hover:text-foreground"
          >
            Disclaimer
          </button>
        </div>
      </div>
    </footer>
  );
}
