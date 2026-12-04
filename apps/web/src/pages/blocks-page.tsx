import * as React from "react";
import { CheckCircle2, FileText, Monitor, ShieldCheck, Smartphone, Tablet } from "lucide-react";
import { formatRupiah } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { GeometricEmblem } from "@/components/id/emblem";
import {
  KopSuratPlayground,
  LayananCardPlayground,
  NikInputPlayground,
  NpwpInputPlayground,
  PhoneIdPlayground,
  QrisCardPlayground,
  RupiahInputPlayground,
  SpbeToolbarPlayground,
  StatusPermohonanPlayground,
  WilayahSelectPlayground,
} from "@/components/id/indonesian-components";
import { CoreComponentPlayground, DataTablePlayground } from "@/components/ui/shadcn-playgrounds";
import {
  ConfirmationPanelPlayground,
  ErrorSummaryPlayground,
  ExitPageButtonPlayground,
  GovFooterPlayground,
  PhaseBannerPlayground,
  SummaryListPlayground,
  TaskListPlayground,
} from "@/components/id/national-gov-playgrounds";
import { CliInstallTabs, CodeBlock } from "@/components/docs/code-block";
import { GovDegreeDial } from "@/components/docs/gov-degree-dial";
import { cn } from "@/lib/cn";

type ViewportSize = "desktop" | "tablet" | "mobile";

function BlockFrame({
  index,
  id,
  title,
  description,
  installCommand,
  code,
  children,
}: {
  index: string;
  id: string;
  title: string;
  description: string;
  installCommand: string;
  code: string;
  children: React.ReactNode;
}) {
  const [view, setView] = React.useState<"preview" | "code">("preview");
  const [viewport, setViewport] = React.useState<ViewportSize>("desktop");

  const widthClass =
    viewport === "mobile"
      ? "mx-auto max-w-[390px]"
      : viewport === "tablet"
        ? "mx-auto max-w-[768px]"
        : "w-full";

  return (
    <section className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[10px]">
              {id}
            </Badge>
            <h2 className="font-display text-lg font-bold text-foreground">
              {index}. {title}
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex gap-1 rounded-lg bg-muted p-1">
            <button
              type="button"
              onClick={() => setView("preview")}
              className={cn(
                "cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium",
                view === "preview" ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground"
              )}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => setView("code")}
              className={cn(
                "cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium",
                view === "code" ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground"
              )}
            >
              Code
            </button>
          </div>

          {view === "preview" && (
            <div className="hidden items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 sm:inline-flex">
              {(
                [
                  { id: "desktop", icon: Monitor, label: "Desktop 100%" },
                  { id: "tablet", icon: Tablet, label: "Tablet 768px" },
                  { id: "mobile", icon: Smartphone, label: "Mobile 390px" },
                ] as const
              ).map(({ id: vp, icon: Icon, label }) => (
                <button
                  key={vp}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => setViewport(vp)}
                  className={cn(
                    "cursor-pointer rounded-md p-1.5 transition-colors",
                    viewport === vp
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {view === "preview" ? (
        <div className="rounded-2xl border border-border bg-muted/25 p-3 sm:p-5">
          <div className={cn("transition-all duration-200", widthClass)}>{children}</div>
        </div>
      ) : (
        <div className="space-y-3">
          <CliInstallTabs command={installCommand} />
          <CodeBlock code={code} label={`${id.replace(":", "-")}.tsx`} maxHeight="max-h-[26rem]" />
        </div>
      )}
    </section>
  );
}

export function BlocksPage() {
  const { activeTheme, customEmblemUrl } = useRagamTheme();
  const [pnbpAmount, setPnbpAmount] = React.useState(350_000);
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
      <div className="space-y-1.5 border-b border-border pb-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-ink">
          Production Page Blocks
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          Full Blocks for {activeTheme.seed.name}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Blok halaman siap pakai (SaaS umum maupun portal K/L/P/D) dengan tab Preview/Code,
          penguji responsif Desktop/Tablet/Mobile, dan pewarisan token OKLCH penuh.
        </p>
        <div className="pt-2">
          <GovDegreeDial showDescription />
        </div>
      </div>

      {/* Block 1: General SaaS Workspace & Billing */}
      <BlockFrame
        index="01"
        id="block:saas-workspace"
        title="SaaS Workspace, Chart & Billing"
        description="Blok aplikasi modern siap pakai untuk startup & enterprise: sidebar kolapsibel, grafik `--chart-1..3`, dan tabel tagihan."
        installCommand="ragam-ui add sidebar chart data-table button badge"
        code={`import { Sidebar } from "@/components/ui/sidebar";
import { BarChart } from "@/components/ui/chart";
import { DataTable } from "@/components/ui/data-table";

export function SaasWorkspaceBlock() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-4"><Sidebar items={["Home", "Inbox", "Projects", "Team", "Settings"]} /></div>
      <div className="space-y-5 lg:col-span-8">
        <BarChart data={[{ label: "Jul", value: 42 }, { label: "Aug", value: 65 }, { label: "Sep", value: 82 }]} />
        <DataTable rows={[]} />
      </div>
    </div>
  );
}`}
      >
        <Card className="space-y-5 p-5">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <CoreComponentPlayground name="sidebar" />
            </div>
            <div className="min-w-0 lg:col-span-7">
              <CoreComponentPlayground name="chart" />
            </div>
          </div>
          <DataTablePlayground />
        </Card>
      </BlockFrame>

      {/* Block 2: Portal Layanan Publik SPBE */}
      <BlockFrame
        index="02"
        id="block:spbe-portal"
        title="Portal Layanan Publik SPBE"
        description="Header instansi, bilah aksesibilitas SPBE, dan katalog layanan dengan transparansi SLA & tarif."
        installCommand="ragam-ui add spbe-toolbar layanan-card institution-badge"
        code={`import { SpbeToolbar } from "@/components/ragam/spbe-toolbar";
import { LayananCard } from "@/components/ragam/layanan-card";

export function SpbePortalBlock() {
  return (
    <section className="space-y-5">
      <SpbeToolbar scale={100} onScaleChange={() => {}} />
      <div className="grid gap-4 md:grid-cols-3">
        <LayananCard title="Permohonan Surat Rekomendasi" description="Verifikasi berbasis NIK dan TTE BSrE." sla="2 Jam" fee="Gratis" />
        <LayananCard title="Perizinan Berusaha & Retribusi" description="Integrasi OSS-RBA dan QRIS." sla="1 Hari Kerja" fee="Sesuai PP" />
        <LayananCard title="Pengaduan Masyarakat (LAPOR!)" description="Pelacakan tindak lanjut transparan." sla="3 Hari Kerja" fee="Gratis" />
      </div>
    </section>
  );
}`}
      >
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-primary px-5 py-3 text-primary-foreground">
            <div className="flex items-center gap-3">
              <GeometricEmblem
                motif={activeTheme.seed.motif}
                primary={activeTheme.seed.primary}
                accent={activeTheme.seed.accent}
                acronym={activeTheme.seed.acronym}
                emblemSrc={customEmblemUrl}
                size={32}
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">{activeTheme.seed.name}</p>
                <p className="text-[11px] opacity-85">
                  Portal Layanan Digital Terpadu · {activeTheme.seed.acronym}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-black/15 px-3 py-1 font-mono text-[11px]">
              {activeTheme.seed.portalUrl?.replace(/^https?:\/\//, "") ?? "indonesia.go.id"}
            </span>
          </div>

          <div className="space-y-5 p-5">
            <SpbeToolbarPlayground />
            <div className="grid gap-4 md:grid-cols-3">
              <LayananCardPlayground
                title="Permohonan Surat Rekomendasi"
                description="Proses verifikasi otomatis berbasis NIK dan penerbitan dokumen bertanda tangan elektronik."
                sla="2 Jam"
                fee="Gratis"
              />
              <LayananCardPlayground
                title="Perizinan Berusaha & Retribusi"
                description="Integrasi OSS-RBA dan pembayaran kode billing PNBP/retribusi melalui QRIS."
                sla="1 Hari Kerja"
                fee="Sesuai PP"
              />
              <LayananCardPlayground
                title="Pengaduan Masyarakat (LAPOR!)"
                description="Kanal aspirasi warga dengan pelacakan status tindak lanjut berjenjang dan transparan."
                sla="3 Hari Kerja"
                fee="Gratis"
              />
            </div>
          </div>
        </Card>
      </BlockFrame>

      {/* Block 3: Formulir Pendaftaran Warga */}
      <BlockFrame
        index="03"
        id="block:citizen-form"
        title="Formulir Pendaftaran Warga Lengkap"
        description="Menggabungkan NIK, NPWP 15/16 digit, WhatsApp +62, dan Wilayah Administratif 38 Provinsi."
        installCommand="ragam-ui add nik-input npwp-input phone-id-input wilayah-select button"
        code={`import * as React from "react";
import { NikInput } from "@/components/ragam/nik-input";
import { NpwpInput } from "@/components/ragam/npwp-input";
import { PhoneIdInput } from "@/components/ragam/phone-id-input";
import { WilayahSelect } from "@/components/ragam/wilayah-select";
import { Button } from "@/components/ui/button";

export function CitizenFormBlock() {
  const [nik, setNik] = React.useState("");
  const [npwp, setNpwp] = React.useState("");
  const [phone, setPhone] = React.useState("");
  return (
    <form className="grid gap-5 md:grid-cols-2">
      <NikInput value={nik} onChange={(raw) => setNik(raw)} />
      <NpwpInput value={npwp} onChange={setNpwp} />
      <PhoneIdInput value={phone} onChange={setPhone} />
      <div className="md:col-span-2"><WilayahSelect /></div>
      <Button type="submit">Validasi &amp; Lanjutkan</Button>
    </form>
  );
}`}
      >
        <Card className="p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <NikInputPlayground />
            <NpwpInputPlayground />
            <PhoneIdPlayground />
            <div className="md:col-span-2">
              <WilayahSelectPlayground />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                Data berhasil divalidasi (simulasi lokal).
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">
                Seluruh format mengikuti standar Dukcapil, DJP PMK 112/2022, dan Kemendagri.
              </span>
            )}
            <Button onClick={() => setSubmitted(true)}>Validasi &amp; Lanjutkan</Button>
          </div>
        </Card>
      </BlockFrame>

      {/* Block 4: Naskah Dinas & Kop Surat */}
      <BlockFrame
        index="04"
        id="block:official-document"
        title="Naskah Dinas & Kop Surat Resmi (Siap Cetak)"
        description="Struktur Tata Naskah Dinas dengan slot emblem resmi dan blok verifikasi TTE BSrE."
        installCommand="ragam-ui add kop-surat nomor-surat-builder"
        code={`import { KopSurat } from "@/components/ragam/kop-surat";

export function OfficialDocumentBlock() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 rounded-xl border p-8">
      <KopSurat
        institution="${activeTheme.seed.name}"
        unit="SEKRETARIAT JENDERAL · LAYANAN DIGITAL TERPADU"
        address="${activeTheme.seed.portalUrl ?? "https://indonesia.go.id"}"
      />
      <p className="text-center font-bold uppercase">SURAT KETERANGAN LAYANAN ELEKTRONIK</p>
    </article>
  );
}`}
      >
        <Card className="mx-auto max-w-3xl space-y-5 p-6 sm:p-8">
          <KopSuratPlayground theme={activeTheme} emblemSrc={customEmblemUrl} />
          <div className="space-y-3 text-xs leading-relaxed text-foreground">
            <p className="text-center font-display text-sm font-bold uppercase tracking-wide">
              SURAT KETERANGAN LAYANAN ELEKTRONIK
            </p>
            <p className="text-muted-foreground">
              Berdasarkan verifikasi data kependudukan dan permohonan layanan digital pada portal{" "}
              <strong className="text-foreground">{activeTheme.seed.name}</strong>, dengan ini
              diterangkan bahwa berkas dengan nomor registrasi{" "}
              <span className="font-mono text-foreground">REG-2026-008412</span> telah memenuhi
              persyaratan administratif dan dapat dipergunakan sebagaimana mestinya.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-[11px] text-muted-foreground">
            <div className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary-ink" />
              <span>Dokumen ini ditandatangani secara elektronik menggunakan sertifikat BSrE.</span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono font-semibold text-primary-ink">
              <ShieldCheck className="h-3.5 w-3.5" />
              SHA-256 TERVERIFIKASI
            </span>
          </div>
        </Card>
      </BlockFrame>

      {/* Block 5: PNBP & QRIS Checkout */}
      <BlockFrame
        index="05"
        id="block:pnbp-qris"
        title="Pembayaran PNBP / Retribusi & Pelacakan Berkas"
        description="Kalkulator Rupiah + Terbilang tersinkronisasi langsung dengan kartu QRIS dan status permohonan."
        installCommand="ragam-ui add rupiah-input qris-card status-permohonan"
        code={`import * as React from "react";
import { RupiahInput } from "@/components/ragam/rupiah-input";
import { QrisCard } from "@/components/ragam/qris-card";
import { StatusPermohonan } from "@/components/ragam/status-permohonan";

export function PnbpCheckoutBlock() {
  const [amount, setAmount] = React.useState(350_000);
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-7">
        <RupiahInput value={amount} onChange={setAmount} />
        <StatusPermohonan ticket="REG-2026-008412" currentStep={2} />
      </div>
      <div className="lg:col-span-5">
        <QrisCard merchantName="PNBP · ${activeTheme.seed.shortName}" nmid="ID1026000491827" amount={amount} />
      </div>
    </div>
  );
}`}
      >
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <Card className="p-5">
              <RupiahInputPlayground value={pnbpAmount} onChange={setPnbpAmount} />
              <div className="mt-4 flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-xs">
                <span className="text-muted-foreground">Kode Billing Simponi / Retribusi</span>
                <span className="font-mono font-semibold text-foreground">
                  820261203000491 · {formatRupiah(pnbpAmount)}
                </span>
              </div>
            </Card>
            <StatusPermohonanPlayground />
          </div>
          <div className="min-w-0 lg:col-span-5">
            <QrisCardPlayground
              merchantName={`PNBP · ${activeTheme.seed.shortName}`}
              amount={pnbpAmount}
            />
          </div>
        </div>
      </BlockFrame>

      {/* Block 6: Citizen Transactional Journey (GOV.UK / KRDS / SPBE Patterns) */}
      <BlockFrame
        index="06"
        id="block:citizen-service-journey"
        title="Alur Layanan Warga Lengkap (SPBE / GOV.UK Pattern)"
        description="Pola end-to-end berstandar internasional: Phase Banner, Task List, Error Summary, Check Your Answers (Summary List), Keluar Cepat, Confirmation Panel siap cetak A4, dan Footer Instansi."
        installCommand="ragam-ui add gov-masthead phase-banner task-list error-summary summary-list confirmation-panel exit-page-button gov-footer"
        code={`import { PhaseBanner } from "@/components/ragam/phase-banner";
import { TaskList } from "@/components/ragam/task-list";
import { ErrorSummary } from "@/components/ragam/error-summary";
import { SummaryList } from "@/components/ragam/summary-list";
import { ConfirmationPanel } from "@/components/ragam/confirmation-panel";
import { GovFooter } from "@/components/ragam/gov-footer";

export function CitizenServiceJourneyBlock() {
  return (
    <div className="space-y-6">
      <PhaseBanner phase="BETA" />
      <TaskList items={[{ id: "1", title: "Verifikasi NIK", status: "done" }]} />
      <SummaryList rows={[{ key: "Nama", value: "Siti Rahmawati" }]} />
      <ConfirmationPanel referenceCode="REG-2026-08142" />
      <GovFooter institution="${activeTheme.seed.name}" />
    </div>
  );
}`}
      >
        <div className="space-y-5">
          <PhaseBannerPlayground />
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <Card className="p-5">
                <TaskListPlayground />
              </Card>
              <Card className="p-5">
                <ErrorSummaryPlayground />
              </Card>
              <ExitPageButtonPlayground />
            </div>
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <Card className="p-5">
                <SummaryListPlayground />
              </Card>
              <ConfirmationPanelPlayground />
            </div>
          </div>
          <GovFooterPlayground />
        </div>
      </BlockFrame>
    </div>
  );
}
