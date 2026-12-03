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

function makeCoreItem(spec: {
  name: string;
  title: string;
  description: string;
  aiRules: string[];
  props: ComponentPropSpec[];
  code: string;
}): RegistryComponentItem {
  return {
    name: spec.name,
    title: spec.title,
    category: "core",
    description: spec.description,
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    aiRules: spec.aiRules,
    props: spec.props,
    files: [{ path: `components/ui/${spec.name}.tsx`, content: spec.code }],
  };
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
    registryDependencies: ["input", "badge"],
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
import { parseNik, type ParsedNik } from "@ragam-ui/registry";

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
    registryDependencies: ["input", "badge"],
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
import { parseNip, type ParsedNip } from "@ragam-ui/registry";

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
    registryDependencies: ["input", "badge"],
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
        content: `import { parseNpwp } from "@ragam-ui/registry";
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
    registryDependencies: ["input"],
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
        content: `import { formatRupiah, parseRupiah, terbilang } from "@ragam-ui/registry";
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
    registryDependencies: ["select"],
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
import { WILAYAH_SAMPLE } from "@ragam-ui/registry";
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
    registryDependencies: ["input", "badge"],
    aiRules: ["Normalize leading 0 to +62 automatically and store E.164 (+628...)."],
    props: [
      { name: "value", type: "string", description: "Phone string." },
      { name: "onChange", type: "(e164: string) => void", description: "Normalized +62 E.164 value." },
    ],
    files: [
      {
        path: "components/ragam/phone-id-input.tsx",
        content: `import { formatPhoneId } from "@ragam-ui/registry";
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
    registryDependencies: ["card", "button"],
    aiRules: ["Always keep QR matrix quiet zone pure white (#ffffff) even in dark mode."],
    props: [
      { name: "merchantName", type: "string", description: "Merchant or PNBP institution name." },
      { name: "nmid", type: "string", description: "National Merchant ID." },
      { name: "amount", type: "number", description: "Total amount in IDR." },
    ],
    files: [
      {
        path: "components/ragam/qris-card.tsx",
        content: `import { formatRupiah } from "@ragam-ui/registry";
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
    registryDependencies: ["card", "badge"],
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
        content: `import { HARI_LIBUR_2026 } from "@ragam-ui/registry";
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
    registryDependencies: ["input", "select", "button"],
    aiRules: ["Always convert calendar months to uppercase Roman numerals (I..XII) in official Indonesian letter numbers."],
    props: [
      { name: "unit", type: "string", defaultValue: "'SETJEN'", description: "Directorate or Secretariat code." },
    ],
    files: [
      {
        path: "components/ragam/nomor-surat-builder.tsx",
        content: `import { buildNomorSurat } from "@ragam-ui/registry";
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
    registryDependencies: ["card", "badge"],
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
    title: "SPBE Accessibility Bar",
    category: "public-sector",
    description:
      "Bilah aksesibilitas standar portal publik Indonesia untuk skala huruf (A-/A/A+) dan garis bawah tautan.",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    aiRules: ["Provide SPBE accessibility controls on citizen-facing portals."],
    props: [{ name: "onScaleChange", type: "(pct: number) => void", description: "Adjusts reading scale." }],
    files: [
      {
        path: "components/ragam/spbe-toolbar.tsx",
        content: `export function SpbeToolbar({ scale, onScaleChange }: { scale: number; onScaleChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
      <span>Aksesibilitas SPBE:</span>
      <button onClick={() => onScaleChange(scale - 10)} className="rounded border px-2 py-0.5">A-</button>
      <button onClick={() => onScaleChange(100)} className="rounded border px-2 py-0.5">{scale}%</button>
      <button onClick={() => onScaleChange(scale + 10)} className="rounded border px-2 py-0.5">A+</button>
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
    registryDependencies: ["card", "badge"],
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

  // ======================== CORE SHADCN PRIMITIVES (24) ========================
  makeCoreItem({
    name: "accordion",
    title: "Accordion",
    description: "Panel lipat vertikal aksesibel untuk FAQ layanan publik, persyaratan berkas, dan dokumen regulasi.",
    aiRules: ["Use native button triggers with aria-expanded for keyboard accessibility."],
    props: [{ name: "items", type: "{ id: string; title: string; content: string }[]", description: "Accordion sections." }],
    code: `import * as React from "react";
export function Accordion({ items }: { items: { id: string; title: string; content: string }[] }) {
  const [openId, setOpenId] = React.useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {items.map((item) => (
        <div key={item.id}>
          <button type="button" aria-expanded={openId === item.id} onClick={() => setOpenId(openId === item.id ? null : item.id)} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-muted/40">
            <span>{item.title}</span><span className="font-mono text-xs">{openId === item.id ? "−" : "+"}</span>
          </button>
          {openId === item.id && <div className="px-4 pb-3.5 text-xs leading-relaxed text-muted-foreground">{item.content}</div>}
        </div>
      ))}
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "alert",
    title: "Alert",
    description: "Notifikasi inline untuk pengumuman resmi, peringatan pemeliharaan sistem, dan pesan validasi.",
    aiRules: ["Use role='alert' for destructive warnings and role='status' for informational banners."],
    props: [{ name: "variant", type: "'default' | 'destructive'", defaultValue: "'default'", description: "Alert emphasis." }],
    code: `export function Alert({ title, description, variant = "default" }: { title: string; description: string; variant?: "default" | "destructive" }) {
  return (
    <div role="alert" className={\`rounded-lg border p-4 text-xs \${variant === "destructive" ? "border-destructive/50 text-destructive" : "border-border bg-card text-foreground"}\`}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 opacity-85">{description}</p>
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "avatar",
    title: "Avatar",
    description: "Foto profil atau inisial pejabat/pengguna dengan fallback kontras tinggi berbasis token tema.",
    aiRules: ["Provide initials fallback whenever profile photo URL is unavailable."],
    props: [{ name: "name", type: "string", description: "Full name for initials & alt text." }],
    code: `export function Avatar({ name, src }: { name: string; src?: string }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return src ? <img src={src} alt={name} className="h-9 w-9 rounded-full object-cover" /> : <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-mono text-xs font-bold text-secondary-foreground">{initials}</span>;
}`,
  }),
  makeCoreItem({
    name: "badge",
    title: "Badge",
    description: "Tag status ringkas untuk kategori layanan, kode provinsi, dan audit kontras.",
    aiRules: ["Keep badge labels under 3 words."],
    props: [{ name: "variant", type: "'default' | 'secondary' | 'outline' | 'muted'", defaultValue: "'secondary'", description: "Visual variant." }],
    code: `export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">{children}</span>;
}`,
  }),
  makeCoreItem({
    name: "breadcrumb",
    title: "Breadcrumb",
    description: "Navigasi hierarki halaman standar SPBE untuk portal informasi publik yang dalam.",
    aiRules: ["Mark the current item with aria-current='page'."],
    props: [{ name: "items", type: "{ label: string; href?: string }[]", description: "Breadcrumb path segments." }],
    code: `export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
      {items.map((item, i) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          {i > 0 && <span>/</span>}
          <span className={i === items.length - 1 ? "font-medium text-foreground" : ""}>{item.label}</span>
        </span>
      ))}
    </nav>
  );
}`,
  }),
  makeCoreItem({
    name: "button",
    title: "Button",
    description: "Tombol primitif bergaya shadcn/ui yang otomatis menjaga kontras WCAG AA bahkan untuk tema kuning/emas seperti Kemlu & KemenPU.",
    aiRules: ["Use variant='default' for the single primary action per section; use outline/secondary for supporting actions."],
    props: [
      { name: "variant", type: "'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'", defaultValue: "'default'", description: "Visual style." },
      { name: "size", type: "'sm' | 'default' | 'lg' | 'icon'", defaultValue: "'default'", description: "Size preset." },
    ],
    code: `export function Button({ variant = "default", className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "secondary" | "outline" }) {
  const styles = variant === "outline" ? "border border-input bg-background hover:bg-accent" : variant === "secondary" ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90";
  return <button className={\`inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors \${styles} \${className}\`} {...props} />;
}`,
  }),
  makeCoreItem({
    name: "card",
    title: "Card",
    description: "Kontainer kartu berbingkai hairline 1px dengan header, deskripsi, konten, dan footer.",
    aiRules: ["Avoid heavy drop shadows; rely on crisp 1px border-border separation."],
    props: [{ name: "className", type: "string", description: "Additional Tailwind classes." }],
    code: `export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={\`rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs \${className}\`}>{children}</div>;
}`,
  }),
  makeCoreItem({
    name: "checkbox",
    title: "Checkbox",
    description: "Kotak centang persetujuan formulir warga (pakta integritas, persetujuan PDP UU 27/2022).",
    aiRules: ["Always pair checkboxes with a clickable label element."],
    props: [{ name: "checked", type: "boolean", description: "Checked state." }],
    code: `export function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-foreground">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 rounded border-input accent-primary" />
      <span>{label}</span>
    </label>
  );
}`,
  }),
  makeCoreItem({
    name: "data-table",
    title: "Data Table",
    description: "Tabel data interaktif dengan pencarian, filter status, format Rupiah rata kanan, dan tampilan transparan APBN/APBD/PPID.",
    aiRules: ["Right-align numeric Rupiah columns with tabular-nums (`font-mono tabular-nums`)."],
    props: [{ name: "rows", type: "Record<string, unknown>[]", description: "Tabular dataset." }],
    code: `export function DataTable({ rows }: { rows: { kode: string; layanan: string; status: string; nominal: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-border bg-muted/50 text-muted-foreground">
          <tr><th className="px-3.5 py-2.5">Kode</th><th className="px-3.5 py-2.5">Layanan</th><th className="px-3.5 py-2.5">Status</th><th className="px-3.5 py-2.5 text-right">PNBP</th></tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {rows.map((r) => (<tr key={r.kode}><td className="px-3.5 py-2.5 font-mono">{r.kode}</td><td className="px-3.5 py-2.5 font-medium">{r.layanan}</td><td className="px-3.5 py-2.5">{r.status}</td><td className="px-3.5 py-2.5 text-right font-mono tabular-nums">{r.nominal}</td></tr>))}
        </tbody>
      </table>
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "dialog",
    title: "Dialog / Modal",
    description: "Dialog konfirmasi modal aksesibel dengan backdrop blur dan dukungan tombol Escape.",
    aiRules: ["Trap focus and close on Escape key for accessible dialogs."],
    props: [{ name: "open", type: "boolean", description: "Controls visibility." }],
    code: `export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl border border-border bg-popover p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="mt-3 text-xs text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "dropdown-menu",
    title: "Dropdown Menu",
    description: "Menu aksi kontekstual untuk baris tabel, pilihan ekspor dokumen, dan profil pengguna.",
    aiRules: ["Keep menu actions scannable with concise Bahasa Indonesia verbs (Unduh PDF, Salin Nomor, Arsipkan)."],
    props: [{ name: "items", type: "string[]", description: "Menu items." }],
    code: `import * as React from "react";
export function DropdownMenu({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block">
      <button type="button" onClick={() => setOpen(!open)} className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium">{label}</button>
      {open && <div className="absolute left-0 z-20 mt-1.5 w-44 rounded-lg border border-border bg-popover p-1 shadow-md">{items.map((it) => <button key={it} type="button" onClick={() => setOpen(false)} className="block w-full rounded px-2.5 py-1.5 text-left text-xs hover:bg-muted">{it}</button>)}</div>}
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "input",
    title: "Input",
    description: "Kolom teks dasar bergaya shadcn/ui dengan ring fokus yang mewarisi token instansi.",
    aiRules: ["Always pair inputs with an explicit visible label or aria-label."],
    props: [{ name: "placeholder", type: "string", description: "Input placeholder." }],
    code: `export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" {...props} />;
}`,
  }),
  makeCoreItem({
    name: "input-otp",
    title: "Input OTP (6 Digit)",
    description: "Input kode verifikasi 6 digit untuk OTP WhatsApp/SMS, autentikasi SSO ASN, dan otorisasi TTE BSrE.",
    aiRules: ["Support paste of full 6-digit codes and auto-advance focus between slots."],
    props: [{ name: "length", type: "number", defaultValue: "6", description: "Number of OTP digits." }],
    code: `import * as React from "react";
export function InputOtp({ length = 6 }: { length?: number }) {
  const [code, setCode] = React.useState("482910");
  return (
    <div className="flex gap-2">
      {Array.from({ length }).map((_, i) => (
        <input key={i} maxLength={1} value={code[i] ?? ""} onChange={(e) => { const next = code.split(""); next[i] = e.target.value.replace(/\\D/g, ""); setCode(next.join("")); }} className="h-11 w-10 rounded-md border border-input bg-background text-center font-mono text-base font-bold" />
      ))}
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "pagination",
    title: "Pagination",
    description: "Navigasi halaman untuk pengumuman publik, arsip regulasi JDIH, dan katalog layanan instansi.",
    aiRules: ["Show current page and total pages clearly for large regulatory archives."],
    props: [{ name: "page", type: "number", description: "Current page." }],
    code: `export function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (p: number) => void }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <button onClick={() => onChange(Math.max(1, page - 1))} className="rounded-md border border-border px-2.5 py-1">Sebelumnya</button>
      <span className="px-2 font-mono text-muted-foreground">{page} / {total}</span>
      <button onClick={() => onChange(Math.min(total, page + 1))} className="rounded-md border border-border px-2.5 py-1">Berikutnya</button>
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "progress",
    title: "Progress",
    description: "Indikator capaian realisasi anggaran (APBN/APBD), indeks SPBE, dan progres unggah dokumen.",
    aiRules: ["Provide aria-valuenow, aria-valuemin, and aria-valuemax on progress bars."],
    props: [{ name: "value", type: "number", description: "Percentage 0..100." }],
    code: `export function Progress({ value }: { value: number }) {
  return (
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full bg-primary transition-all" style={{ width: \`\${Math.min(100, Math.max(0, value))}%\` }} />
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "radio-group",
    title: "Radio Group",
    description: "Pilihan tunggal terstruktur untuk kategori pemohon (Perorangan / Badan Usaha / Instansi Pemerintah).",
    aiRules: ["Use fieldset + legend when grouping radio choices in forms."],
    props: [{ name: "options", type: "string[]", description: "Selectable choices." }],
    code: `export function RadioGroup({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label key={opt} className="flex cursor-pointer items-center gap-2 text-xs">
          <input type="radio" checked={value === opt} onChange={() => onChange(opt)} className="accent-primary" />
          <span>{opt}</span>
        </label>
      ))}
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "select",
    title: "Select",
    description: "Pemilih dropdown native aksesibel untuk klasifikasi arsip, jenis layanan, dan filter instansi.",
    aiRules: ["Use native select for high-reliability mobile UX unless async search is required."],
    props: [{ name: "options", type: "string[]", description: "List of options." }],
    code: `export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm" {...props} />;
}`,
  }),
  makeCoreItem({
    name: "separator",
    title: "Separator",
    description: "Garis pemisah horizontal atau vertikal 1px yang menjaga ritme ruang baca.",
    aiRules: ["Use role='separator' for visual section dividers."],
    props: [{ name: "orientation", type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: "Divider direction." }],
    code: `export function Separator() {
  return <hr className="my-4 border-border" />;
}`,
  }),
  makeCoreItem({
    name: "skeleton",
    title: "Skeleton",
    description: "Placeholder pemuatan data untuk kartu statistik, profil warga, dan tabel transaksi.",
    aiRules: ["Match skeleton dimensions closely to the final loaded layout to prevent CLS."],
    props: [{ name: "className", type: "string", description: "Width and height utility classes." }],
    code: `export function Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div className={\`animate-pulse rounded-md bg-muted \${className}\`} />;
}`,
  }),
  makeCoreItem({
    name: "slider",
    title: "Slider",
    description: "Penggeser rentang nilai untuk simulasi anggaran, radius antarmuka, dan filter tarif.",
    aiRules: ["Show the exact numeric value alongside every slider."],
    props: [{ name: "value", type: "number", description: "Current slider value." }],
    code: `export function Slider({ value, onChange, min = 0, max = 100 }: { value: number; onChange: (n: number) => void; min?: number; max?: number }) {
  return <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-primary" />;
}`,
  }),
  makeCoreItem({
    name: "switch",
    title: "Switch",
    description: "Saklar toggle biner untuk preferensi notifikasi WhatsApp, mode gelap, dan privasi NIK.",
    aiRules: ["Use role='switch' and aria-checked for screen reader clarity."],
    props: [{ name: "checked", type: "boolean", description: "Switch state." }],
    code: `export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex items-center gap-2.5 text-xs font-medium">
      <span className={\`inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors \${checked ? "bg-primary" : "bg-muted"}\`}>
        <span className={\`h-4 w-4 rounded-full bg-background shadow-xs transition-transform \${checked ? "translate-x-4" : ""}\`} />
      </span>
      <span>{label}</span>
    </button>
  );
}`,
  }),
  makeCoreItem({
    name: "tabs",
    title: "Tabs",
    description: "Navigasi tab segmented bergaya shadcn/ui untuk perpindahan Preview/Code dan modul layanan.",
    aiRules: ["Keep tab labels concise (1–2 words) so tabs do not wrap awkwardly on 390px phones."],
    props: [{ name: "tabs", type: "string[]", description: "Tab labels." }],
    code: `import * as React from "react";
export function Tabs({ tabs }: { tabs: string[] }) {
  const [active, setActive] = React.useState(tabs[0] ?? "");
  return (
    <div className="inline-flex gap-1 rounded-lg bg-muted p-1">
      {tabs.map((t) => <button key={t} type="button" onClick={() => setActive(t)} className={\`rounded-md px-3 py-1 text-xs font-medium \${active === t ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground"}\`}>{t}</button>)}
    </div>
  );
}`,
  }),
  makeCoreItem({
    name: "textarea",
    title: "Textarea",
    description: "Kolom teks multi-baris untuk uraian pengaduan LAPOR!, kronologi permohonan, dan catatan disposisi.",
    aiRules: ["Include a live character counter on citizen complaint forms."],
    props: [{ name: "rows", type: "number", defaultValue: "4", description: "Visible text rows." }],
    code: `export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} className="w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" {...props} />;
}`,
  }),
  makeCoreItem({
    name: "toast",
    title: "Toast Notification",
    description: "Umpan balik ringkas non-blokir bergaya Sonner untuk konfirmasi salin kode, simpan draf, dan kirim berkas.",
    aiRules: ["Keep toast messages under 80 characters and auto-dismiss non-critical confirmations."],
    props: [{ name: "message", type: "string", description: "Toast body copy." }],
    code: `export function Toast({ message }: { message: string }) {
  return <div role="status" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-medium shadow-lg">{message}</div>;
}`,
  }),
];

export const COMPONENTS_BY_NAME: Record<string, RegistryComponentItem> =
  Object.fromEntries(REGISTRY_COMPONENTS.map((c) => [c.name, c]));
