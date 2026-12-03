import * as React from "react";
import { Check, CheckCircle2, Copy, ExternalLink, Search, SlidersHorizontal } from "lucide-react";
import {
  emitShadcnThemeJson,
  emitThemeCss,
  type CompiledTheme,
  type ThemeCategory,
} from "@ragam-ui/theme-engine";
import { ALL_THEMES, THEME_COUNTS, searchThemes } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card, Input } from "@/components/ui/primitives";
import { GeometricEmblem } from "@/components/id/emblem";
import { CodeBlock, CliInstallTabs } from "@/components/docs/code-block";
import { cn } from "@/lib/cn";

const CATEGORIES: { id: ThemeCategory | "all"; label: string; count: number }[] = [
  { id: "all", label: "Semua", count: THEME_COUNTS.all },
  { id: "national", label: "Indonesia Nasional", count: THEME_COUNTS.national },
  { id: "kementerian", label: "Kementerian", count: THEME_COUNTS.kementerian },
  { id: "lembaga", label: "Lembaga", count: THEME_COUNTS.lembaga },
  { id: "provinsi", label: "38 Provinsi", count: THEME_COUNTS.provinsi },
  { id: "ecosystem", label: "Ekosistem & Komunitas", count: THEME_COUNTS.ecosystem },
];

export function ThemesPage() {
  const { activeTheme, setThemeById, mode } = useRagamTheme();
  const [category, setCategory] = React.useState<ThemeCategory | "all">("all");
  const [query, setQuery] = React.useState("");
  const [exportTab, setExportTab] = React.useState<"css" | "json" | "cli">("css");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => searchThemes(query, category), [query, category]);

  const cssOutput = React.useMemo(
    () => emitThemeCss(activeTheme, { includeThemeBlock: true }),
    [activeTheme]
  );

  const jsonOutput = React.useMemo(
    () => JSON.stringify(emitShadcnThemeJson(activeTheme), null, 2),
    [activeTheme]
  );

  const copyQuickCss = (theme: CompiledTheme) => {
    navigator.clipboard?.writeText(emitThemeCss(theme, { includeThemeBlock: true }));
    setCopiedId(theme.seed.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const activeAudit = mode === "dark" ? activeTheme.audit.dark : activeTheme.audit.light;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
            Indonesia First, Then Everyone
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            {ALL_THEMES.length} Indonesian &amp; K/L/P/D Themes
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Klik instansi mana saja untuk menerapkan token OKLCH secara langsung ke seluruh situs.
            Setiap tema telah diuji otomatis lulus kontras WCAG 2.1 AA (&ge; 4.5:1) di mode terang dan gelap.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Kemenkeu, Aceh, Papua, BPS..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              category === cat.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <span>{cat.label}</span>
            <span
              className={cn(
                "rounded px-1.5 py-0.2 font-mono text-[10px]",
                category === cat.id ? "bg-white/20 text-primary-foreground" : "bg-muted text-muted-foreground"
              )}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Theme Grid */}
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((theme) => {
              const isSelected = activeTheme.seed.id === theme.seed.id;
              return (
                <div
                  key={theme.seed.id}
                  onClick={() => setThemeById(theme.seed.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setThemeById(theme.seed.id);
                    }
                  }}
                  className={cn(
                    "group relative flex cursor-pointer flex-col justify-between rounded-xl border bg-card p-4 text-left transition-all",
                    isSelected
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border hover:border-primary/40"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <GeometricEmblem
                        motif={theme.seed.motif}
                        primary={theme.hex.light.primary}
                        accent={theme.hex.light["ragam-accent-strip"]}
                        acronym={theme.seed.acronym}
                        size={36}
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-foreground">
                          {theme.seed.shortName}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {theme.seed.name}
                        </p>
                      </div>
                    </div>
                    <Badge variant={isSelected ? "default" : "muted"} className="shrink-0 font-mono text-[10px]">
                      {theme.seed.provinceCode ? `${theme.seed.provinceCode}` : theme.seed.acronym}
                    </Badge>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {theme.seed.tagline}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between border-t border-border pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-4 w-4 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: theme.hex.light.primary }}
                        title={`Light Primary: ${theme.hex.light.primary}`}
                      />
                      <span
                        className="h-4 w-4 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: theme.hex.light["ragam-accent-strip"] }}
                        title={`Accent: ${theme.hex.light["ragam-accent-strip"]}`}
                      />
                      <span
                        className="h-4 w-4 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: theme.hex.dark.primary }}
                        title={`Dark Primary: ${theme.hex.dark.primary}`}
                      />
                      <span className="ml-1 font-mono text-[10px] text-muted-foreground">
                        AA {theme.audit.light.primaryOnBackground}:1
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyQuickCss(theme);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 font-mono text-[10px] text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      {copiedId === theme.seed.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> CSS
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-sm font-medium text-foreground">
                Tidak ada instansi yang cocok dengan &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Gunakan Logo-to-Theme Studio untuk membuat tema K/L/P/D atau Pemda kustom dari logo Anda.
              </p>
            </Card>
          )}
        </div>

        {/* Sticky Live Theme Inspector */}
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <div className="sticky top-20 space-y-4">
            <Card className="overflow-hidden">
              <div className="h-1.5 w-full bg-primary" />
              <div className="space-y-4 p-5">
                <div className="flex items-start gap-3">
                  <GeometricEmblem
                    motif={activeTheme.seed.motif}
                    primary={activeTheme.hex.light.primary}
                    accent={activeTheme.hex.light["ragam-accent-strip"]}
                    acronym={activeTheme.seed.acronym}
                    size={44}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate font-display text-base font-bold text-foreground">
                        {activeTheme.seed.name}
                      </h2>
                    </div>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      id: {activeTheme.seed.id} · {activeTheme.seed.category}
                      {activeTheme.seed.region ? ` · ${activeTheme.seed.region}` : ""}
                    </p>
                    {activeTheme.seed.portalUrl && (
                      <a
                        href={activeTheme.seed.portalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                      >
                        {activeTheme.seed.portalUrl.replace(/^https?:\/\//, "")}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* WCAG Contrast Telemetry */}
                <div className="rounded-lg border border-border bg-muted/40 p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
                      WCAG 2.1 Audit ({mode})
                    </span>
                    <Badge variant="secondary">
                      <CheckCircle2 className="h-3 w-3" />
                      AA PASS
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
                    <div className="rounded bg-background p-2 text-center">
                      <p className="text-[10px] text-muted-foreground">Primary/Bg</p>
                      <p className="font-bold text-foreground">{activeAudit.primaryOnBackground}:1</p>
                    </div>
                    <div className="rounded bg-background p-2 text-center">
                      <p className="text-[10px] text-muted-foreground">Fg/Primary</p>
                      <p className="font-bold text-foreground">{activeAudit.primaryForegroundOnPrimary}:1</p>
                    </div>
                    <div className="rounded bg-background p-2 text-center">
                      <p className="text-[10px] text-muted-foreground">Text/Bg</p>
                      <p className="font-bold text-foreground">{activeAudit.foregroundOnBackground}:1</p>
                    </div>
                  </div>
                </div>

                {/* Live Mini Preview */}
                <div className="space-y-2.5 rounded-lg border border-border bg-background p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Live Token Preview
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm">Aksi Utama</Button>
                    <Button size="sm" variant="secondary">
                      Sekunder
                    </Button>
                    <Button size="sm" variant="outline">
                      Outline
                    </Button>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 pt-1">
                    {["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"].map((token) => (
                      <div
                        key={token}
                        className="h-5 rounded"
                        style={{ backgroundColor: `var(--${token})` }}
                        title={`--${token}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Export Tabs */}
                <div className="space-y-2.5">
                  <div className="flex gap-1 rounded-lg bg-muted p-1">
                    {(
                      [
                        { id: "css", label: "Tailwind v4 CSS" },
                        { id: "json", label: "Registry JSON" },
                        { id: "cli", label: "CLI" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setExportTab(tab.id)}
                        className={cn(
                          "flex-1 cursor-pointer rounded-md px-2 py-1 text-xs font-medium transition-colors",
                          exportTab === tab.id
                            ? "bg-background text-foreground shadow-2xs"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {exportTab === "css" && (
                    <CodeBlock
                      code={cssOutput}
                      label={`${activeTheme.seed.id}.css (OKLCH)`}
                      maxHeight="max-h-60"
                    />
                  )}
                  {exportTab === "json" && (
                    <CodeBlock
                      code={jsonOutput}
                      label={`/r/themes/${activeTheme.seed.id}.json`}
                      maxHeight="max-h-60"
                    />
                  )}
                  {exportTab === "cli" && (
                    <div className="space-y-2">
                      <CliInstallTabs command={`ragam-ui init --theme ${activeTheme.seed.id}`} />
                      <CliInstallTabs command={`ragam-ui theme ${activeTheme.seed.id} --css`} />
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
