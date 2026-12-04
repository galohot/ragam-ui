import * as React from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Copy,
  FileText,
  Layers,
  LayoutGrid,
  Palette,
  QrCode,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Upload,
  UserCheck,
} from "lucide-react";
import { emitShadcnThemeJson } from "@ragam-ui/theme-engine";
import { ALL_THEMES, REGISTRY_COMPONENTS, THEME_COUNTS } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/primitives";
import { GeometricEmblem } from "@/components/id/emblem";
import {
  AntreanTicketPlayground,
  KopSuratPlayground,
  LayananCardPlayground,
  LogoPaletteBar,
  NikInputPlayground,
  NipInputPlayground,
  NomorSuratBuilderPlayground,
  NpwpInputPlayground,
  QrisCardPlayground,
  RupiahInputPlayground,
  SpbeToolbarPlayground,
  StatusPermohonanPlayground,
  TanggalMerahCalendarPlayground,
  WilayahSelectPlayground,
} from "@/components/id/indonesian-components";
import { CoreComponentPlayground, DataTablePlayground } from "@/components/ui/shadcn-playgrounds";
import type { RoutePath } from "@/components/layout/site-chrome";
import { cn } from "@/lib/cn";

const FEATURED_THEME_IDS = [
  "indonesia",
  "kemenlu",
  "kemenkeu",
  "kemenkes",
  "kemenpu",
  "prov-jakarta",
  "prov-jabar",
  "prov-diy",
];

const MONTHLY_SERIES = [
  { bulan: "Jul", layanan: 64, tte: 48, pnbp: 36 },
  { bulan: "Agu", layanan: 78, tte: 62, pnbp: 52 },
  { bulan: "Sep", layanan: 71, tte: 55, pnbp: 44 },
  { bulan: "Okt", layanan: 86, tte: 72, pnbp: 60 },
  { bulan: "Nov", layanan: 92, tte: 81, pnbp: 68 },
  { bulan: "Des", layanan: 96, tte: 89, pnbp: 76 },
];

type ExampleTab = "saas" | "dashboard" | "identitas" | "pembayaran" | "naskah";

export function HomePage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { activeTheme, customEmblemUrl, setThemeById, radius, setRadius } = useRagamTheme();
  const [exampleTab, setExampleTab] = React.useState<ExampleTab>("saas");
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
        meta: {
          acronym: json.meta.acronym,
          wcagAA: json.meta.wcagAA,
          logoPalette: json.meta.logoPalette.slice(0, 3),
          logoSource: json.meta.logoSource?.file,
        },
        cssVars: {
          light: {
            primary: json.cssVars.light.primary,
            "primary-foreground": json.cssVars.light["primary-foreground"],
            "primary-ink": json.cssVars.light["primary-ink"],
            "chart-1": json.cssVars.light["chart-1"],
            "chart-2": json.cssVars.light["chart-2"],
          },
        },
      },
      null,
      2
    );
  }, [activeTheme]);

  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-grid-hairline">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-3xl space-y-5">
            <button
              type="button"
              onClick={() => onNavigate("/themes")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background/95 px-3 py-1 text-xs font-medium text-foreground shadow-2xs transition-colors hover:border-primary/60"
            >
              <span
                className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15"
                style={{ backgroundColor: activeTheme.seed.primary }}
              />
              <span>
                {ALL_THEMES.length} tema (85 diekstrak dari logo resmi) · {REGISTRY_COMPONENTS.length} komponen · MCP Ready
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            <h1 className="font-display text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
              The Foundation for Indonesian UI.{" "}
              <span className="text-muted-foreground">Built for humans and AI agents.</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Open-code Indonesian components, Tailwind CSS v4 OKLCH tokens, and{" "}
              <strong className="font-semibold text-foreground">{ALL_THEMES.length} themes</strong>{" "}
              with colors extracted straight from official public logos across{" "}
              <strong className="font-semibold text-foreground">Republik Indonesia</strong>,{" "}
              <strong className="font-semibold text-foreground">{THEME_COUNTS.kementerian} Kementerian</strong>,{" "}
              <strong className="font-semibold text-foreground">{THEME_COUNTS.lembaga} Lembaga</strong>, and all{" "}
              <strong className="font-semibold text-foreground">{THEME_COUNTS.provinsi} Provinsi</strong>.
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
                className="inline-flex h-10 max-w-full cursor-pointer items-center gap-2.5 overflow-hidden rounded-md border border-border bg-card px-3.5 font-mono text-xs text-foreground shadow-2xs transition-colors hover:border-primary/60"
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

      {/* Live Quick-Switch Identity Ribbon + shadcn-style Examples Showcase */}
      <section className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6">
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
                  <span className="inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-black/15">
                    <span className="h-2.5 w-1.5" style={{ backgroundColor: t.seed.primary }} />
                    <span className="h-2.5 w-1.5" style={{ backgroundColor: t.seed.accent }} />
                  </span>
                  {t.seed.shortName}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate("/themes")}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-primary-ink hover:bg-muted"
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

        {/* Examples Navigation Tabs (shadcn/ui style) */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "saas", label: "Standard UI & SaaS", icon: LayoutGrid },
                { id: "dashboard", label: "Dashboard K/L/P/D", icon: BarChart3 },
                { id: "identitas", label: "Identitas & Kalender", icon: UserCheck },
                { id: "pembayaran", label: "PNBP & QRIS", icon: QrCode },
                { id: "naskah", label: "Naskah Dinas", icon: FileText },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setExampleTab(id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  exampleTab === id
                    ? "bg-foreground text-background shadow-2xs"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Palet Logo:</span>
            <div className="w-28">
              <LogoPaletteBar theme={activeTheme} height="h-2" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate("/components")}
              className="cursor-pointer font-medium text-primary-ink hover:underline"
            >
              {REGISTRY_COMPONENTS.length} Komponen &rarr;
            </button>
          </div>
        </div>

        {/* Example Canvas Frame */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card/50 p-4 shadow-xs sm:p-6">
          {exampleTab === "saas" && (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-5 lg:col-span-4">
                <Card className="space-y-4 p-5">
                  <div>
                    <h3 className="font-display text-sm font-bold text-foreground">Workspace Settings</h3>
                    <p className="text-xs text-muted-foreground">Everyday UI primitives — Combobox, Switch, Slider, Dialog &amp; Sheet.</p>
                  </div>
                  <CoreComponentPlayground name="combobox" />
                  <CoreComponentPlayground name="switch" />
                  <CoreComponentPlayground name="slider" />
                  <div className="flex flex-wrap gap-2 pt-1">
                    <CoreComponentPlayground name="dialog" />
                    <CoreComponentPlayground name="sheet" />
                  </div>
                </Card>

                <Card className="space-y-3 p-5">
                  <h3 className="font-display text-sm font-bold text-foreground">Calendar &amp; Controls</h3>
                  <div className="flex justify-center">
                    <CoreComponentPlayground name="calendar" />
                  </div>
                </Card>
              </div>

              <div className="min-w-0 space-y-5 lg:col-span-8">
                <Card className="p-5">
                  <CoreComponentPlayground name="chart" />
                </Card>

                <div className="grid gap-5 md:grid-cols-2">
                  <Card className="space-y-4 p-5">
                    <h3 className="font-display text-sm font-bold text-foreground">Command Menu &amp; Formatting</h3>
                    <CoreComponentPlayground name="command" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CoreComponentPlayground name="toggle-group" />
                      <CoreComponentPlayground name="toast" />
                    </div>
                  </Card>

                  <Card className="space-y-4 p-5">
                    <h3 className="font-display text-sm font-bold text-foreground">Carousel, Split &amp; Overlays</h3>
                    <CoreComponentPlayground name="carousel" />
                    <CoreComponentPlayground name="resizable" />
                    <div className="flex flex-wrap gap-2">
                      <CoreComponentPlayground name="drawer" />
                      <CoreComponentPlayground name="alert-dialog" />
                    </div>
                  </Card>
                </div>

                <Card className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-foreground">Billing &amp; Invoices Data Table</h3>
                    <Button size="sm" variant="outline" onClick={() => onNavigate("/components")}>
                      Browse all {REGISTRY_COMPONENTS.length} Components
                    </Button>
                  </div>
                  <DataTablePlayground />
                </Card>
              </div>
            </div>
          )}

          {exampleTab === "dashboard" && (
            <div className="space-y-5">
              {/* Top Active Institution Identity & Provenance Banner */}
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3.5">
                  <GeometricEmblem
                    motif={activeTheme.seed.motif}
                    primary={activeTheme.seed.primary}
                    accent={activeTheme.seed.accent}
                    acronym={activeTheme.seed.acronym}
                    emblemSrc={customEmblemUrl}
                    size={42}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate font-display text-base font-bold text-foreground">
                        {activeTheme.seed.name}
                      </h2>
                      <Badge variant="secondary" className="font-mono text-[10px]">
                        {activeTheme.seed.acronym}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {activeTheme.seed.logoSource
                        ? `Warna diekstrak dari logo resmi (${activeTheme.seed.logoSource.file})`
                        : activeTheme.seed.tagline}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Button size="sm" onClick={() => onNavigate("/themes")}>
                    Inspeksi Token
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onNavigate("/studio")}>
                    Ubah via Logo
                  </Button>
                </div>
              </div>

              {/* 4 KPI Stat Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Realisasi Anggaran", value: "Rp 42,8 M", sub: "+12,4% dari target triwulan", bar: 86 },
                  { label: "Indeks SPBE", value: "4,18 / 5,00", sub: "Predikat Sangat Baik", bar: 84 },
                  { label: "Permohonan Selesai", value: "18.420", sub: "98,6% memenuhi SLA", bar: 98 },
                  { label: "Sertifikat TTE BSrE", value: "14.902", sub: "100% terverifikasi QR", bar: 91 },
                ].map((kpi) => (
                  <Card key={kpi.label} className="p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{kpi.label}</span>
                      <TrendingUp className="h-3.5 w-3.5 text-primary-ink" />
                    </div>
                    <p className="mt-2 font-mono text-xl font-bold tracking-tight text-foreground">
                      {kpi.value}
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${kpi.bar}%` }} />
                    </div>
                    <p className="mt-1.5 text-[11px] text-muted-foreground">{kpi.sub}</p>
                  </Card>
                ))}
              </div>

              {/* Multi-Series Chart colored by Real Logo Palette + Extracted Swatches */}
              <div className="grid gap-5 lg:grid-cols-12">
                <Card className="p-5 lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-foreground">
                        Volume Layanan Digital &amp; Realisasi PNBP (Semester II 2026)
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Seri grafik otomatis menggunakan token <code className="font-mono">--chart-1..3</code> dari logo {activeTheme.seed.shortName}.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-1)" }} />
                        Layanan
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-2)" }} />
                        TTE BSrE
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-3)" }} />
                        PNBP
                      </span>
                    </div>
                  </div>

                  <div className="grid h-48 grid-cols-6 items-end gap-3 border-b border-border pb-2 pt-4">
                    {MONTHLY_SERIES.map((m) => (
                      <div key={m.bulan} className="flex h-full flex-col items-center justify-end gap-1.5">
                        <div className="flex h-full w-full items-end justify-center gap-1">
                          <div
                            className="w-3 rounded-t-xs transition-all sm:w-4"
                            style={{ height: `${m.layanan}%`, backgroundColor: "var(--chart-1)" }}
                            title={`${m.bulan} Layanan: ${m.layanan}%`}
                          />
                          <div
                            className="w-3 rounded-t-xs transition-all sm:w-4"
                            style={{ height: `${m.tte}%`, backgroundColor: "var(--chart-2)" }}
                            title={`${m.bulan} TTE: ${m.tte}%`}
                          />
                          <div
                            className="w-3 rounded-t-xs transition-all sm:w-4"
                            style={{ height: `${m.pnbp}%`, backgroundColor: "var(--chart-3)" }}
                            title={`${m.bulan} PNBP: ${m.pnbp}%`}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground">{m.bulan}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4">
                    <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                      Komposisi Warna Asli Logo ({activeTheme.seed.acronym}):
                    </p>
                    <LogoPaletteBar theme={activeTheme} height="h-2.5" showLabels />
                  </div>
                </Card>

                <div className="min-w-0 space-y-4 lg:col-span-5">
                  <StatusPermohonanPlayground />
                  <Card className="p-4">
                    <NikInputPlayground compact />
                  </Card>
                  <SpbeToolbarPlayground />
                </div>
              </div>

              {/* Live Searchable Data Table */}
              <Card className="p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-foreground">
                      Transaksi Layanan &amp; PNBP Terbaru
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Filter interaktif berdasarkan status berkas dan pencarian pemohon.
                    </p>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    data-table
                  </Badge>
                </div>
                <DataTablePlayground />
              </Card>
            </div>
          )}

          {exampleTab === "identitas" && (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <Card>
                  <CardHeader>
                    <CardTitle>Formulir Kependudukan &amp; ASN Terpadu</CardTitle>
                    <CardDescription>
                      Validasi real-time NIK (38 provinsi + aturan +40 Perempuan), NIP ASN 18 digit BKN, dan NPWP 15/16 digit.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <NikInputPlayground />
                    <NipInputPlayground />
                    <NpwpInputPlayground />
                    <WilayahSelectPlayground />
                  </CardContent>
                </Card>
                <SpbeToolbarPlayground />
              </div>
              <div className="min-w-0 space-y-5 lg:col-span-5">
                <TanggalMerahCalendarPlayground initialMonth={8} />
                <AntreanTicketPlayground instansi={activeTheme.seed.shortName} />
              </div>
            </div>
          )}

          {exampleTab === "pembayaran" && (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <Card>
                  <CardHeader>
                    <CardTitle>Kalkulator PNBP / Retribusi &amp; Terbilang</CardTitle>
                    <CardDescription>
                      Ubah nominal di bawah — kartu QRIS dan ejaan terbilang otomatis diperbarui.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RupiahInputPlayground value={amount} onChange={setAmount} />
                  </CardContent>
                </Card>
                <StatusPermohonanPlayground />
                <div className="grid gap-4 sm:grid-cols-2">
                  <LayananCardPlayground
                    title="Legalisasi Dokumen Elektronik"
                    description="Verifikasi keaslian dokumen publik dan pembubuhan QR TTE BSrE."
                    sla="15 Menit"
                    fee="Rp 50.000"
                  />
                  <LayananCardPlayground
                    title="Layanan Informasi Publik PPID"
                    description="Permohonan data terbuka sesuai UU Keterbukaan Informasi Publik."
                    sla="3 Hari Kerja"
                    fee="Gratis"
                  />
                </div>
              </div>
              <div className="min-w-0 space-y-5 lg:col-span-5">
                <QrisCardPlayground
                  merchantName={`PNBP · ${activeTheme.seed.shortName}`}
                  amount={amount}
                />
                <AntreanTicketPlayground instansi={activeTheme.seed.shortName} />
              </div>
            </div>
          )}

          {exampleTab === "naskah" && (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <KopSuratPlayground theme={activeTheme} emblemSrc={customEmblemUrl} />
                <NomorSuratBuilderPlayground defaultUnit={activeTheme.seed.acronym} />
              </div>
              <div className="min-w-0 space-y-5 lg:col-span-5">
                <Card className="space-y-4 p-5">
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    Otorisasi Tanda Tangan Elektronik (BSrE)
                  </h3>
                  <CoreComponentPlayground name="input-otp" />
                  <CoreComponentPlayground name="checkbox" />
                  <Button className="w-full">Bubuhkan TTE BSrE</Button>
                </Card>
                <Card className="p-5">
                  <CoreComponentPlayground name="accordion" />
                </Card>
              </div>
            </div>
          )}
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
              and a stdio MCP server. Point your coding agent at any K/L/P/D slug and get exact
              logo-extracted colors + Indonesian domain components on the first prompt.
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-background p-3">
                <Palette className="h-4 w-4 text-primary-ink" />
                <p className="mt-2 font-mono text-lg font-bold text-foreground">{ALL_THEMES.length}</p>
                <p className="text-[11px] text-muted-foreground">Logo-Extracted Themes</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-3">
                <Layers className="h-4 w-4 text-primary-ink" />
                <p className="mt-2 font-mono text-lg font-bold text-foreground">
                  {REGISTRY_COMPONENTS.length}
                </p>
                <p className="text-[11px] text-muted-foreground">Open-Code Components</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-3">
                <ShieldCheck className="h-4 w-4 text-primary-ink" />
                <p className="mt-2 font-mono text-lg font-bold text-foreground">100%</p>
                <p className="text-[11px] text-muted-foreground">WCAG AA Contrast Pass</p>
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
                <div className="flex min-w-0 items-center gap-2">
                  <GeometricEmblem
                    motif={activeTheme.seed.motif}
                    primary={activeTheme.seed.primary}
                    accent={activeTheme.seed.accent}
                    acronym={activeTheme.seed.acronym}
                    size={16}
                  />
                  <span className="truncate font-mono text-[11px] text-zinc-400">
                    /r/themes/{activeTheme.seed.id}.json
                  </span>
                </div>
                <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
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
