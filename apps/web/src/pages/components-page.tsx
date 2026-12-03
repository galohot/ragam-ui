import * as React from "react";
import { Bot, ExternalLink, Search } from "lucide-react";
import { REGISTRY_COMPONENTS } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Card, Input } from "@/components/ui/primitives";
import { CliInstallTabs, CodeBlock } from "@/components/docs/code-block";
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
import { CoreComponentPlayground } from "@/components/ui/shadcn-playgrounds";
import { cn } from "@/lib/cn";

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

  const active =
    REGISTRY_COMPONENTS.find((c) => c.name === selectedName) ?? REGISTRY_COMPONENTS[0]!;

  const matchesFilter = (title: string, name: string) =>
    !filter.trim() || `${title} ${name}`.toLowerCase().includes(filter.toLowerCase());

  const groups = [
    {
      title: "Indonesia Domain (10)",
      items: REGISTRY_COMPONENTS.filter(
        (c) => c.category === "indonesia" && matchesFilter(c.title, c.name)
      ),
    },
    {
      title: "Public Sector / SPBE (6)",
      items: REGISTRY_COMPONENTS.filter(
        (c) => c.category === "public-sector" && matchesFilter(c.title, c.name)
      ),
    },
    {
      title: "Core Primitives (24)",
      items: REGISTRY_COMPONENTS.filter(
        (c) => c.category === "core" && matchesFilter(c.title, c.name)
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
      default:
        return <CoreComponentPlayground name={name} />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Sidebar with Search */}
        <aside className="space-y-4 lg:col-span-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={`Cari ${REGISTRY_COMPONENTS.length} komponen...`}
              className="h-8 pl-8 text-xs"
            />
          </div>

          <div className="space-y-4 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-1">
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
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
              {active.title}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">{active.description}</p>
          </div>

          <CliInstallTabs command={`ragam-ui add ${active.name}`} />

          {/* Preview / Code Switcher */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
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
              <span className="text-xs text-muted-foreground">
                Tema aktif: <strong className="text-foreground">{activeTheme.seed.shortName}</strong>
              </span>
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
            <h2 className="font-display text-base font-bold text-foreground">Props</h2>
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
    </div>
  );
}
