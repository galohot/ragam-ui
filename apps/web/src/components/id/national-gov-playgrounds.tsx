import * as React from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Lock,
  LogOut,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

export function LiveGovMasthead({
  institution,
  domain = ".go.id",
  forceShow = false,
}: {
  institution?: string;
  domain?: string;
  forceShow?: boolean;
}) {
  const { activeTheme, govDegree, locale, setLocale } = useRagamTheme();
  const [open, setOpen] = React.useState(false);

  if (!forceShow && govDegree === "modern") return null;

  const isEn = locale === "en";
  const label =
    institution ??
    (isEn
      ? `Official Government Portal Pattern · ${activeTheme.seed.shortName}`
      : `Pola Situs Resmi Instansi Pemerintah · ${activeTheme.seed.shortName}`);

  return (
    <section
      aria-label={isEn ? "Official government website verification" : "Verifikasi situs resmi pemerintah"}
      className="border-b border-border bg-muted/65 text-xs text-foreground print:hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className="inline-flex h-3.5 w-5 shrink-0 flex-col overflow-hidden rounded-[2px] border border-border"
            aria-hidden="true"
          >
            <span className="h-1/2 w-full bg-[#CE1126]" />
            <span className="h-1/2 w-full bg-white" />
          </span>
          <span className="truncate font-medium">{label}</span>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1 font-medium text-primary-ink underline underline-offset-4 hover:opacity-80"
          >
            <span>{isEn ? "How to verify" : "Cara memastikan"}</span>
            <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} />
          </button>
        </div>

        <div className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px]" role="group" aria-label="Language">
          <button
            type="button"
            onClick={() => setLocale("id")}
            aria-pressed={locale === "id"}
            className={cn(
              "cursor-pointer rounded px-1.5 py-0.5 transition-colors",
              locale === "id"
                ? "bg-primary font-semibold text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            aria-pressed={locale === "en"}
            className={cn(
              "cursor-pointer rounded px-1.5 py-0.5 transition-colors",
              locale === "en"
                ? "bg-primary font-semibold text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            EN
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-3.5 sm:grid-cols-2 sm:px-6">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
              <div>
                <p className="font-semibold text-foreground">
                  {isEn
                    ? `Official Indonesian portals use ${domain}`
                    : `Situs resmi pemerintah menggunakan domain ${domain}`}
                </p>
                <p className="mt-0.5 leading-relaxed text-muted-foreground">
                  {isEn
                    ? "Verified ministry, agency, and regional portals end in .go.id under official government DNS governance."
                    : "Portal Kementerian, Lembaga, dan Pemerintah Daerah selalu berakhiran .go.id yang terverifikasi."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
              <div>
                <p className="font-semibold text-foreground">
                  {isEn ? "Secure websites use HTTPS" : "Koneksi terenkripsi HTTPS"}
                </p>
                <p className="mt-0.5 leading-relaxed text-muted-foreground">
                  {isEn
                    ? "Confirm https:// and the padlock icon before entering NIK, NIP, or personal credentials."
                    : "Pastikan alamat diawali https:// dan ikon gembok aktif sebelum mengisi NIK, NIP, atau data pribadi."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function GovFooterPlayground() {
  const { activeTheme } = useRagamTheme();
  const domain = activeTheme.seed.portalUrl
    ? activeTheme.seed.portalUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, "")
    : `${activeTheme.seed.id}.go.id`;

  const mandatoryLinks = [
    "PPID (Informasi Publik)",
    "JDIH (Produk Hukum)",
    "SP4N-LAPOR!",
    "Kebijakan Privasi (UU PDP)",
    "Pernyataan Aksesibilitas SPBE",
    "Peta Situs",
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="h-1 w-full bg-primary" />
      <div className="space-y-4 p-5 text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display text-sm font-bold text-foreground">{activeTheme.seed.name}</p>
            <p className="mt-0.5">
              Portal resmi · <span className="font-mono text-primary-ink">{domain}</span>
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            SPBE · UU No. 27/2022 PDP
          </Badge>
        </div>
        <div className="grid gap-2 border-y border-border py-3.5 sm:grid-cols-3">
          {mandatoryLinks.map((label) => (
            <span key={label} className="font-medium text-foreground underline underline-offset-4">
              {label}
            </span>
          ))}
        </div>
        <p className="text-[11px]">
          Dikelola oleh {activeTheme.seed.name}. Memenuhi keterbukaan informasi publik UU No. 14/2008.
        </p>
      </div>
    </div>
  );
}

export function PhaseBannerPlayground() {
  const [phase, setPhase] = React.useState<"ALPHA" | "BETA" | "UJI COBA">("BETA");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {(["ALPHA", "BETA", "UJI COBA"] as const).map((p) => (
          <Button key={p} size="sm" variant={phase === p ? "default" : "outline"} onClick={() => setPhase(p)}>
            {p}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2.5 rounded-lg border border-border bg-muted/40 px-4 py-2.5 text-xs">
        <Badge variant="default" className="font-mono text-[10px]">
          {phase}
        </Badge>
        <p className="text-muted-foreground">
          Layanan digital ini berada pada tahap <strong className="text-foreground">{phase}</strong> —{" "}
          <span className="font-medium text-primary-ink underline underline-offset-4">
            kirim masukan warga
          </span>{" "}
          untuk penyempurnaan.
        </p>
      </div>
    </div>
  );
}

export function SkipLinkPlayground() {
  const [focused, setFocused] = React.useState(false);
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Tekan tombol di bawah atau tombol <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">Tab</kbd> pada halaman utama untuk melihat Skip Link aktif.
      </p>
      <div className="relative flex min-h-16 items-center justify-between rounded-lg border border-dashed border-border bg-muted/25 p-4">
        <a
          href="#main-content"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity",
            focused ? "opacity-100 ring-2 ring-ring" : "opacity-90"
          )}
        >
          Lewati ke konten utama (#main-content)
        </a>
        <Badge variant="secondary">WCAG 2.4.1 Bypass Blocks</Badge>
      </div>
    </div>
  );
}

export function ExitPageButtonPlayground() {
  const [escaped, setEscaped] = React.useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card p-4">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-foreground">Layanan Pengaduan &amp; Perlindungan Sensitif</p>
          <p className="text-[11px] text-muted-foreground">
            Klik tombol atau tekan <kbd className="rounded border border-border bg-muted px-1 font-mono text-[10px]">Shift ×3</kbd> untuk segera mengalihkan layar ke halaman netral.
          </p>
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => {
            setEscaped(true);
            setTimeout(() => setEscaped(false), 2600);
          }}
        >
          <LogOut className="h-3.5 w-3.5" />
          Keluar Cepat (Shift ×3)
        </Button>
      </div>
      {escaped && (
        <div role="status" className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          Simulasi Keluar Cepat aktif: di produksi layar langsung ditutup dan dialihkan ke bmkg.go.id dengan history.replace().
        </div>
      )}
    </div>
  );
}

export function ErrorSummaryPlayground() {
  const [focusedField, setFocusedField] = React.useState<string | null>(null);
  const errors = [
    { fieldId: "demo-nik", message: "NIK harus terdiri dari tepat 16 digit angka sesuai KTP-el" },
    { fieldId: "demo-email", message: "Masukkan alamat surel aktif untuk pengiriman bukti TTE BSrE" },
    { fieldId: "demo-berkas", message: "Unggah berkas pendukung dalam format PDF maksimal 2 MB" },
  ];

  return (
    <div className="space-y-4">
      <div
        role="alert"
        className="rounded-lg border-2 border-destructive bg-destructive/5 p-4 text-sm"
      >
        <div className="flex items-center gap-2 font-display text-sm font-bold text-destructive">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>Terdapat 3 kesalahan pada formulir permohonan</span>
        </div>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-6 text-xs">
          {errors.map((err) => (
            <li key={err.fieldId}>
              <button
                type="button"
                onClick={() => setFocusedField(err.fieldId)}
                className="cursor-pointer text-left font-semibold text-destructive underline underline-offset-4 hover:opacity-80"
              >
                {err.message}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {focusedField && (
        <p className="font-mono text-[11px] text-primary-ink">
          Fokus dipindahkan ke input #{focusedField}
        </p>
      )}
    </div>
  );
}

export function SummaryListPlayground() {
  const [editedRow, setEditedRow] = React.useState<string | null>(null);
  const rows = [
    { key: "Nama Lengkap", value: "Siti Rahmawati" },
    { key: "NIK (16 Digit)", value: "3171 0657 0898 0002 · DKI Jakarta" },
    { key: "Jenis Layanan", value: "Legalisasi Dokumen Elektronik (Apostille)" },
    { key: "Tarif PNBP", value: "Rp 150.000 (Seratus Lima Puluh Ribu Rupiah)" },
  ];

  return (
    <div className="space-y-3">
      <dl className="divide-y divide-border rounded-lg border border-border bg-card">
        {rows.map((row) => (
          <div key={row.key} className="grid gap-1 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-3">
            <dt className="font-semibold text-muted-foreground sm:col-span-4">{row.key}</dt>
            <dd className="font-medium text-foreground sm:col-span-6">{row.value}</dd>
            <dd className="sm:col-span-2 sm:text-right">
              <button
                type="button"
                onClick={() => setEditedRow(row.key)}
                className="cursor-pointer font-semibold text-primary-ink underline underline-offset-4 hover:opacity-80"
              >
                Ubah<span className="sr-only"> {row.key}</span>
              </button>
            </dd>
          </div>
        ))}
      </dl>
      {editedRow && (
        <p className="text-xs text-muted-foreground">
          Membuka ulang langkah edit untuk: <strong className="text-foreground">{editedRow}</strong>
        </p>
      )}
    </div>
  );
}

export function TaskListPlayground() {
  const [statuses, setStatuses] = React.useState<Record<string, "done" | "in_progress" | "todo" | "locked">>({
    identitas: "done",
    dokumen: "in_progress",
    pnbp: "todo",
    tte: "locked",
  });

  const tasks = [
    { id: "identitas", title: "1. Verifikasi Identitas NIK & Domisili", hint: "Validasi Dukcapil 16 digit" },
    { id: "dokumen", title: "2. Unggah Dokumen Persyaratan", hint: "Format PDF/A maksimal 5 MB" },
    { id: "pnbp", title: "3. Pembayaran PNBP via QRIS / SIMPONI", hint: "Kode billing otomatis berlaku 24 jam" },
    { id: "tte", title: "4. Penerbitan & TTE BSrE", hint: "Aktif setelah pembayaran terkonfirmasi" },
  ];

  const badgeMeta = {
    done: { label: "Selesai", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30" },
    in_progress: { label: "Sedang diisi", cls: "bg-secondary text-secondary-foreground border-primary/30" },
    todo: { label: "Belum dimulai", cls: "bg-muted text-foreground border-border" },
    locked: { label: "Belum tersedia", cls: "bg-muted/50 text-muted-foreground border-border" },
  };

  const cycle = (id: string) => {
    setStatuses((prev) => {
      const cur = prev[id];
      const next: "done" | "in_progress" | "todo" =
        cur === "todo" ? "in_progress" : cur === "in_progress" ? "done" : "todo";
      const updated: Record<string, "done" | "in_progress" | "todo" | "locked"> = {
        ...prev,
        [id]: next,
      };
      if (updated.identitas === "done" && updated.dokumen === "done" && updated.pnbp === "done") {
        updated.tte = "todo";
      }
      return updated;
    });
  };

  const completed = Object.values(statuses).filter((s) => s === "done").length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-foreground">
          Progres permohonan: {completed} dari {tasks.length} bagian selesai
        </span>
        <span className="text-[11px] text-muted-foreground">Klik item untuk ubah status</span>
      </div>
      <ol className="divide-y divide-border rounded-lg border border-border bg-card">
        {tasks.map((task) => {
          const st = statuses[task.id]!;
          const meta = badgeMeta[st];
          const locked = st === "locked";
          return (
            <li key={task.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
              <div>
                {locked ? (
                  <span className="font-medium text-muted-foreground">{task.title}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => cycle(task.id)}
                    className="cursor-pointer text-left font-semibold text-primary-ink underline underline-offset-4 hover:opacity-80"
                  >
                    {task.title}
                  </button>
                )}
                <p className="mt-0.5 text-[11px] text-muted-foreground">{task.hint}</p>
              </div>
              <span data-slot="badge" className={cn("inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold", meta.cls)}>
                {meta.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function ConfirmationPanelPlayground() {
  const { activeTheme } = useRagamTheme();
  const [copied, setCopied] = React.useState(false);
  const code = `REG-2026-${activeTheme.seed.acronym.slice(0, 4)}-8412`;

  return (
    <Card className="ragam-print-surface space-y-4 p-5 text-center">
      <div className="rounded-lg bg-primary p-5 text-primary-foreground print:border-2 print:border-black print:bg-white print:text-black">
        <CheckCircle2 className="mx-auto h-7 w-7" />
        <h3 className="mt-2 font-display text-lg font-bold">Permohonan Berhasil Diterima</h3>
        <p className="mt-1.5 text-xs opacity-90">Nomor Registrasi Resmi</p>
        <p className="mt-0.5 font-mono text-xl font-extrabold tracking-wider">{code}</p>
      </div>
      <p className="mx-auto max-w-md text-xs leading-relaxed text-muted-foreground">
        Berkas Anda diteruskan ke {activeTheme.seed.name}. Estimasi verifikasi 2 hari kerja (08.00–16.00 WIB).
      </p>
      <div className="flex flex-wrap justify-center gap-2 print:hidden">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Kode Disalin" : "Salin Nomor"}
        </Button>
        <Button size="sm" variant="outline" onClick={() => window.print()}>
          <Printer className="h-3.5 w-3.5" />
          Cetak Bukti (A4)
        </Button>
      </div>
    </Card>
  );
}
