import * as React from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Copy,
  Layers,
  Palette,
  ShieldCheck,
  Terminal,
  Upload,
} from "lucide-react";
import { emitShadcnThemeJson } from "@ragam-ui/theme-engine";
import { ALL_THEMES, REGISTRY_COMPONENTS, THEME_COUNTS } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/primitives";
import { GeometricEmblem } from "@/components/id/emblem";
import {
  KopSuratPlayground,
  LayananCardPlayground,
  NikInputPlayground,
  QrisCardPlayground,
  RupiahInputPlayground,
  SpbeToolbarPlayground,
  StatusPermohonanPlayground,
  WilayahSelectPlayground,
} from "@/components/id/indonesian-components";
import type { RoutePath } from "@/components/layout/site-chrome";
import { cn } from "@/lib/cn";

const FEATURED_THEME_IDS = [
  "indonesia",
  "kemenkeu",
  "kemenkes",
  "kemenkomdigi",
  "prov-jakarta",
  "prov-jabar",
  "prov-diy",
  "prov-bali",
];

export function HomePage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { activeTheme, customEmblemUrl, setThemeById, radius, setRadius } = useRagamTheme();
  const [amount, setAmount] = React.useState(1_750_000);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const cliCmd = `npx ragam-ui init --theme ${activeTheme.seed.id}`;
  const featuredThemes = FEATURED_THEME_IDS.map(
    (id) => ALL_THEMES.find((t) => t.seed.id === id)!
  ).filter(Boolean);

  const copyCli = () => {
    navigator.clipboard?.writeText(cliCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  const registryPreview = React.useMemo(() => {
    const json = emitShadcnThemeJson(activeTheme);
    return JSON.stringify(
      {
        name: json.name,
        type: json.type,
        meta: json.meta,
        cssVars: {
          light: {
            primary: json.cssVars.light.primary,
            "primary-foreground": json.cssVars.light["primary-foreground"],
            accent: json.cssVars.light.accent,
          },
          dark: {
            primary: json.cssVars.dark.primary,
            "primary-foreground": json.cssVars.dark["primary-foreground"],
          },
        },
      },
      null,
      2
    );
  }, [activeTheme]);

  return (
    <div className="space-y-14">
      {/* Hero Section — disciplined shadcn editorial minimalism */}
      <section className="relative overflow-hidden border-b border-border bg-grid-hairline">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl space-y-6">
            <button
              type="button"
              onClick={() => onNavigate("/themes")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background/95 px-3 py-1 text-xs font-medium text-foreground shadow-2xs transition-colors hover:border-primary/50"
            >
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>
                {ALL_THEMES.length} tema Indonesia &amp; K/L/P/D · OKLCH · WCAG AA · MCP Ready
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            <h1 className="font-display text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              The Foundation for Indonesian UI.{" "}
              <span className="text-muted-foreground">Built for humans and AI agents.</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Open-code Indonesian components, Tailwind CSS v4 OKLCH tokens, and a unified registry
              starting from <strong className="font-semibold text-foreground">Republik Indonesia</strong>{" "}
              across <strong className="font-semibold text-foreground">{THEME_COUNTS.kementerian} Kementerian</strong>,{" "}
              <strong className="font-semibold text-foreground">{THEME_COUNTS.lembaga} Lembaga</strong>, and all{" "}
              <strong className="font-semibold text-foreground">{THEME_COUNTS.provinsi} Provinsi</strong> — or extract
              a compliant theme from any logo in seconds.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button size="lg" onClick={() => onNavigate("/themes")}>
                Explore {ALL_THEMES.length} Themes
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate("/studio")}>
                <Upload className="h-4 w-4" />
                Logo-to-Theme Studio
              </Button>
              <button
                type="button"
                onClick={copyCli}
                className="inline-flex h-10 max-w-full cursor-pointer items-center gap-2.5 overflow-hidden rounded-md border border-border bg-card px-3.5 font-mono text-xs text-foreground shadow-2xs transition-colors hover:border-primary/50"
              >
                <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{cliCmd}</span>
                {copiedCmd ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Quick-Switch Identity Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3.5 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            <span className="shrink-0 pr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Identity:
            </span>
            {featuredThemes.map((t) => {
              const isActive = activeTheme.seed.id === t.seed.id;
              return (
                <button
                  key={t.seed.id}
                  type="button"
                  onClick={() => setThemeById(t.seed.id)}
                  className={cn(
                    "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all",
                    isActive
                      ? "border-primary bg-secondary text-secondary-foreground shadow-2xs"
                      : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: t.hex.light.primary }}
                  />
                  {t.seed.shortName}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate("/themes")}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-primary hover:bg-muted"
            >
              +{ALL_THEMES.length - featuredThemes.length}
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2 border-t border-border pt-2.5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-3">
            <span className="text-[11px] text-muted-foreground">Radius:</span>
            {["0rem", "0.375rem", "0.5rem", "0.75rem"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRadius(r)}
                className={cn(
                  "cursor-pointer rounded border px-2 py-0.5 font-mono text-[11px]",
                  radius === r
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:bg-muted"
                )}
              >
                {r.replace("rem", "")}
              </button>
            ))}
          </div>
        </div>

        {/* Live Interactive Bento Grid — every card responds live to the active K/L/P/D theme */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Left Column: Active Institution Kop Surat + Citizen Identity Form */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <KopSuratPlayground theme={activeTheme} emblemSrc={customEmblemUrl} />

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle>Formulir Identitas Warga</CardTitle>
                    <CardDescription>
                      Validasi NIK 16 digit (kode 38 provinsi &amp; aturan +40 Perempuan) serta wilayah Kemendagri.
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    ragam/id
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <NikInputPlayground />
                <WilayahSelectPlayground />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  <span className="text-[11px] text-muted-foreground">
                    WCAG AA Terverifikasi · Kontras {activeTheme.audit.light.primaryOnBackground}:1
                  </span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => onNavigate("/components")}>
                      Lihat Kode
                    </Button>
                    <Button size="sm" onClick={() => onNavigate("/blocks")}>
                      Buka Blok Lengkap
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <SpbeToolbarPlayground />
          </div>

          {/* Right Column: Rupiah/Terbilang + Live QRIS + Status Permohonan */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Nominal Rupiah &amp; Terbilang</CardTitle>
                <CardDescription>
                  Pemisah ribuan titik standar Indonesia dengan konversi terbilang otomatis.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RupiahInputPlayground value={amount} onChange={setAmount} />
              </CardContent>
            </Card>

            <QrisCardPlayground
              merchantName={`PNBP · ${activeTheme.seed.shortName}`}
              amount={amount}
            />

            <StatusPermohonanPlayground />
          </div>
        </div>
      </section>

      {/* Public Service Cards Preview Row */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
              Public Sector Patterns
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
              Layanan Publik &amp; SPBE siap pakai untuk {activeTheme.seed.name}
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onNavigate("/blocks")}>
            Semua Blocks <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <LayananCardPlayground
            title="Penerbitan Surat Keterangan Elektronik"
            description="Pengajuan daring terintegrasi NIK Dukcapil dan penandatanganan elektronik tersertifikasi BSrE."
            sla="15 Menit"
            fee="Gratis"
            badge="SPBE Prioritas"
          />
          <LayananCardPlayground
            title="Pembayaran Retribusi & PNBP via QRIS"
            description="Kode billing otomatis dengan validasi nominal Rupiah, terbilang, dan rekonsiliasi real-time."
            sla="Instan"
            fee="Sesuai Tarif"
            badge="QRIS · VA"
          />
          <LayananCardPlayground
            title="Permohonan Informasi Publik (PPID)"
            description="Transparansi dokumen publik dan pelacakan status berkas sesuai UU Keterbukaan Informasi Publik."
            sla="3 Hari Kerja"
            fee="Gratis"
            badge="PPID Terpadu"
          />
        </div>
      </section>

      {/* AI-First Architecture Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:p-6 lg:grid-cols-12 lg:p-8">
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <Badge variant="secondary">
              <Bot className="h-3 w-3" />
              AI-Driven Development First
            </Badge>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              One registry for Claude Code, Cursor, Codex, and Antigravity.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Every theme and component compiles into static shadcn-schema JSON,{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">/llms.txt</code>,{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">/SKILL.md</code>,
              and a stdio MCP server. Point your coding agent at a K/L/P/D ID and ship accessible
              Indonesian UI on the first pass.
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-background p-3">
                <Palette className="h-4 w-4 text-primary" />
                <p className="mt-2 font-mono text-lg font-bold text-foreground">{ALL_THEMES.length}</p>
                <p className="text-[11px] text-muted-foreground">WCAG AA Themes</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-3">
                <Layers className="h-4 w-4 text-primary" />
                <p className="mt-2 font-mono text-lg font-bold text-foreground">
                  {REGISTRY_COMPONENTS.length}
                </p>
                <p className="text-[11px] text-muted-foreground">Open-Code Components</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-3">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <p className="mt-2 font-mono text-lg font-bold text-foreground">100%</p>
                <p className="text-[11px] text-muted-foreground">OKLCH Contrast Verified</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button onClick={() => onNavigate("/ai")}>
                Open AI &amp; MCP Hub <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground hover:bg-accent"
              >
                Read /llms.txt
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border bg-zinc-950 text-zinc-100">
              <div className="flex items-center justify-between border-b border-zinc-800 px-3.5 py-2">
                <div className="flex items-center gap-2">
                  <GeometricEmblem
                    motif={activeTheme.seed.motif}
                    primary={activeTheme.hex.light.primary}
                    accent={activeTheme.hex.light["ragam-accent-strip"]}
                    acronym={activeTheme.seed.acronym}
                    size={16}
                  />
                  <span className="font-mono text-[11px] text-zinc-400">
                    /r/themes/{activeTheme.seed.id}.json
                  </span>
                </div>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  registry:theme
                </span>
              </div>
              <pre className="max-h-72 overflow-auto p-4 font-mono text-[11px] leading-relaxed text-zinc-200">
                <code>{registryPreview}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
