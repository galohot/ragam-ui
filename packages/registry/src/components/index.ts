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
  {
    name: "nik-input",
    title: "NIK Input",
    category: "indonesia",
    description:
      "Input Nomor Induk Kependudukan (16 digit) dengan pemformatan 4-4-4-4 otomatis, validasi kode provinsi Kemendagri (38 provinsi), serta ekstraksi tanggal lahir dan jenis kelamin (+40 hari untuk Perempuan).",
    dependencies: ["lucide-react"],
    registryDependencies: ["input", "badge"],
    aiRules: [
      "Always use nik-input instead of a plain text input whenever collecting Indonesian KTP / NIK.",
      "Never store or display raw NIK in unmasked telemetry logs; keep masking optional for public displays.",
      "Respect the Dukcapil +40 day rule on digits 7-8 for female citizens.",
    ],
    props: [
      { name: "value", type: "string", description: "Controlled NIK value (digits or formatted)." },
      { name: "onChange", type: "(raw: string, parsed: ParsedNik) => void", description: "Fires with 16-digit raw string and parsed metadata." },
      { name: "showMetadata", type: "boolean", defaultValue: "true", description: "Displays live province, DOB, and gender badges when valid." },
    ],
    files: [
      {
        path: "components/ragam/nik-input.tsx",
        content: `import * as React from "react";
import { parseNik, type ParsedNik } from "@ragam-ui/registry";

export interface NikInputProps {
  value: string;
  onChange: (raw: string, parsed: ParsedNik) => void;
  showMetadata?: boolean;
  id?: string;
}

export function NikInput({ value, onChange, showMetadata = true, id = "nik" }: NikInputProps) {
  const parsed = React.useMemo(() => parseNik(value), [value]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          Nomor Induk Kependudukan (NIK)
        </label>
        <span className="font-mono text-xs text-muted-foreground">
          {parsed.raw.length}/16 digit
        </span>
      </div>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        value={parsed.formatted}
        onChange={(e) => {
          const next = parseNik(e.target.value);
          onChange(next.raw, next);
        }}
        placeholder="3171 0621 0495 0001"
        aria-invalid={parsed.raw.length > 0 && !parsed.valid}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm tracking-wider text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      {parsed.error && (
        <p className="text-xs text-destructive" role="alert">
          {parsed.error}
        </p>
      )}
      {showMetadata && parsed.valid && (
        <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
          <span className="rounded-md bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
            {parsed.provinceName} ({parsed.provinceCode})
          </span>
          <span className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground">
            Lahir: {parsed.birthDate}
          </span>
          <span className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground">
            {parsed.gender}
          </span>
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
    title: "NPWP Input",
    category: "indonesia",
    description:
      "Input NPWP yang mendukung format lama 15 digit (XX.XXX.XXX.X-XXX.XXX) dan format baru 16 digit terintegrasi NIK sesuai PMK 112/2022.",
    dependencies: [],
    registryDependencies: ["input"],
    aiRules: [
      "Accept both 15-digit legacy NPWP and 16-digit NIK-integrated NPWP.",
      "Display the detected format mode clearly to the taxpayer.",
    ],
    props: [
      { name: "value", type: "string", description: "Controlled NPWP digits." },
      { name: "onChange", type: "(raw: string) => void", description: "Callback with numeric digits." },
    ],
    files: [
      {
        path: "components/ragam/npwp-input.tsx",
        content: `import * as React from "react";
import { parseNpwp } from "@ragam-ui/registry";

export function NpwpInput({ value, onChange }: { value: string; onChange: (raw: string) => void }) {
  const parsed = React.useMemo(() => parseNpwp(value), [value]);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <label className="text-sm font-medium text-foreground">NPWP (15 / 16 Digit)</label>
        <span className="font-mono text-muted-foreground">
          {parsed.kind === "16-digit-nik" ? "Format NIK 16 Digit" : parsed.kind === "15-digit" ? "Format 15 Digit" : "Belum lengkap"}
        </span>
      </div>
      <input
        inputMode="numeric"
        value={parsed.formatted}
        onChange={(e) => onChange(parseNpwp(e.target.value).raw)}
        placeholder="09.254.294.3-407.000 atau 16 digit NIK"
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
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
      "Input mata uang Rupiah dengan pemisah ribuan titik (id-ID), preset nominal cepat, dan konversi Terbilang Bahasa Indonesia secara real-time.",
    dependencies: [],
    registryDependencies: ["input"],
    aiRules: [
      "Always format Indonesian Rupiah with dot thousands separators (Rp 1.500.000), never commas.",
      "Show terbilang text on financial disbursement, APBD/APBN, tax, and invoice forms to prevent zero-count mistakes.",
    ],
    props: [
      { name: "value", type: "number", description: "Numeric Rupiah integer." },
      { name: "onChange", type: "(amount: number) => void", description: "Updated numeric integer." },
      { name: "showTerbilang", type: "boolean", defaultValue: "true", description: "Renders Bahasa Indonesia terbilang text." },
    ],
    files: [
      {
        path: "components/ragam/rupiah-input.tsx",
        content: `import { formatRupiah, parseRupiah, terbilang } from "@ragam-ui/registry";

export function RupiahInput({
  value,
  onChange,
  showTerbilang = true,
}: {
  value: number;
  onChange: (amount: number) => void;
  showTerbilang?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">Nominal (IDR)</label>
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3 font-mono text-sm font-medium text-muted-foreground">
          Rp
        </span>
        <input
          inputMode="numeric"
          value={formatRupiah(value, false)}
          onChange={(e) => onChange(parseRupiah(e.target.value))}
          className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-right font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      {showTerbilang && (
        <p className="rounded-md bg-muted/60 px-3 py-2 text-xs italic text-muted-foreground">
          Terbilang: <span className="capitalize text-foreground">{terbilang(value)}</span>
        </p>
      )}
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "wilayah-select",
    title: "Wilayah Administratif Select",
    category: "indonesia",
    description:
      "Pemilih berjenjang Provinsi -> Kabupaten/Kota -> Kecamatan berbasis kode resmi Kemendagri.",
    dependencies: [],
    registryDependencies: ["select"],
    aiRules: [
      "Reset regency and district whenever province changes.",
      "Emit official Kemendagri hierarchical codes (e.g. 31.71.01) alongside display names.",
    ],
    props: [
      { name: "onChange", type: "(selection: WilayahSelection) => void", description: "Fires when Provinsi/Kab/Kecamatan changes." },
    ],
    files: [
      {
        path: "components/ragam/wilayah-select.tsx",
        content: `import * as React from "react";
import { WILAYAH_SAMPLE } from "@ragam-ui/registry";

export function WilayahSelect() {
  const [provCode, setProvCode] = React.useState("31");
  const prov = WILAYAH_SAMPLE.find((p) => p.code === provCode) ?? WILAYAH_SAMPLE[0]!;
  const [regCode, setRegCode] = React.useState(prov.regencies[0]?.code ?? "");
  const reg = prov.regencies.find((r) => r.code === regCode) ?? prov.regencies[0]!;
  const [distCode, setDistCode] = React.useState(reg.districts[0]?.code ?? "");

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <select
        aria-label="Provinsi"
        value={prov.code}
        onChange={(e) => {
          const next = WILAYAH_SAMPLE.find((p) => p.code === e.target.value)!;
          setProvCode(next.code);
          setRegCode(next.regencies[0]?.code ?? "");
          setDistCode(next.regencies[0]?.districts[0]?.code ?? "");
        }}
        className="h-10 rounded-md border border-input bg-background px-3 text-sm"
      >
        {WILAYAH_SAMPLE.map((p) => (
          <option key={p.code} value={p.code}>{p.code} — {p.name}</option>
        ))}
      </select>
      <select
        aria-label="Kabupaten/Kota"
        value={reg.code}
        onChange={(e) => {
          const next = prov.regencies.find((r) => r.code === e.target.value)!;
          setRegCode(next.code);
          setDistCode(next.districts[0]?.code ?? "");
        }}
        className="h-10 rounded-md border border-input bg-background px-3 text-sm"
      >
        {prov.regencies.map((r) => (
          <option key={r.code} value={r.code}>{r.name}</option>
        ))}
      </select>
      <select
        aria-label="Kecamatan"
        value={distCode}
        onChange={(e) => setDistCode(e.target.value)}
        className="h-10 rounded-md border border-input bg-background px-3 text-sm"
      >
        {reg.districts.map((d) => (
          <option key={d.code} value={d.code}>{d.name}</option>
        ))}
      </select>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "phone-id-input",
    title: "Nomor HP +62 Input",
    category: "indonesia",
    description:
      "Normalisasi nomor seluler Indonesia otomatis (08 / 628 / +628 -> +62 8XX-XXXX-XXXX) dengan deteksi operator seluler lokal.",
    dependencies: [],
    registryDependencies: ["input"],
    aiRules: [
      "Automatically normalize leading 0 to +62 so Indonesian users can paste 0812... without validation errors.",
      "Store E.164 format (+628...) for WhatsApp/SMS OTP integration.",
    ],
    props: [
      { name: "value", type: "string", description: "Controlled phone input." },
      { name: "onChange", type: "(e164: string) => void", description: "Normalized +62 E.164 number." },
    ],
    files: [
      {
        path: "components/ragam/phone-id-input.tsx",
        content: `import { formatPhoneId } from "@ragam-ui/registry";

export function PhoneIdInput({ value, onChange }: { value: string; onChange: (e164: string) => void }) {
  const parsed = formatPhoneId(value);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">Nomor WhatsApp / Seluler</label>
        {parsed.operator && (
          <span className="rounded bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
            {parsed.operator}
          </span>
        )}
      </div>
      <input
        type="tel"
        value={parsed.display}
        onChange={(e) => onChange(formatPhoneId(e.target.value).e164)}
        placeholder="+62 812-3456-7890"
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm"
      />
    </div>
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
      "Kartu pembayaran standar QRIS lengkap dengan NMID merchant, nominal Rupiah, hitungan mundur kadaluarsa, dan tombol unduh/salin kode bayar.",
    dependencies: ["lucide-react"],
    registryDependencies: ["card", "button", "badge"],
    aiRules: [
      "Display Merchant Name, NMID, exact Rupiah total, and expiry countdown on every QRIS checkout surface.",
      "Provide high-contrast quiet zone around the QR matrix even in dark mode (keep QR canvas pure white).",
    ],
    props: [
      { name: "merchantName", type: "string", description: "Registered QRIS merchant or PNBP institution name." },
      { name: "nmid", type: "string", description: "National Merchant ID (ID1020...)." },
      { name: "amount", type: "number", description: "Payment total in IDR." },
    ],
    files: [
      {
        path: "components/ragam/qris-card.tsx",
        content: `import { formatRupiah } from "@ragam-ui/registry";

export function QrisCard({ merchantName, nmid, amount }: { merchantName: string; nmid: string; amount: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">QRIS Standar Nasional</p>
          <p className="text-sm font-semibold">{merchantName}</p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">{nmid}</span>
      </div>
      <div className="my-4 flex flex-col items-center">
        <div className="rounded-lg border border-border bg-white p-3">
          <div className="grid h-36 w-36 grid-cols-7 gap-1">
            {Array.from({ length: 49 }).map((_, idx) => (
              <span key={idx} className={idx % 2 === 0 || idx < 7 || idx > 41 ? "bg-zinc-950" : "bg-transparent"} />
            ))}
          </div>
        </div>
        <p className="mt-3 font-mono text-xl font-semibold">{formatRupiah(amount)}</p>
      </div>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "kop-surat",
    title: "Kop Surat Resmi",
    category: "public-sector",
    description:
      "Header surat dinas / dokumen resmi K/L/P/D siap cetak (print-ready) dengan garis ganda standar Tata Naskah Dinas dan slot emblem resmi (`emblemSrc`).",
    dependencies: [],
    registryDependencies: [],
    aiRules: [
      "Always expose an optional emblemSrc prop so authorized institutions supply their official SVG logo.",
      "Follow ANRI Tata Naskah Dinas hierarchy: Institution uppercase, Unit/Directorate, address/portal line, and double bottom rule.",
    ],
    props: [
      { name: "institution", type: "string", description: "Top-level K/L/P/D name." },
      { name: "unit", type: "string", description: "Directorate, Dinas, or Sekretariat Jenderal." },
      { name: "address", type: "string", description: "Official street address, phone, and .go.id portal." },
      { name: "emblemSrc", type: "string", description: "Optional authorized institution SVG/PNG logo URL." },
    ],
    files: [
      {
        path: "components/ragam/kop-surat.tsx",
        content: `export function KopSurat({
  institution,
  unit,
  address,
  emblemSrc,
}: {
  institution: string;
  unit: string;
  address: string;
  emblemSrc?: string;
}) {
  return (
    <header className="border-b-[3px] border-double border-foreground pb-4 text-center">
      <div className="flex items-center justify-center gap-4">
        {emblemSrc ? (
          <img src={emblemSrc} alt={institution} className="h-14 w-14 object-contain" />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-border bg-secondary text-xs font-bold text-secondary-foreground">
            EMBLEM
          </div>
        )}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {institution}
          </p>
          <h2 className="text-base font-bold uppercase tracking-wide text-foreground">
            {unit}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">{address}</p>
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
      "Kartu katalog layanan publik SPBE dengan estimasi SLA waktu penyelesaian, tarif PNBP/Gratis, kanal digital, dan aksi langsung.",
    dependencies: ["lucide-react"],
    registryDependencies: ["card", "badge", "button"],
    aiRules: [
      "Always state SLA duration (e.g. '15 Menit' or '3 Hari Kerja') and fee transparency ('Gratis' or exact PNBP tariff) on every public service card.",
    ],
    props: [
      { name: "title", type: "string", description: "Service name." },
      { name: "sla", type: "string", description: "Service level duration." },
      { name: "fee", type: "string", description: "Gratis or PNBP amount." },
      { name: "online", type: "boolean", defaultValue: "true", description: "Indicates full online submission." },
    ],
    files: [
      {
        path: "components/ragam/layanan-card.tsx",
        content: `export function LayananCard({
  title,
  description,
  sla,
  fee,
}: {
  title: string;
  description: string;
  sla: string;
  fee: string;
}) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-card-foreground">{title}</h3>
        <span className="shrink-0 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
          {fee}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span>SLA: {sla}</span>
        <span className="font-medium text-primary">Ajukan Layanan -&gt;</span>
      </div>
    </article>
  );
}`,
      },
    ],
  },
  {
    name: "status-permohonan",
    title: "Status Permohonan Stepper",
    category: "public-sector",
    description:
      "Pelacak tahapan permohonan warga (Verifikasi Berkas -> Validasi Pejabat -> Tanda Tangan Elektronik BSrE -> Selesai).",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge"],
    aiRules: [
      "Include registration ticket number, timestamps in WIB/WITA/WIT, and clear next-step guidance.",
    ],
    props: [
      { name: "ticket", type: "string", description: "Registration ticket code." },
      { name: "currentStep", type: "number", description: "Zero-based active stage index." },
    ],
    files: [
      {
        path: "components/ragam/status-permohonan.tsx",
        content: `const DEFAULT_STEPS = ["Diterima", "Verifikasi Berkas", "TTE BSrE", "Selesai"];

export function StatusPermohonan({ ticket, currentStep = 2 }: { ticket: string; currentStep?: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold">Pelacakan Permohonan</span>
        <span className="font-mono text-xs text-muted-foreground">{ticket}</span>
      </div>
      <ol className="grid grid-cols-4 gap-2">
        {DEFAULT_STEPS.map((label, idx) => (
          <li key={label} className="space-y-1.5">
            <div className={\`h-1.5 rounded-full \${idx <= currentStep ? "bg-primary" : "bg-muted"}\`} />
            <p className={\`text-xs \${idx <= currentStep ? "font-medium text-foreground" : "text-muted-foreground"}\`}>
              {label}
            </p>
          </li>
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
      "Bilah aksesibilitas standar portal publik Indonesia: ukuran teks (A- / A / A+), mode kontras tinggi, pengurangan gerak, dan garis bawah tautan.",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    aiRules: [
      "Include SPBE accessibility controls on citizen-facing portals so elderly and low-vision users can adjust text scale and contrast without leaving the page.",
    ],
    props: [
      { name: "onChangeScale", type: "(scale: number) => void", description: "Adjusts root font scale (0.95..1.2)." },
    ],
    files: [
      {
        path: "components/ragam/spbe-toolbar.tsx",
        content: `export function SpbeToolbar({
  scale,
  onScaleChange,
}: {
  scale: number;
  onScaleChange: (next: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
      <span className="font-medium text-muted-foreground">Aksesibilitas SPBE:</span>
      <button onClick={() => onScaleChange(Math.max(0.9, scale - 0.1))} className="rounded border border-border bg-background px-2 py-1 font-mono">A-</button>
      <button onClick={() => onScaleChange(1)} className="rounded border border-border bg-background px-2 py-1 font-mono">A</button>
      <button onClick={() => onScaleChange(Math.min(1.25, scale + 0.1))} className="rounded border border-border bg-background px-2 py-1 font-mono">A+</button>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: "button",
    title: "Button",
    category: "core",
    description:
      "Tombol primitif bergaya shadcn/ui yang otomatis mengikuti token OKLCH tema K/L/P/D aktif dengan varian default, secondary, outline, ghost, dan destructive.",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    aiRules: [
      "Use variant='default' for the single primary call to action in a view; use outline or secondary for supporting actions.",
    ],
    props: [
      { name: "variant", type: "'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'", defaultValue: "'default'", description: "Visual style bound to CSS variables." },
      { name: "size", type: "'sm' | 'default' | 'lg' | 'icon'", defaultValue: "'default'", description: "Control height and padding." },
    ],
    files: [
      {
        path: "components/ui/button.tsx",
        content: `import * as React from "react";

const VARIANTS = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
};

const SIZES = {
  sm: "h-8 rounded-md px-3 text-xs",
  default: "h-9 rounded-md px-4 py-2 text-sm",
  lg: "h-10 rounded-md px-6 text-sm",
  icon: "h-9 w-9 rounded-md",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

export function Button({ variant = "default", size = "default", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={\`inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 \${VARIANTS[variant]} \${SIZES[size]} \${className}\`}
      {...props}
    />
  );
}`,
      },
    ],
  },
  {
    name: "institution-badge",
    title: "Institution Emblem & Identity Badge",
    category: "public-sector",
    description:
      "Lencana identitas K/L/P/D dengan motif geometris legal-safe atau slot emblem resmi (`emblemSrc`), kode provinsi/akronim, dan tautan portal `.go.id`.",
    dependencies: [],
    registryDependencies: [],
    aiRules: [
      "Render geometric motif fallback by default; switch to authorized SVG logo when emblemSrc is provided.",
    ],
    props: [
      { name: "themeId", type: "string", description: "ID tema K/L/P/D dari registry (mis. 'indonesia', 'kemenkeu', 'prov-jakarta')." },
      { name: "emblemSrc", type: "string", description: "Optional official emblem URL." },
    ],
    files: [
      {
        path: "components/ragam/institution-badge.tsx",
        content: `export function InstitutionBadge({ name, acronym }: { name: string; acronym: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-1.5">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground">
        {acronym.slice(0, 3)}
      </span>
      <div className="leading-tight">
        <p className="text-xs font-semibold text-foreground">{name}</p>
        <p className="font-mono text-[10px] text-muted-foreground">{acronym}</p>
      </div>
    </div>
  );
}`,
      },
    ],
  },
];

export const COMPONENTS_BY_NAME: Record<string, RegistryComponentItem> =
  Object.fromEntries(REGISTRY_COMPONENTS.map((c) => [c.name, c]));
