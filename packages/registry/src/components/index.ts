import { CORE_SHADCN_COMPONENTS } from "./core.js";
import { NATIONAL_GOV_PATTERNS } from "./national-patterns.js";

export interface ComponentPropSpec {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface RegistryComponentItem {
  name: string;
  title: string;
  category: "indonesia" | "public-sector" | "core";
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  aiRules: string[];
  props: ComponentPropSpec[];
  files: {
    path: string;
    content: string;
  }[];
}

export const REGISTRY_COMPONENTS: RegistryComponentItem[] = [
  // ======================== INDONESIA DOMAIN (10) ========================
  {
    name: "nik-input",
    title: "NIK Input",
    category: "indonesia",
    description:
      "Input 16-digit NIK dengan pemformatan 4-4-4-4 otomatis, validasi 38 kode provinsi Kemendagri, deteksi tanggal lahir & jenis kelamin (+40 hari Perempuan), serta mode sensor privasi.",
    dependencies: ["lucide-react"],
    registryDependencies: ["id-utils", "utils", "input", "badge"],
    aiRules: [
      "Always use nik-input instead of a generic text field whenever collecting Indonesian NIK/KTP.",
      "Respect the Dukcapil +40 day rule on digits 7-8 for female citizens.",
      "Never log unmasked NIK values to client telemetry.",
    ],
    props: [
      { name: "value", type: "string", description: "Controlled 16-digit NIK value." },
      { name: "onChange", type: "(raw: string, parsed: ParsedNik) => void", description: "Emits digits and parsed Dukcapil fields." },
      { name: "showMetadata", type: "boolean", defaultValue: "true", description: "Shows live province, DOB, and gender badges." },
    ],
    files: [
      {
        path: "components/ragam/nik-input.tsx",
        content: `import * as React from "react";
import { parseNik, type ParsedNik } from "@/lib/ragam-id";

export function NikInput({
  value,
  onChange,
  showMetadata = true,
}: {
  value: string;
  onChange: (raw: string, parsed: ParsedNik) => void;
  showMetadata?: boolean;
}) {
  const parsed = React.useMemo(() => parseNik(value), [value]);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <label className="font-medium text-foreground">Nomor Induk Kependudukan (NIK)</label>
        <span className="font-mono text-muted-foreground">{parsed.raw.length}/16 digit</span>
      </div>
      <input
        inputMode="numeric"
        value={parsed.formatted}
        onChange={(e) => {
          const next = parseNik(e.target.value);
          onChange(next.raw, next);
        }}
        placeholder="3171 0621 0495 0001"
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 font-mono text-sm tracking-wider"
      />
      {parsed.error && <p className="text-xs text-destructive">{parsed.error}</p>}
      {showMetadata && parsed.valid && (
        <div className="flex flex-wrap gap-1.5 text-xs">
          <span className="rounded bg-secondary px-2 py-0.5 text-secondary-foreground">{parsed.provinceName} ({parsed.provinceCode})</span>
          <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">Lahir: {parsed.birthDate}</span>
          <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">{parsed.gender}</span>
        </div>
      )}
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "nip-input",
    title: "NIP ASN Input (18 Digit)",
    category: "indonesia",
    description:
      "Input 18-digit NIP Pegawai Negeri Sipil (PNS/ASN) sesuai format BKN (YYYYMMDD YYYYMM J NNN) dengan ekstraksi tanggal lahir, TMT CPNS, jenis kelamin, dan estimasi tahun pensiun BUP.",
    dependencies: [],
    registryDependencies: ["id-utils", "utils", "input", "badge"],
    aiRules: [
      "Use nip-input for ASN/PNS internal portals, kepegawaian (SIASN/MyASN), and Tata Naskah Dinas signature blocks.",
      "Format NIP strictly as 8-6-1-3 groups (e.g. 19900421 201503 1 002).",
    ],
    props: [
      { name: "value", type: "string", description: "Controlled 18-digit NIP string." },
      { name: "onChange", type: "(raw: string, parsed: ParsedNip) => void", description: "Emits digits and BKN parsed metadata." },
    ],
    files: [
      {
        path: "components/ragam/nip-input.tsx",
        content: `import * as React from "react";
import { parseNip, type ParsedNip } from "@/lib/ragam-id";

export function NipInput({ value, onChange }: { value: string; onChange: (raw: string, parsed: ParsedNip) => void }) {
  const parsed = React.useMemo(() => parseNip(value), [value]);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <label className="font-medium text-foreground">NIP ASN (18 Digit BKN)</label>
        <span className="font-mono text-muted-foreground">{parsed.raw.length}/18</span>
      </div>
      <input
        inputMode="numeric"
        value={parsed.formatted}
        onChange={(e) => {
          const next = parseNip(e.target.value);
          onChange(next.raw, next);
        }}
        placeholder="19900421 201503 1 002"
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 font-mono text-sm tracking-wide"
      />
      {parsed.valid && (
        <div className="flex flex-wrap gap-1.5 text-xs">
          <span className="rounded bg-secondary px-2 py-0.5 text-secondary-foreground">TMT CPNS: {parsed.tmtCpns}</span>
          <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">{parsed.gender}</span>
          <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">Est. BUP: {parsed.estimatedRetirementYear}</span>
        </div>
      )}
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "npwp-input",
    title: "NPWP Input (15 & 16 Digit)",
    category: "indonesia",
    description:
      "Input NPWP yang mendeteksi otomatis format lama 15 digit (XX.XXX.XXX.X-XXX.XXX) dan format baru 16 digit NIK sesuai PMK 112/2022.",
    dependencies: [],
    registryDependencies: ["id-utils", "utils", "input", "badge"],
    aiRules: [
      "Always accept both 15-digit legacy NPWP and 16-digit NIK-integrated NPWP.",
    ],
    props: [
      { name: "value", type: "string", description: "Controlled NPWP value." },
      { name: "onChange", type: "(raw: string) => void", description: "Fires with normalized digits." },
    ],
    files: [
      {
        path: "components/ragam/npwp-input.tsx",
        content: `import { parseNpwp } from "@/lib/ragam-id";
export function NpwpInput({ value, onChange }: { value: string; onChange: (raw: string) => void }) {
  const parsed = parseNpwp(value);
  return (
    <input
      inputMode="numeric"
      value={parsed.formatted}
      onChange={(e) => onChange(parseNpwp(e.target.value).raw)}
      placeholder="09.254.294.3-407.000 atau 16 digit"
      className="flex h-10 w-full rounded-md border border-input bg-background px-3 font-mono text-sm"
    />
  );
}`,
      },
    ],
  },
  {
    name: "rupiah-input",
    title: "Rupiah & Terbilang Input",
    category: "indonesia",
    description:
      "Input nominal IDR dengan pemisah ribuan titik (Rp 1.750.000), tombol preset cepat, dan konversi Terbilang Bahasa Indonesia otomatis.",
    dependencies: [],
    registryDependencies: ["id-utils", "utils", "input"],
    aiRules: [
      "Format Indonesian currency with dot separators (Rp 1.500.000), never English commas.",
      "Display terbilang on disbursement, APBD/APBN, tax, and invoice screens.",
    ],
    props: [
      { name: "value", type: "number", description: "Integer amount in IDR." },
      { name: "onChange", type: "(amount: number) => void", description: "Callback on value change." },
      { name: "showTerbilang", type: "boolean", defaultValue: "true", description: "Displays Bahasa Indonesia terbilang." },
    ],
    files: [
      {
        path: "components/ragam/rupiah-input.tsx",
        content: `import { formatRupiah, parseRupiah, terbilang } from "@/lib/ragam-id";
export function RupiahInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="space-y-2">
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3 font-mono text-xs text-muted-foreground">Rp</span>
        <input
          inputMode="numeric"
          value={formatRupiah(value, false)}
          onChange={(e) => onChange(parseRupiah(e.target.value))}
          className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-right font-mono text-sm"
        />
      </div>
      <p className="text-xs italic text-muted-foreground capitalize">{terbilang(value)}</p>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "wilayah-select",
    title: "Wilayah 38 Provinsi Select",
    category: "indonesia",
    description:
      "Pemilih alamat berjenjang lengkap mencakup seluruh 38 Provinsi Indonesia (Aceh 11 s.d. Papua Barat Daya 96) -> Kabupaten/Kota -> Kecamatan berbasis kode Kemendagri.",
    dependencies: [],
    registryDependencies: ["id-utils", "utils", "select"],
    aiRules: [
      "Include all 38 Indonesian provinces (including Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya).",
      "Reset regency and district whenever province changes.",
    ],
    props: [
      { name: "onChange", type: "(selection: { provinceCode: string; regencyCode: string; districtCode: string }) => void", description: "Emits Kemendagri codes." },
    ],
    files: [
      {
        path: "components/ragam/wilayah-select.tsx",
        content: `import * as React from "react";
import { WILAYAH_SAMPLE } from "@/lib/ragam-id";
export function WilayahSelect() {
  const [provCode, setProvCode] = React.useState("31");
  const prov = WILAYAH_SAMPLE.find((p) => p.code === provCode) ?? WILAYAH_SAMPLE[0]!;
  const [regCode, setRegCode] = React.useState(prov.regencies[0]!.code);
  const reg = prov.regencies.find((r) => r.code === regCode) ?? prov.regencies[0]!;
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      <select value={prov.code} onChange={(e) => { const n = WILAYAH_SAMPLE.find((p) => p.code === e.target.value)!; setProvCode(n.code); setRegCode(n.regencies[0]!.code); }} className="h-9 rounded-md border border-input bg-background px-2 text-sm">
        {WILAYAH_SAMPLE.map((p) => <option key={p.code} value={p.code}>{p.code} · {p.name}</option>)}
      </select>
      <select value={reg.code} onChange={(e) => setRegCode(e.target.value)} className="h-9 rounded-md border border-input bg-background px-2 text-sm">
        {prov.regencies.map((r) => <option key={r.code} value={r.code}>{r.name}</option>)}
      </select>
      <select className="h-9 rounded-md border border-input bg-background px-2 text-sm">
        {reg.districts.map((d) => <option key={d.code} value={d.code}>Kec. {d.name}</option>)}
      </select>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "phone-id-input",
    title: "Nomor HP / WhatsApp +62",
    category: "indonesia",
    description:
      "Normalisasi nomor seluler lokal (08 / 628 / +628 -> +62 8XX-XXXX-XXXX) dengan deteksi operator (Telkomsel, Indosat, XL, AXIS, Tri, Smartfren).",
    dependencies: [],
    registryDependencies: ["id-utils", "utils", "input", "badge"],
    aiRules: ["Normalize leading 0 to +62 automatically and store E.164 (+628...)."],
    props: [
      { name: "value", type: "string", description: "Phone string." },
      { name: "onChange", type: "(e164: string) => void", description: "Normalized +62 E.164 value." },
    ],
    files: [
      {
        path: "components/ragam/phone-id-input.tsx",
        content: `import { formatPhoneId } from "@/lib/ragam-id";
export function PhoneIdInput({ value, onChange }: { value: string; onChange: (e164: string) => void }) {
  const parsed = formatPhoneId(value);
  return (
    <input
      type="tel"
      value={parsed.display}
      onChange={(e) => onChange(formatPhoneId(e.target.value).e164)}
      placeholder="+62 812-3456-7890"
      className="h-10 w-full rounded-md border border-input bg-background px-3 font-mono text-sm"
    />
  );
}`,
      },
    ],
  },
  {
    name: "qris-card",
    title: "QRIS Payment Card",
    category: "indonesia",
    description:
      "Kartu checkout QRIS standar Bank Indonesia lengkap dengan NMID, quiet-zone putih konstan di dark mode, nominal Rupiah, dan tombol salin kode bayar.",
    dependencies: ["lucide-react"],
    registryDependencies: ["id-utils", "utils", "card", "button"],
    aiRules: ["Always keep QR matrix quiet zone pure white (#ffffff) even in dark mode."],
    props: [
      { name: "merchantName", type: "string", description: "Merchant or PNBP institution name." },
      { name: "nmid", type: "string", description: "National Merchant ID." },
      { name: "amount", type: "number", description: "Total amount in IDR." },
    ],
    files: [
      {
        path: "components/ragam/qris-card.tsx",
        content: `import { formatRupiah } from "@/lib/ragam-id";
export function QrisCard({ merchantName, nmid, amount }: { merchantName: string; nmid: string; amount: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary-ink">QRIS Nasional</p>
      <p className="text-sm font-semibold">{merchantName} ({nmid})</p>
      <p className="mt-3 font-mono text-xl font-bold">{formatRupiah(amount)}</p>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "tanggal-merah-calendar",
    title: "Kalender Hari Libur Nasional",
    category: "indonesia",
    description:
      "Kalender interaktif Bahasa Indonesia (Senin–Minggu) yang otomatis menandai Tanggal Merah Hari Libur Nasional & Cuti Bersama 2026.",
    dependencies: ["lucide-react"],
    registryDependencies: ["id-utils", "utils", "card", "badge"],
    aiRules: [
      "Use Indonesian weekday headers (Sen, Sel, Rab, Kam, Jum, Sab, Min) and highlight official SKB 3 Menteri national holidays.",
    ],
    props: [
      { name: "initialMonth", type: "number", defaultValue: "8", description: "1-indexed month (1..12)." },
      { name: "onSelectDate", type: "(isoDate: string) => void", description: "Fires when a day is selected." },
    ],
    files: [
      {
        path: "components/ragam/tanggal-merah-calendar.tsx",
        content: `import { HARI_LIBUR_2026 } from "@/lib/ragam-id";
export function TanggalMerahList({ month = 8 }: { month?: number }) {
  const prefix = \`2026-\${String(month).padStart(2, "0")}\`;
  const list = HARI_LIBUR_2026.filter((h) => h.date.startsWith(prefix));
  return (
    <ul className="space-y-1.5 text-xs">
      {list.map((h) => (
        <li key={h.date} className="flex justify-between rounded-md border border-border px-3 py-2">
          <span className="font-mono text-destructive">{h.date}</span>
          <span className="font-medium text-foreground">{h.name}</span>
        </li>
      ))}
    </ul>
  );
}`,
      },
    ],
  },
  {
    name: "nomor-surat-builder",
    title: "Nomor Surat Dinas Builder",
    category: "indonesia",
    description:
      "Generator nomor naskah dinas sesuai pedoman ANRI (Kode Sifat, Nomor Urut, Kode Unit, Klasifikasi Arsip, Bulan Romawi otomatis, Tahun).",
    dependencies: ["lucide-react"],
    registryDependencies: ["id-utils", "utils", "input", "select", "button"],
    aiRules: ["Always convert calendar months to uppercase Roman numerals (I..XII) in official Indonesian letter numbers."],
    props: [
      { name: "unit", type: "string", defaultValue: "'SETJEN'", description: "Directorate or Secretariat code." },
    ],
    files: [
      {
        path: "components/ragam/nomor-surat-builder.tsx",
        content: `import { buildNomorSurat } from "@/lib/ragam-id";
export function NomorSuratPreview() {
  return (
    <code className="rounded-md border border-border bg-muted px-3 py-1.5 font-mono text-sm font-semibold">
      {buildNomorSurat({ sifat: "B", urut: "042", unit: "SETJEN", klasifikasi: "TI.02", month: 12, year: 2026 })}
    </code>
  );
}`,
      },
    ],
  },
  {
    name: "hari-libur-badge",
    title: "Hari Kerja / SLA Badge",
    category: "indonesia",
    description:
      "Indikator hari kerja efektif dan zona waktu Indonesia (WIB / WITA / WIT) untuk jam operasional layanan publik.",
    dependencies: [],
    registryDependencies: ["badge"],
    aiRules: ["Always specify WIB, WITA, or WIT explicitly on Indonesian service hours and deadlines."],
    props: [
      { name: "zone", type: "'WIB' | 'WITA' | 'WIT'", defaultValue: "'WIB'", description: "Indonesian time zone." },
    ],
    files: [
      {
        path: "components/ragam/hari-libur-badge.tsx",
        content: `export function HariKerjaBadge({ zone = "WIB" }: { zone?: "WIB" | "WITA" | "WIT" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      Layanan Aktif · 08.00–16.00 {zone}
    </span>
  );
}`,
      },
    ],
  },

  // ======================== PUBLIC SECTOR / SPBE (6) ========================
  {
    name: "kop-surat",
    title: "Kop Surat Resmi",
    category: "public-sector",
    description:
      "Header naskah dinas siap cetak dengan garis ganda Tata Naskah Dinas, palet K/L/P/D aktif, dan slot `emblemSrc` untuk lambang resmi instansi.",
    dependencies: [],
    registryDependencies: [],
    aiRules: ["Expose `emblemSrc` so authorized institutions provide their official SVG seal per UU 24/2009."],
    props: [
      { name: "institution", type: "string", description: "Institution name." },
      { name: "unit", type: "string", description: "Directorate / Dinas." },
      { name: "emblemSrc", type: "string", description: "Optional authorized official logo URL." },
    ],
    files: [
      {
        path: "components/ragam/kop-surat.tsx",
        content: `export function KopSurat({ institution, unit, address, emblemSrc }: { institution: string; unit: string; address: string; emblemSrc?: string }) {
  return (
    <header className="border-b-[3px] border-double border-foreground pb-4 text-center">
      <div className="flex items-center justify-center gap-4">
        {emblemSrc ? <img src={emblemSrc} alt={institution} className="h-14 w-14 object-contain" /> : null}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{institution}</p>
          <h2 className="text-base font-bold uppercase">{unit}</h2>
          <p className="text-xs text-muted-foreground">{address}</p>
        </div>
      </div>
    </header>
  );
}`,
      },
    ],
  },
  {
    name: "layanan-card",
    title: "Kartu Layanan Publik",
    category: "public-sector",
    description:
      "Kartu katalog layanan SPBE menampilkan waktu penyelesaian (SLA), transparansi biaya (Gratis / PNBP), dan kanal daring.",
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "card", "badge"],
    aiRules: ["Always include explicit SLA and tariff transparency on public service cards."],
    props: [
      { name: "title", type: "string", description: "Service title." },
      { name: "sla", type: "string", description: "Completion SLA." },
      { name: "fee", type: "string", description: "Tariff or Gratis." },
    ],
    files: [
      {
        path: "components/ragam/layanan-card.tsx",
        content: `export function LayananCard({ title, description, sla, fee }: { title: string; description: string; sla: string; fee: string }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4">
      <div className="flex justify-between gap-2"><h3 className="text-sm font-semibold">{title}</h3><span className="font-mono text-xs font-semibold text-primary-ink">{fee}</span></div>
      <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>
      <p className="mt-3 border-t border-border pt-2 text-xs text-muted-foreground">SLA: {sla}</p>
    </article>
  );
}`,
      },
    ],
  },
  {
    name: "status-permohonan",
    title: "Status Permohonan BSrE",
    category: "public-sector",
    description:
      "Pelacak tahapan berkas warga dari pendaftaran, verifikasi pejabat, TTE BSrE, hingga penerbitan dokumen.",
    dependencies: [],
    registryDependencies: ["card"],
    aiRules: ["Display ticket ID and timestamps in WIB/WITA/WIT."],
    props: [
      { name: "ticket", type: "string", description: "Registration code." },
      { name: "currentStep", type: "number", defaultValue: "2", description: "Zero-based active stage." },
    ],
    files: [
      {
        path: "components/ragam/status-permohonan.tsx",
        content: `export function StatusPermohonan({ ticket, currentStep = 2 }: { ticket: string; currentStep?: number }) {
  const steps = ["Diterima", "Verifikasi", "TTE BSrE", "Selesai"];
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="mb-3 font-mono text-xs text-muted-foreground">{ticket}</p>
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((s, i) => (
          <li key={s}><div className={\`h-1.5 rounded-full \${i <= currentStep ? "bg-primary" : "bg-muted"}\`} /><span className="mt-1 block text-xs">{s}</span></li>
        ))}
      </ol>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "spbe-toolbar",
    title: "SPBE Accessibility & Display Bar",
    category: "public-sector",
    description:
      "Bilah pengaturan aksesibilitas & bahasa aktif (setara DSFR Paramètres d'affichage / India UX4G) untuk skala huruf 100%/115%/130%, mode kontras tinggi AAA, kurangi animasi, dan pengalih ID/EN.",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    aiRules: [
      "Wire spbe-toolbar controls directly to document.documentElement data attributes (data-ragam-scale, data-ragam-contrast, data-ragam-motion, and lang) persisted in localStorage.",
    ],
    props: [
      { name: "scale", type: "100 | 115 | 130", defaultValue: "100", description: "Root font scale percentage." },
      { name: "highContrast", type: "boolean", defaultValue: "false", description: "Enables high-contrast AAA borders and underlined links." },
      { name: "reducedMotion", type: "boolean", defaultValue: "false", description: "Disables CSS transitions and animations." },
      { name: "locale", type: "'id' | 'en'", defaultValue: "'id'", description: "Active ID/EN language." },
    ],
    files: [
      {
        path: "components/ragam/spbe-toolbar.tsx",
        content: `export function SpbeToolbar({
  scale,
  onScaleChange,
  highContrast,
  onHighContrastChange,
  reducedMotion,
  onReducedMotionChange,
  locale = "id",
  onLocaleChange,
}: {
  scale: 100 | 115 | 130;
  onScaleChange: (n: 100 | 115 | 130) => void;
  highContrast: boolean;
  onHighContrastChange: (v: boolean) => void;
  reducedMotion: boolean;
  onReducedMotionChange: (v: boolean) => void;
  locale?: "id" | "en";
  onLocaleChange?: (l: "id" | "en") => void;
}) {
  return (
    <div role="region" aria-label="Pengaturan Aksesibilitas SPBE" className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
      <span className="font-semibold text-foreground">Aksesibilitas SPBE:</span>
      {([100, 115, 130] as const).map((pct) => (
        <button key={pct} type="button" aria-pressed={scale === pct} onClick={() => onScaleChange(pct)} className={\`cursor-pointer rounded border px-2 py-0.5 font-mono \${scale === pct ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}\`}>
          {pct}%
        </button>
      ))}
      <button type="button" aria-pressed={highContrast} onClick={() => onHighContrastChange(!highContrast)} className={\`cursor-pointer rounded border px-2 py-0.5 \${highContrast ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}\`}>
        Kontras AAA
      </button>
      <button type="button" aria-pressed={reducedMotion} onClick={() => onReducedMotionChange(!reducedMotion)} className={\`cursor-pointer rounded border px-2 py-0.5 \${reducedMotion ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}\`}>
        Kurangi Gerak
      </button>
      {onLocaleChange && (
        <button type="button" onClick={() => onLocaleChange(locale === "id" ? "en" : "id")} className="cursor-pointer rounded border border-border bg-background px-2 py-0.5 font-mono">
          {locale.toUpperCase()}
        </button>
      )}
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "institution-badge",
    title: "Institution Identity Badge",
    category: "public-sector",
    description:
      "Lencana identitas K/L/P/D menampilkan bar warna hasil ekstraksi logo resmi, akronim, dan kategori instansi.",
    dependencies: [],
    registryDependencies: [],
    aiRules: ["Render the institution's extracted logo color strip alongside acronym and portal URL."],
    props: [
      { name: "name", type: "string", description: "Institution name." },
      { name: "acronym", type: "string", description: "Short acronym." },
    ],
    files: [
      {
        path: "components/ragam/institution-badge.tsx",
        content: `export function InstitutionBadge({ name, acronym }: { name: string; acronym: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-1.5">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground">{acronym.slice(0, 3)}</span>
      <div className="leading-tight"><p className="text-xs font-semibold">{name}</p><p className="font-mono text-[10px] text-muted-foreground">{acronym}</p></div>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "antrean-ticket",
    title: "Kartu Antrean MPP / Loket",
    category: "public-sector",
    description:
      "Tiket antrean digital Mal Pelayanan Publik (MPP) dengan nomor loket, estimasi waktu tunggu, dan status panggilan real-time.",
    dependencies: [],
    registryDependencies: ["utils", "card", "badge"],
    aiRules: ["Use large tabular monospace numbers for queue codes (e.g. A-042) so tickets are scannable from a phone screen."],
    props: [
      { name: "code", type: "string", defaultValue: "'A-042'", description: "Queue ticket number." },
      { name: "counter", type: "string", defaultValue: "'Loket 3 · Dukcapil'", description: "Counter label." },
    ],
    files: [
      {
        path: "components/ragam/antrean-ticket.tsx",
        content: `export function AntreanTicket({ code = "A-042", counter = "Loket 3 · Layanan Terpadu" }: { code?: string; counter?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card p-5 text-center">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">Nomor Antrean MPP</p>
      <p className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-foreground">{code}</p>
      <p className="mt-2 text-xs font-medium text-primary-ink">{counter}</p>
    </div>
  );
}`,
      },
    ],
  },

  // ======================== NATIONAL TRUST CHROME & CITIZEN PATTERNS (9) ========================
  ...NATIONAL_GOV_PATTERNS,

  // ======================== CORE SHADCN PRIMITIVES (55) ========================
  ...CORE_SHADCN_COMPONENTS,
];

export const COMPONENTS_BY_NAME: Record<string, RegistryComponentItem> =
  Object.fromEntries(REGISTRY_COMPONENTS.map((c) => [c.name, c]));
