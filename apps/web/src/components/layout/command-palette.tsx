import * as React from "react";
import { ArrowRight, Component, Palette, Search, Sparkles, X } from "lucide-react";
import { REGISTRY_COMPONENTS, searchThemes } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { GeometricEmblem } from "@/components/id/emblem";
import type { RoutePath } from "./site-chrome";
import { cn } from "@/lib/cn";

interface PaletteItem {
  key: string;
  kind: "theme" | "component" | "action";
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectComponent,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: RoutePath) => void;
  onSelectComponent: (name: string) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { setThemeById } = useRagamTheme();

  const matchedThemes = React.useMemo(() => searchThemes(query).slice(0, 7), [query]);
  const matchedComponents = React.useMemo(
    () =>
      REGISTRY_COMPONENTS.filter((c) =>
        `${c.name} ${c.title} ${c.description}`.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 7),
    [query]
  );

  const flatItems: PaletteItem[] = React.useMemo(() => {
    const items: PaletteItem[] = [];
    for (const t of matchedThemes) {
      items.push({
        key: `theme:${t.seed.id}`,
        kind: "theme",
        onSelect: () => {
          setThemeById(t.seed.id);
          onNavigate("/themes");
          onClose();
        },
      });
    }
    for (const c of matchedComponents) {
      items.push({
        key: `comp:${c.name}`,
        kind: "component",
        onSelect: () => {
          onSelectComponent(c.name);
          onClose();
        },
      });
    }
    items.push(
      {
        key: "action:studio",
        kind: "action",
        onSelect: () => {
          onNavigate("/studio");
          onClose();
        },
      },
      {
        key: "action:ai",
        kind: "action",
        onSelect: () => {
          onNavigate("/ai");
          onClose();
        },
      }
    );
    return items;
  }, [matchedThemes, matchedComponents, setThemeById, onNavigate, onSelectComponent, onClose]);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (flatItems.length ? (i + 1) % flatItems.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          flatItems.length ? (i - 1 + flatItems.length) % flatItems.length : 0
        );
      } else if (e.key === "Enter" && flatItems[activeIndex]) {
        e.preventDefault();
        flatItems[activeIndex]!.onSelect();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, flatItems, activeIndex]);

  if (!open) return null;

  const activeKey = flatItems[activeIndex]?.key;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-16 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-border px-3.5 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari 96 tema (Kemlu, Kemenkeu, DKI...) atau 71 komponen (Combobox, NIK)..."
            className="h-8 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="cursor-pointer rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-2">
          <div className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Tema Indonesia &amp; K/L/P/D ({matchedThemes.length})
          </div>
          <div className="space-y-0.5">
            {matchedThemes.map((t) => {
              const key = `theme:${t.seed.id}`;
              const idx = flatItems.findIndex((x) => x.key === key);
              return (
                <button
                  key={key}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => flatItems[idx]?.onSelect()}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                    activeKey === key ? "bg-muted text-foreground" : "hover:bg-muted/60"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <GeometricEmblem
                      motif={t.seed.motif}
                      primary={t.seed.primary}
                      accent={t.seed.accent}
                      acronym={t.seed.acronym}
                      size={22}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">{t.seed.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {t.seed.acronym} · {t.seed.category}
                        {t.seed.region ? ` · ${t.seed.region}` : ""}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-primary-ink">
                    Terapkan <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Komponen ({matchedComponents.length})
          </div>
          <div className="space-y-0.5">
            {matchedComponents.map((c) => {
              const key = `comp:${c.name}`;
              const idx = flatItems.findIndex((x) => x.key === key);
              return (
                <button
                  key={key}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => flatItems[idx]?.onSelect()}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs",
                    activeKey === key ? "bg-muted text-foreground" : "hover:bg-muted/60"
                  )}
                >
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <Component className="h-3.5 w-3.5 text-muted-foreground" />
                    {c.title}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">{c.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-border pt-2">
            <button
              type="button"
              onMouseEnter={() => setActiveIndex(flatItems.length - 2)}
              onClick={() => flatItems[flatItems.length - 2]?.onSelect()}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-foreground",
                activeKey === "action:studio" ? "bg-muted" : "bg-muted/40 hover:bg-muted"
              )}
            >
              <Palette className="h-3.5 w-3.5 text-primary-ink" />
              Logo-to-Theme Studio
            </button>
            <button
              type="button"
              onMouseEnter={() => setActiveIndex(flatItems.length - 1)}
              onClick={() => flatItems[flatItems.length - 1]?.onSelect()}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-foreground",
                activeKey === "action:ai" ? "bg-muted" : "bg-muted/40 hover:bg-muted"
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary-ink" />
              MCP Server &amp; llms.txt
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-3.5 py-2 font-mono text-[10px] text-muted-foreground">
          <span>↑↓ Navigate · ↵ Select · Esc Close</span>
          <span>96 themes · 71 components</span>
        </div>
      </div>
    </div>
  );
}
