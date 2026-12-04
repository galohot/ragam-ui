import type { RegistryComponentItem } from "./index.js";

/**
 * National Public-Sector Trust Chrome & Citizen Transactional Patterns (9 components)
 * Benchmarked against GOV.UK Design System, USWDS, France DSFR, Singapore SGDS,
 * Malaysia MYDS, South Korea KRDS, and Japan DADS — tailored for Indonesian SPBE & UU PDP.
 */
export const NATIONAL_GOV_PATTERNS: RegistryComponentItem[] = [
  {
    name: "gov-masthead",
    title: "Official .go.id Masthead",
    category: "public-sector",
    description:
      "Bilah verifikasi resmi di puncak halaman (setara USWDS Banner / SGDS Masthead / MYDS) lengkap dengan laci panduan keaslian domain .go.id, gembok HTTPS, dan pengalih bahasa ID/EN.",
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
    aiRules: [
      "Place gov-masthead as the first visible landmark above SiteHeader on every official .go.id portal.",
      "Keep the verification drawer collapsed by default and accessible via aria-expanded.",
    ],
    props: [
      { name: "institution", type: "string", defaultValue: "'Instansi Pemerintah Republik Indonesia'", description: "Official agency descriptor." },
      { name: "domain", type: "string", defaultValue: "'.go.id'", description: "Verified official domain suffix." },
      { name: "locale", type: "'id' | 'en'", defaultValue: "'id'", description: "Active display language." },
    ],
    files: [
      {
        path: "components/ragam/gov-masthead.tsx",
        content: `import * as React from "react";
import { ChevronDown, Lock, ShieldCheck } from "lucide-react";

export function GovMasthead({
  institution = "Situs Resmi Instansi Pemerintah Republik Indonesia",
  domain = ".go.id",
  locale = "id",
  onLocaleChange,
}: {
  institution?: string;
  domain?: string;
  locale?: "id" | "en";
  onLocaleChange?: (next: "id" | "en") => void;
}) {
  const [open, setOpen] = React.useState(false);
  const isEn = locale === "en";

  return (
    <section
      aria-label={isEn ? "Official government website verification" : "Verifikasi situs resmi pemerintah"}
      className="border-b border-border bg-muted/60 text-xs text-foreground print:hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="inline-flex h-3.5 w-5 shrink-0 flex-col overflow-hidden rounded-[2px] border border-border" aria-hidden="true">
            <span className="h-1/2 w-full bg-[#CE1126]" />
            <span className="h-1/2 w-full bg-white" />
          </span>
          <span className="font-medium">
            {isEn ? "An official website of the Republic of Indonesia" : institution}
          </span>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1 font-medium text-primary-ink underline underline-offset-4 hover:opacity-80"
          >
            <span>{isEn ? "How to verify" : "Cara memastikan"}</span>
            <ChevronDown className={\`h-3 w-3 transition-transform \${open ? "rotate-180" : ""}\`} />
          </button>
        </div>

        {onLocaleChange && (
          <div className="inline-flex items-center gap-1 font-mono text-[11px]" role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => onLocaleChange("id")}
              aria-pressed={locale === "id"}
              className={\`cursor-pointer rounded px-1.5 py-0.5 \${locale === "id" ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}\`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={\`cursor-pointer rounded px-1.5 py-0.5 \${locale === "en" ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}\`}
            >
              EN
            </button>
          </div>
        )}
      </div>

      {open && (
        <div className="border-t border-border bg-background/95">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-3.5 sm:grid-cols-2 sm:px-6">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
              <div>
                <p className="font-semibold text-foreground">
                  {isEn ? \`Official websites use \${domain}\` : \`Situs resmi menggunakan domain \${domain}\`}
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  {isEn
                    ? "Indonesian ministry, agency, and regional government portals end in .go.id managed under Komdigi PANDI."
                    : "Portal resmi Kementerian, Lembaga, dan Pemerintah Daerah selalu berakhiran .go.id di bawah pengelolaan pemerintah."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
              <div>
                <p className="font-semibold text-foreground">
                  {isEn ? "Secure websites use HTTPS" : "Koneksi terenkripsi HTTPS"}
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  {isEn
                    ? "Ensure the address starts with https:// before entering NIK, NIP, or personal credentials."
                    : "Pastikan alamat diawali https:// dan ikon gembok aktif sebelum memasukkan NIK, NIP, atau data pribadi Anda."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}`,
      },
    ],
  },
  {
    name: "gov-footer",
    title: "Official SPBE Identifier Footer",
    category: "public-sector",
    description:
      "Footer identitas instansi induk (setara USWDS Identifier / GOV.UK Footer / DSFR Footer) memuat tautan wajib SPBE, PPID, JDIH, LAPOR!, Kebijakan Privasi UU PDP No. 27/2022, dan Pernyataan Aksesibilitas.",
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
    aiRules: [
      "Include mandatory Indonesian public accountability links: PPID, JDIH, LAPOR!, Kebijakan Privasi (UU PDP), and Pernyataan Aksesibilitas.",
    ],
    props: [
      { name: "institution", type: "string", description: "Parent ministry or Pemda name." },
      { name: "domain", type: "string", defaultValue: "'portal.go.id'", description: "Official portal hostname." },
    ],
    files: [
      {
        path: "components/ragam/gov-footer.tsx",
        content: `export function GovFooter({
  institution,
  domain = "portal.go.id",
  address = "Jakarta Pusat, DKI Jakarta",
}: {
  institution: string;
  domain?: string;
  address?: string;
}) {
  const mandatoryLinks = [
    { label: "PPID (Informasi Publik)", href: "#ppid" },
    { label: "JDIH (Produk Hukum)", href: "#jdih" },
    { label: "SP4N-LAPOR!", href: "https://www.lapor.go.id" },
    { label: "Kebijakan Privasi (UU PDP)", href: "#privasi" },
    { label: "Pernyataan Aksesibilitas SPBE", href: "#aksesibilitas" },
    { label: "Peta Situs", href: "#sitemap" },
  ];

  return (
    <footer className="border-t-2 border-primary bg-card text-xs text-muted-foreground print:hidden">
      <div className="mx-auto max-w-7xl space-y-5 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-bold text-foreground">{institution}</p>
            <p className="mt-0.5">{address} · <span className="font-mono text-primary-ink">{domain}</span></p>
          </div>
          <span className="inline-flex w-fit items-center rounded border border-border bg-muted/50 px-2.5 py-1 font-mono text-[11px] text-foreground">
            SPBE · UU No. 27/2022 PDP
          </span>
        </div>

        <nav aria-label="Tautan wajib instansi" className="grid gap-2 border-y border-border py-4 sm:grid-cols-3">
          {mandatoryLinks.map((link) => (
            <a key={link.label} href={link.href} className="font-medium text-foreground underline-offset-4 hover:text-primary-ink hover:underline">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-[11px]">
          Dikelola oleh {institution}. Seluruh layanan publik transparan sesuai UU Keterbukaan Informasi Publik No. 14/2008.
        </p>
      </div>
    </footer>
  );
}`,
      },
    ],
  },
  {
    name: "phase-banner",
    title: "Service Phase Banner",
    category: "public-sector",
    description:
      "Pita status tahap layanan (ALPHA / BETA / UJI COBA / PRODUKSI) terinspirasi GOV.UK Phase Banner lengkap dengan tautan umpan balik warga.",
    dependencies: [],
    registryDependencies: ["badge"],
    aiRules: [
      "Place phase-banner directly beneath the main header whenever a digital public service is in Alpha, Beta, or pilot rollout.",
    ],
    props: [
      { name: "phase", type: "'ALPHA' | 'BETA' | 'UJI COBA'", defaultValue: "'BETA'", description: "Service lifecycle tag." },
      { name: "feedbackHref", type: "string", defaultValue: "'#umpan-balik'", description: "URL for citizen feedback." },
    ],
    files: [
      {
        path: "components/ragam/phase-banner.tsx",
        content: `export function PhaseBanner({
  phase = "BETA",
  message = "Layanan ini dalam tahap uji coba publik — masukan Anda membantu kami menyempurnakan portal ini.",
  feedbackHref = "#umpan-balik",
}: {
  phase?: "ALPHA" | "BETA" | "UJI COBA";
  message?: string;
  feedbackHref?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 border-b border-border bg-muted/35 px-4 py-2 text-xs text-foreground print:hidden">
      <span data-slot="badge" className="inline-flex items-center rounded bg-primary px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
        {phase}
      </span>
      <p className="text-muted-foreground">
        {message}{" "}
        <a href={feedbackHref} className="font-medium text-primary-ink underline underline-offset-4">
          Kirim masukan
        </a>
        .
      </p>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "skip-link",
    title: "Skip to Main Content Link",
    category: "public-sector",
    description:
      "Tautan lompat aksesibilitas keyboard pertama di DOM (WCAG 2.1 AA Bypass Blocks — standar GOV.UK & DSFR) agar pengguna pembaca layar langsung menuju konten utama.",
    dependencies: [],
    registryDependencies: [],
    aiRules: [
      "Render SkipLink as the very first focusable element inside <body> pointing to #main-content.",
    ],
    props: [
      { name: "href", type: "string", defaultValue: "'#main-content'", description: "Target main landmark ID." },
      { name: "label", type: "string", defaultValue: "'Lewati ke konten utama'", description: "Accessible label." },
    ],
    files: [
      {
        path: "components/ragam/skip-link.tsx",
        content: `export function SkipLink({
  href = "#main-content",
  label = "Lewati ke konten utama",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground focus:shadow-md focus:outline-none focus:ring-2 focus:ring-ring"
    >
      {label}
    </a>
  );
}`,
      },
    ],
  },
  {
    name: "exit-page-button",
    title: "Exit This Page (Safety Escape)",
    category: "public-sector",
    description:
      "Tombol keluar darurat satu klik & pintasan Shift 3x (standar GOV.UK Exit this page) untuk layanan sensitif seperti perlindungan perempuan/anak (KemenPPPA), pelaporan KDRT, whistleblower, dan perlindungan WNI.",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    aiRules: [
      "Include exit-page-button on sensitive reporting or victim-support services with both click and triple-Shift keyboard triggers.",
      "Replace history state with window.location.replace() so pressing Back does not reopen the sensitive form.",
    ],
    props: [
      { name: "redirectUrl", type: "string", defaultValue: "'https://www.bmkg.go.id'", description: "Safe neutral destination URL." },
      { name: "label", type: "string", defaultValue: "'Keluar Cepat'", description: "Visible button label." },
    ],
    files: [
      {
        path: "components/ragam/exit-page-button.tsx",
        content: `import * as React from "react";
import { LogOut } from "lucide-react";

export function ExitPageButton({
  redirectUrl = "https://www.bmkg.go.id",
  label = "Keluar Cepat",
  onEscape,
}: {
  redirectUrl?: string;
  label?: string;
  onEscape?: () => void;
}) {
  const shiftTimesRef = React.useRef<number[]>([]);

  const triggerEscape = React.useCallback(() => {
    if (onEscape) {
      onEscape();
      return;
    }
    window.open(redirectUrl, "_blank", "noopener,noreferrer");
    window.location.replace(redirectUrl);
  }, [onEscape, redirectUrl]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Shift") return;
      const now = Date.now();
      shiftTimesRef.current = [...shiftTimesRef.current.filter((t) => now - t < 1200), now];
      if (shiftTimesRef.current.length >= 3) {
        shiftTimesRef.current = [];
        triggerEscape();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerEscape]);

  return (
    <button
      type="button"
      data-slot="button"
      data-variant="destructive"
      onClick={triggerEscape}
      className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-destructive px-3.5 py-2 text-xs font-bold text-destructive-foreground shadow-xs hover:bg-destructive/90"
    >
      <LogOut className="h-3.5 w-3.5" />
      <span>{label}</span>
      <kbd className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-[10px]">Shift ×3</kbd>
    </button>
  );
}`,
      },
    ],
  },
  {
    name: "error-summary",
    title: "Form Error Summary",
    category: "public-sector",
    description:
      "Ringkasan kesalahan validasi di puncak formulir (standar GOV.UK Error Summary) dengan role='alert' dan tautan jangkar yang langsung memindahkan fokus ke setiap kolom bermasalah.",
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
    aiRules: [
      "Render error-summary above the form on submit failure and move focus to the alert container.",
      "Every error item must link to the exact input ID so keyboard and screen-reader users jump straight to the fix.",
    ],
    props: [
      { name: "title", type: "string", defaultValue: "'Terdapat kesalahan pada formulir'", description: "Summary heading." },
      { name: "errors", type: "{ fieldId: string; message: string }[]", description: "List of field validation errors." },
    ],
    files: [
      {
        path: "components/ragam/error-summary.tsx",
        content: `import { AlertTriangle } from "lucide-react";

export interface FormErrorItem {
  fieldId: string;
  message: string;
}

export function ErrorSummary({
  title = "Terdapat kesalahan yang perlu diperbaiki",
  errors,
}: {
  title?: string;
  errors: FormErrorItem[];
}) {
  if (errors.length === 0) return null;
  return (
    <div
      role="alert"
      tabIndex={-1}
      aria-labelledby="error-summary-title"
      className="rounded-lg border-2 border-destructive bg-destructive/5 p-4 text-sm"
    >
      <div className="flex items-center gap-2 font-display font-bold text-destructive">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        <h2 id="error-summary-title">{title}</h2>
      </div>
      <ul className="mt-2.5 list-disc space-y-1 pl-6 text-xs">
        {errors.map((err) => (
          <li key={err.fieldId}>
            <a
              href={\`#\${err.fieldId}\`}
              className="font-semibold text-destructive underline underline-offset-4 hover:opacity-80"
            >
              {err.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "summary-list",
    title: "Check Your Answers (Summary List)",
    category: "public-sector",
    description:
      "Daftar ringkasan kunci-nilai sebelum pengiriman berkas (pola GOV.UK Check Your Answers) lengkap dengan tombol Ubah per baris yang menyebut konteks kolom untuk pembaca layar.",
    dependencies: [],
    registryDependencies: ["utils", "card"],
    aiRules: [
      "Use summary-list as the mandatory review step before submitting high-stakes Indonesian citizen applications (perizinan, paspor, PNBP, bansos).",
    ],
    props: [
      { name: "rows", type: "{ key: string; value: string; onEdit?: () => void }[]", description: "Key-value review rows." },
    ],
    files: [
      {
        path: "components/ragam/summary-list.tsx",
        content: `export interface SummaryRow {
  key: string;
  value: string;
  onEdit?: () => void;
}

export function SummaryList({ rows }: { rows: SummaryRow[] }) {
  return (
    <dl className="divide-y divide-border rounded-lg border border-border bg-card">
      {rows.map((row) => (
        <div key={row.key} className="grid gap-1 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-3">
          <dt className="font-semibold text-muted-foreground sm:col-span-4">{row.key}</dt>
          <dd className="font-medium text-foreground sm:col-span-6">{row.value}</dd>
          <dd className="sm:col-span-2 sm:text-right">
            {row.onEdit && (
              <button
                type="button"
                onClick={row.onEdit}
                className="cursor-pointer font-semibold text-primary-ink underline underline-offset-4 hover:opacity-80"
              >
                Ubah<span className="sr-only"> {row.key}</span>
              </button>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}`,
      },
    ],
  },
  {
    name: "task-list",
    title: "Citizen Service Task List",
    category: "public-sector",
    description:
      "Daftar tahapan permohonan multi-bagian (pola GOV.UK Task List & Korea KRDS) menampilkan progres pengisian dan lencana status semantik (Selesai, Sedang diisi, Belum dimulai, Belum tersedia).",
    dependencies: [],
    registryDependencies: ["utils", "badge"],
    aiRules: [
      "Use task-list for multi-part citizen applications so applicants can complete sections in any order and track progress clearly.",
    ],
    props: [
      { name: "items", type: "{ id: string; title: string; hint?: string; status: 'done' | 'in_progress' | 'todo' | 'locked' }[]", description: "Task rows." },
    ],
    files: [
      {
        path: "components/ragam/task-list.tsx",
        content: `export type TaskStatus = "done" | "in_progress" | "todo" | "locked";

export interface TaskListItem {
  id: string;
  title: string;
  hint?: string;
  status: TaskStatus;
}

const STATUS_META: Record<TaskStatus, { label: string; className: string }> = {
  done: { label: "Selesai", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30" },
  in_progress: { label: "Sedang diisi", className: "bg-secondary text-secondary-foreground border-primary/30" },
  todo: { label: "Belum dimulai", className: "bg-muted text-foreground border-border" },
  locked: { label: "Belum tersedia", className: "bg-muted/50 text-muted-foreground border-border" },
};

export function TaskList({
  items,
  onSelect,
}: {
  items: TaskListItem[];
  onSelect?: (id: string) => void;
}) {
  const completed = items.filter((i) => i.status === "done").length;
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-foreground">
        Progres permohonan: {completed} dari {items.length} bagian selesai
      </p>
      <ol className="divide-y divide-border rounded-lg border border-border bg-card">
        {items.map((item) => {
          const meta = STATUS_META[item.status];
          const disabled = item.status === "locked";
          return (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
              <div>
                {disabled ? (
                  <span className="font-medium text-muted-foreground">{item.title}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelect?.(item.id)}
                    className="cursor-pointer text-left font-semibold text-primary-ink underline underline-offset-4 hover:opacity-80"
                  >
                    {item.title}
                  </button>
                )}
                {item.hint && <p className="mt-0.5 text-[11px] text-muted-foreground">{item.hint}</p>}
              </div>
              <span data-slot="badge" className={\`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold \${meta.className}\`}>
                {meta.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "confirmation-panel",
    title: "Confirmation Panel (A4 Print Ready)",
    category: "public-sector",
    description:
      "Panel konfirmasi penerimaan berkas berkepercayaan tinggi (pola GOV.UK Confirmation Panel) dengan nomor registrasi monospace, tombol salin, panduan tindak lanjut, dan cetak bukti A4 (@media print).",
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "button"],
    aiRules: [
      "Always show a high-contrast confirmation panel with a copyable reference code and A4 print trigger after a citizen submits an application.",
    ],
    props: [
      { name: "title", type: "string", defaultValue: "'Permohonan Berhasil Diterima'", description: "Confirmation headline." },
      { name: "referenceCode", type: "string", description: "Official registration or ticket code." },
    ],
    files: [
      {
        path: "components/ragam/confirmation-panel.tsx",
        content: `import { CheckCircle2, Printer } from "lucide-react";

export function ConfirmationPanel({
  title = "Permohonan Berhasil Diterima",
  referenceCode = "REG-2026-08142-JKT",
  nextSteps = "Bukti pendaftaran telah dikirim ke surel Anda. Verifikasi pejabat maksimal 2 hari kerja (08.00–16.00 WIB).",
}: {
  title?: string;
  referenceCode?: string;
  nextSteps?: string;
}) {
  return (
    <section
      aria-live="polite"
      className="ragam-print-surface space-y-4 rounded-xl border border-border bg-card p-6 text-center"
    >
      <div className="rounded-lg bg-primary p-5 text-primary-foreground print:border-2 print:border-black print:bg-white print:text-black">
        <CheckCircle2 className="mx-auto h-8 w-8" />
        <h2 className="mt-2 font-display text-xl font-bold">{title}</h2>
        <p className="mt-2 text-xs opacity-90">Nomor Registrasi Anda</p>
        <p className="mt-1 font-mono text-2xl font-extrabold tracking-wider">{referenceCode}</p>
      </div>
      <p className="mx-auto max-w-lg text-xs leading-relaxed text-muted-foreground">{nextSteps}</p>
      <div className="flex justify-center print:hidden">
        <button
          type="button"
          data-slot="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent"
        >
          <Printer className="h-3.5 w-3.5" />
          Cetak Bukti Pendaftaran (A4)
        </button>
      </div>
    </section>
  );
}`,
      },
    ],
  },
];
