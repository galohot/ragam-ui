import * as React from "react";
import { Bot, ExternalLink, LayoutGrid, Search } from "lucide-react";
import { REGISTRY_COMPONENTS } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Card, Input } from "@/components/ui/primitives";
import { CliInstallTabs, CodeBlock } from "@/components/docs/code-block";
import { GovDegreeDial } from "@/components/docs/gov-degree-dial";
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
  PhoneIdPlayground,
  QrisCardPlayground,
  RupiahInputPlayground,
  SpbeToolbarPlayground,
  StatusPermohonanPlayground,
  TanggalMerahCalendarPlayground,
  WilayahSelectPlayground,
} from "@/components/id/indonesian-components";
import {
  ConfirmationPanelPlayground,
  ErrorSummaryPlayground,
  ExitPageButtonPlayground,
  GovFooterPlayground,
  LiveGovMasthead,
  PhaseBannerPlayground,
  SkipLinkPlayground,
  SummaryListPlayground,
  TaskListPlayground,
} from "@/components/id/national-gov-playgrounds";
import { CoreComponentPlayground } from "@/components/ui/shadcn-playgrounds";
import { cn } from "@/lib/cn";

type CategoryFilter = "all" | "core" | "indonesia" | "public-sector";

export function ComponentsPage({
  selectedName,
  onSelectName,
}: {
  selectedName: string;
  onSelectName: (name: string) => void;
}) {
  const { activeTheme, customEmblemUrl } = useRagamTheme();
  const [tab, setTab] = React.useState<"preview" | "code">("preview");
  const [filter, setFilter] = React.useState("");
  const [catFilter, setCatFilter] = React.useState<CategoryFilter>("all");
  const [showDirectory, setShowDirectory] = React.useState(false);

  const coreCount = REGISTRY_COMPONENTS.filter((c) => c.category === "core").length;
  const idCount = REGISTRY_COMPONENTS.filter((c) => c.category === "indonesia").length;
  const spbeCount = REGISTRY_COMPONENTS.filter((c) => c.category === "public-sector").length;

  const active =
    REGISTRY_COMPONENTS.find((c) => c.name === selectedName) ??
    REGISTRY_COMPONENTS.find((c) => c.name === "button") ??
    REGISTRY_COMPONENTS[0]!;

  const matchesFilter = (title: string, name: string, category: string) => {
    const catOk = catFilter === "all" || catFilter === category;
    const textOk =
      !filter.trim() || `${title} ${name}`.toLowerCase().includes(filter.toLowerCase());
    return catOk && textOk;
  };

  // Standard shadcn-style Core UI first (A-Z), followed by Indonesia & Public Sector extensions
  const groups = [
    {
      title: `Core UI · Standard (${coreCount})`,
      items: REGISTRY_COMPONENTS.filter(
        (c) => c.category === "core" && matchesFilter(c.title, c.name, c.category)
      ).sort((a, b) => a.title.localeCompare(b.title)),
    },
    {
      title: `Indonesia Domain (${idCount})`,
      items: REGISTRY_COMPONENTS.filter(
        (c) => c.category === "indonesia" && matchesFilter(c.title, c.name, c.category)
      ),
    },
    {
      title: `Public Sector / SPBE (${spbeCount})`,
      items: REGISTRY_COMPONENTS.filter(
        (c) => c.category === "public-sector" && matchesFilter(c.title, c.name, c.category)
      ),
    },
  ];

  const renderPlayground = (name: string) => {
    switch (name) {
      case "nik-input":
        return <NikInputPlayground />;
      case "nip-input":
        return <NipInputPlayground />;
      case "npwp-input":
        return <NpwpInputPlayground />;
      case "rupiah-input":
        return <RupiahInputPlayground />;
      case "wilayah-select":
        return <WilayahSelectPlayground />;
      case "phone-id-input":
        return <PhoneIdPlayground />;
      case "tanggal-merah-calendar":
        return (
          <div className="mx-auto max-w-md">
            <TanggalMerahCalendarPlayground />
          </div>
        );
      case "nomor-surat-builder":
        return <NomorSuratBuilderPlayground defaultUnit={activeTheme.seed.acronym} />;
      case "hari-libur-badge":
        return (
          <div className="flex flex-wrap gap-2">
            {(["WIB", "WITA", "WIT"] as const).map((z) => (
              <span
                key={z}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Layanan Aktif · 08.00–16.00 {z}
              </span>
            ))}
          </div>
        );
      case "qris-card":
        return (
          <div className="mx-auto max-w-md">
            <QrisCardPlayground merchantName={`PNBP · ${activeTheme.seed.shortName}`} />
          </div>
        );
      case "kop-surat":
        return <KopSuratPlayground theme={activeTheme} emblemSrc={customEmblemUrl} />;
      case "layanan-card":
        return (
          <div className="mx-auto max-w-md">
            <LayananCardPlayground
              title="Penerbitan SKCK & Surat Keterangan Daring"
              description="Terhubung langsung dengan verifikasi NIK dan QR Tanda Tangan Elektronik."
              sla="15 Menit"
              fee="Rp 30.000"
            />
          </div>
        );
      case "status-permohonan":
        return <StatusPermohonanPlayground />;
      case "spbe-toolbar":
        return <SpbeToolbarPlayground />;
      case "antrean-ticket":
        return (
          <div className="mx-auto max-w-xs">
            <AntreanTicketPlayground instansi={activeTheme.seed.shortName} />
          </div>
        );
      case "institution-badge":
        return (
          <div className="max-w-md space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2">
              <GeometricEmblem
                motif={activeTheme.seed.motif}
                primary={activeTheme.seed.primary}
                accent={activeTheme.seed.accent}
                acronym={activeTheme.seed.acronym}
                emblemSrc={customEmblemUrl}
                size={30}
              />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-foreground">{activeTheme.seed.name}</p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  {activeTheme.seed.acronym} · {activeTheme.seed.category}
                </p>
              </div>
            </div>
            <LogoPaletteBar theme={activeTheme} height="h-2" showLabels />
          </div>
        );
      case "gov-masthead":
        return <LiveGovMasthead forceShow />;
      case "gov-footer":
        return <GovFooterPlayground />;
      case "phase-banner":
        return <PhaseBannerPlayground />;
      case "skip-link":
        return <SkipLinkPlayground />;
      case "exit-page-button":
        return <ExitPageButtonPlayground />;
      case "error-summary":
        return <ErrorSummaryPlayground />;
      case "summary-list":
        return <SummaryListPlayground />;
      case "task-list":
        return <TaskListPlayground />;
      case "confirmation-panel":
        return <ConfirmationPanelPlayground />;
      default:
        return <CoreComponentPlayground name={name} />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6">
      {/* Top Category Bar + Directory Toggle */}
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-ink">
            Complete Open-Code Registry
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {REGISTRY_COMPONENTS.length} Components — Standard UI + Indonesia
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: `All (${REGISTRY_COMPONENTS.length})` },
              { id: "core", label: `Core UI (${coreCount})` },
              { id: "indonesia", label: `Indonesia (${idCount})` },
              { id: "public-sector", label: `Public Sector (${spbeCount})` },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCatFilter(c.id)}
              className={cn(
                "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                catFilter === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {c.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowDirectory((v) => !v)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
              showDirectory
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-foreground hover:bg-muted"
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {showDirectory ? "Inspector" : "A–Z Grid"}
          </button>
        </div>
      </div>

      {showDirectory ? (
        <div className="space-y-8">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={`Search all ${REGISTRY_COMPONENTS.length} components...`}
              className="pl-9"
            />
          </div>
          {groups.map(
            (group) =>
              group.items.length > 0 && (
                <section key={group.title} className="space-y-3">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground">
                    {group.title}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => {
                          onSelectName(item.name);
                          setShowDirectory(false);
                          setTab("preview");
                        }}
                        className="flex cursor-pointer flex-col justify-between rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/60"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display text-sm font-semibold text-foreground">
                              {item.title}
                            </p>
                            <span className="font-mono text-[10px] text-muted-foreground">
                              {item.name}
                            </span>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              )
          )}
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Sidebar with Search */}
          <aside className="space-y-4 lg:col-span-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={`Search ${REGISTRY_COMPONENTS.length} components...`}
                className="h-8 pl-8 text-xs"
              />
            </div>

            <div className="space-y-4 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto lg:pr-1">
              {groups.map(
                (group) =>
                  group.items.length > 0 && (
                    <div key={group.title} className="space-y-1">
                      <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {group.title}
                      </p>
                      <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
                        {group.items.map((item) => (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => {
                              onSelectName(item.name);
                              setTab("preview");
                            }}
                            className={cn(
                              "cursor-pointer rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                              active.name === item.name
                                ? "bg-secondary text-secondary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                          >
                            {item.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
              )}
            </div>
          </aside>

          {/* Main Component Doc */}
          <div className="min-w-0 space-y-6 lg:col-span-9">
            <div className="space-y-2 border-b border-border pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{active.category}</Badge>
                  <span className="font-mono text-xs text-muted-foreground">{active.name}</span>
                </div>
                <a
                  href={`/r/styles/default/${active.name}.json`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-primary-ink hover:underline"
                >
                  /r/styles/default/{active.name}.json
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
                {active.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{active.description}</p>
            </div>

            <CliInstallTabs
              command={`ragam-ui add ${active.name}`}
              shadcnUrl={`https://staging.ragam-ui.pages.dev/r/styles/default/${active.name}.json`}
            />

            {/* Preview / Code Switcher + Live Gov Degree Dial */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex gap-1 rounded-lg bg-muted p-1">
                  <button
                    type="button"
                    onClick={() => setTab("preview")}
                    className={cn(
                      "cursor-pointer rounded-md px-3 py-1 text-xs font-medium",
                      tab === "preview"
                        ? "bg-background text-foreground shadow-2xs"
                        : "text-muted-foreground"
                    )}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("code")}
                    className={cn(
                      "cursor-pointer rounded-md px-3 py-1 text-xs font-medium",
                      tab === "code"
                        ? "bg-background text-foreground shadow-2xs"
                        : "text-muted-foreground"
                    )}
                  >
                    Code
                  </button>
                </div>
                <GovDegreeDial compact />
              </div>

              {tab === "preview" ? (
                <Card className="p-6 sm:p-8">{renderPlayground(active.name)}</Card>
              ) : (
                <CodeBlock
                  code={active.files[0]?.content ?? ""}
                  label={active.files[0]?.path ?? `${active.name}.tsx`}
                  maxHeight="max-h-[30rem]"
                />
              )}
            </div>

            {/* AI Usage Rules */}
            <Card className="border-primary/25 bg-secondary/25 p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-foreground">
                <Bot className="h-4 w-4 text-primary-ink" />
                AI Agent Usage Rules (exported to /llms-full.txt &amp; MCP)
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                {active.aiRules.map((rule) => (
                  <li key={rule} className="flex gap-2">
                    <span className="font-mono text-primary-ink">-</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Props Reference */}
            <div className="space-y-2.5">
              <h3 className="font-display text-base font-bold text-foreground">Props</h3>
              <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                {active.props.map((prop) => (
                  <div
                    key={prop.name}
                    className="grid gap-1.5 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center"
                  >
                    <div className="font-mono font-semibold text-foreground sm:col-span-3">
                      {prop.name}
                    </div>
                    <div className="font-mono text-[11px] text-primary-ink sm:col-span-4">
                      {prop.type}
                      {prop.defaultValue ? ` = ${prop.defaultValue}` : ""}
                    </div>
                    <div className="text-muted-foreground sm:col-span-5">{prop.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
