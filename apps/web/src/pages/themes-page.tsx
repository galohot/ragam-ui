import * as React from "react";
import { ArrowLeftRight, Check, CheckCircle2, Copy, Download, ExternalLink, Link2, Search, SlidersHorizontal } from "lucide-react";
import {
  emitShadcnThemeJson,
  emitThemeCss,
  emitW3cDesignTokens,
  type CompiledTheme,
  type ThemeCategory,
} from "@ragam-ui/theme-engine";
import { ALL_THEMES, THEME_COUNTS, searchThemes } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card, Input } from "@/components/ui/primitives";
import { GeometricEmblem } from "@/components/id/emblem";
import { LogoPaletteBar } from "@/components/id/indonesian-components";
import { CodeBlock, CliInstallTabs } from "@/components/docs/code-block";
import { GovDegreeDial } from "@/components/docs/gov-degree-dial";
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
  const { activeTheme, setThemeById, mode, govDegree, swapped, toggleSwap, getShareUrl } = useRagamTheme();
  const [category, setCategory] = React.useState<ThemeCategory | "all">("all");
  const [query, setQuery] = React.useState("");
  const [exportTab, setExportTab] = React.useState<"css" | "tokens" | "json" | "cli">("css");
  const [cssFormat, setCssFormat] = React.useState<"oklch" | "hsl" | "hex">("oklch");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [copiedShare, setCopiedShare] = React.useState(false);

  const filtered = React.useMemo(() => searchThemes(query, category), [query, category]);

  const cssOutput = React.useMemo(
    () =>
      emitThemeCss(activeTheme, {
        format: cssFormat,
        includeThemeBlock: cssFormat === "oklch",
        gov: govDegree,
      }),
    [activeTheme, cssFormat, govDegree]
  );

  const jsonOutput = React.useMemo(
    () => JSON.stringify(emitShadcnThemeJson(activeTheme), null, 2),
    [activeTheme]
  );

  const tokensOutput = React.useMemo(
    () => JSON.stringify(emitW3cDesignTokens(activeTheme, govDegree), null, 2),
    [activeTheme, govDegree]
  );

  const downloadTokensFile = () => {
    const blob = new Blob([tokensOutput + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTheme.seed.id}-${govDegree}.tokens.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-ink">
            Empirically Extracted from Official Public Logos
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            {ALL_THEMES.length} Indonesian &amp; K/L/P/D Themes
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Sebanyak 85 palet Kementerian, Lembaga, 38 Provinsi, dan PTN diekstrak langsung dari
            berkas logo resmi di Wikimedia Commons — menjaga warna asli instansi (seperti emas &amp;
            biru Caraka Bhuwana Kemlu) sambil tetap menjamin kontras WCAG 2.1 AA (&ge; 4.5:1).
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Kemlu, Kemenkeu, Aceh, Papua..."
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
                "rounded px-1.5 font-mono text-[10px]",
                category === cat.id ? "bg-black/15" : "bg-muted text-muted-foreground"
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
                  className={cn(
                    "group relative flex flex-col justify-between rounded-xl border bg-card p-4 text-left transition-all",
                    isSelected
                      ? "border-primary ring-2 ring-primary/25"
                      : "border-border hover:border-primary/45"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setThemeById(theme.seed.id)}
                    aria-pressed={isSelected}
                    className="w-full cursor-pointer space-y-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <GeometricEmblem
                          motif={theme.seed.motif}
                          primary={theme.seed.primary}
                          accent={theme.seed.accent}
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
                        {theme.seed.provinceCode ? theme.seed.provinceCode : theme.seed.acronym}
                      </Badge>
                    </div>

                    {/* Authentic Proportional Logo Palette Bar */}
                    <LogoPaletteBar theme={theme} height="h-2" />

                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {theme.seed.tagline}
                    </p>
                  </button>

                  <div className="mt-3.5 flex items-center justify-between border-t border-border pt-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
                      <span className="font-semibold text-foreground">{theme.seed.primary}</span>
                      <span>·</span>
                      <span>AA {theme.audit.light.primaryForegroundOnPrimary}:1</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyQuickCss(theme)}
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

        {/* Sticky Live Theme Inspector with Provenance */}
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <div className="sticky top-20 space-y-4">
            <Card className="overflow-hidden">
              <LogoPaletteBar theme={activeTheme} height="h-2" />
              <div className="space-y-4 p-5">
                <div className="flex items-start gap-3">
                  <GeometricEmblem
                    motif={activeTheme.seed.motif}
                    primary={activeTheme.seed.primary}
                    accent={activeTheme.seed.accent}
                    acronym={activeTheme.seed.acronym}
                    size={44}
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-display text-base font-bold text-foreground">
                      {activeTheme.seed.name}
                    </h2>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      id: {activeTheme.seed.id} · {activeTheme.seed.category}
                      {activeTheme.seed.region ? ` · ${activeTheme.seed.region}` : ""}
                    </p>
                    {activeTheme.seed.portalUrl && (
                      <a
                        href={activeTheme.seed.portalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-primary-ink hover:underline"
                      >
                        {activeTheme.seed.portalUrl.replace(/^https?:\/\//, "")}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Logo Extraction Provenance */}
                <div className="space-y-2 rounded-lg border border-border bg-muted/35 p-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-foreground">Ekstraksi Warna Logo Asli</span>
                    {activeTheme.seed.logoSource && (
                      <a
                        href={activeTheme.seed.logoSource.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-primary-ink hover:underline"
                      >
                        Sumber Logo <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                  <LogoPaletteBar theme={activeTheme} height="h-2.5" showLabels />
                  {activeTheme.seed.logoSource && (
                    <p className="truncate font-mono text-[10px] text-muted-foreground" title={activeTheme.seed.logoSource.file}>
                      {activeTheme.seed.logoSource.file}
                    </p>
                  )}
                </div>

                {/* WCAG Contrast Telemetry */}
                <div className="rounded-lg border border-border bg-muted/40 p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-primary-ink" />
                      WCAG 2.1 Audit ({mode})
                    </span>
                    <Badge variant="secondary">
                      <CheckCircle2 className="h-3 w-3" />
                      AA PASS
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
                    <div className="rounded bg-background p-2 text-center">
                      <p className="text-[10px] text-muted-foreground">Btn Fg/Bg</p>
                      <p className="font-bold text-foreground">{activeAudit.primaryForegroundOnPrimary}:1</p>
                    </div>
                    <div className="rounded bg-background p-2 text-center">
                      <p className="text-[10px] text-muted-foreground">Ink/Bg</p>
                      <p className="font-bold text-foreground">{activeAudit.primaryInkOnBackground}:1</p>
                    </div>
                    <div className="rounded bg-background p-2 text-center">
                      <p className="text-[10px] text-muted-foreground">Text/Bg</p>
                      <p className="font-bold text-foreground">{activeAudit.foregroundOnBackground}:1</p>
                    </div>
                  </div>
                </div>

                {/* Gov Formality Degree Dial */}
                <div className="rounded-lg border border-border bg-muted/35 p-3">
                  <GovDegreeDial showDescription />
                </div>

                {/* Swap Primary/Accent & Copy Share URL */}
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant={swapped ? "default" : "outline"} onClick={toggleSwap} className="flex-1">
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    {swapped ? "Swapped (Accent Primary)" : "Swap Primary / Accent"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard?.writeText(getShareUrl());
                      setCopiedShare(true);
                      setTimeout(() => setCopiedShare(false), 1600);
                    }}
                  >
                    {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Link2 className="h-3.5 w-3.5" />}
                    {copiedShare ? "Copied" : "Share"}
                  </Button>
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
                        className="h-5 rounded ring-1 ring-black/10"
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
                        { id: "css", label: "CSS" },
                        { id: "tokens", label: "Figma DTCG" },
                        { id: "json", label: "JSON" },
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
                    <div className="space-y-2">
                      <div className="flex items-center gap-1 text-[11px]">
                        {(
                          [
                            { id: "oklch", label: "Tailwind v4 (OKLCH)" },
                            { id: "hsl", label: "Tailwind v3 (HSL)" },
                            { id: "hex", label: "Plain Hex" },
                          ] as const
                        ).map((fmt) => (
                          <button
                            key={fmt.id}
                            type="button"
                            onClick={() => setCssFormat(fmt.id)}
                            className={cn(
                              "cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px]",
                              cssFormat === fmt.id
                                ? "border-primary bg-secondary text-secondary-foreground"
                                : "border-border text-muted-foreground hover:bg-muted"
                            )}
                          >
                            {fmt.label}
                          </button>
                        ))}
                      </div>
                      <CodeBlock
                        code={cssOutput}
                        label={`${activeTheme.seed.id}.css (${cssFormat.toUpperCase()})`}
                        maxHeight="max-h-60"
                      />
                    </div>
                  )}
                  {exportTab === "tokens" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span>W3C DTCG (.tokens.json) for Figma Variables</span>
                        <Button size="sm" variant="outline" onClick={downloadTokensFile}>
                          <Download className="h-3 w-3" />
                          Download
                        </Button>
                      </div>
                      <CodeBlock
                        code={tokensOutput}
                        label={`/r/themes/${activeTheme.seed.id}.tokens.json`}
                        maxHeight="max-h-60"
                      />
                    </div>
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
                      <CliInstallTabs
                        command={`ragam-ui init --theme ${activeTheme.seed.id} --gov ${govDegree}${swapped ? " --swap" : ""}`}
                        shadcnUrl={`https://staging.ragam-ui.pages.dev/r/themes/${activeTheme.seed.id}.json`}
                      />
                      <CliInstallTabs
                        command={`ragam-ui theme ${activeTheme.seed.id} --format ${cssFormat} --gov ${govDegree}${swapped ? " --swap" : ""}`}
                      />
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
