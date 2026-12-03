import * as React from "react";
import { ArrowRight, Component, Palette, Search, Sparkles, X } from "lucide-react";
import { REGISTRY_COMPONENTS, searchThemes } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { GeometricEmblem } from "@/components/id/emblem";
import type { RoutePath } from "./site-chrome";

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
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { setThemeById } = useRagamTheme();

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const matchedThemes = searchThemes(query).slice(0, 8);
  const matchedComponents = REGISTRY_COMPONENTS.filter((c) =>
    `${c.name} ${c.title} ${c.description}`.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);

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
            placeholder="Cari 96 tema (Kemenkeu, DKI Jakarta, Aceh, Papua...) atau komponen (NIK, QRIS)..."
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
            {matchedThemes.map((t) => (
              <button
                key={t.seed.id}
                type="button"
                onClick={() => {
                  setThemeById(t.seed.id);
                  onNavigate("/themes");
                  onClose();
                }}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-muted"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <GeometricEmblem
                    motif={t.seed.motif}
                    primary={t.hex.light.primary}
                    accent={t.hex.light["ragam-accent-strip"]}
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
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-primary">
                  Terapkan <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-3 px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Komponen ({matchedComponents.length})
          </div>
          <div className="space-y-0.5">
            {matchedComponents.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => {
                  onSelectComponent(c.name);
                  onNavigate("/components");
                  onClose();
                }}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
              >
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  <Component className="h-3.5 w-3.5 text-muted-foreground" />
                  {c.title}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">{c.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-border pt-2">
            <button
              type="button"
              onClick={() => {
                onNavigate("/studio");
                onClose();
              }}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs font-medium text-foreground hover:bg-muted"
            >
              <Palette className="h-3.5 w-3.5 text-primary" />
              Buka Logo-to-Theme Studio
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate("/ai");
                onClose();
              }}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs font-medium text-foreground hover:bg-muted"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              MCP Server &amp; llms.txt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
