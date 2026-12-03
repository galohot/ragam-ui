import * as React from "react";
import {
  CheckCircle2,
  Clock,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  QrCode,
  Sparkles,
} from "lucide-react";
import {
  WILAYAH_SAMPLE,
  formatPhoneId,
  formatRupiah,
  parseNik,
  parseNpwp,
  parseRupiah,
  terbilang,
} from "@ragam-ui/registry";
import type { CompiledTheme } from "@ragam-ui/theme-engine";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";
import { GeometricEmblem } from "./emblem";
import { cn } from "@/lib/cn";

export function NikInputPlayground({
  initialValue = "3171062104950001",
  compact = false,
}: {
  initialValue?: string;
  compact?: boolean;
}) {
  const [raw, setRaw] = React.useState(initialValue);
  const parsed = React.useMemo(() => parseNik(raw), [raw]);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="ragam-nik-input" className="text-xs font-medium text-foreground">
          Nomor Induk Kependudukan (NIK)
        </label>
        <div className="flex items-center gap-1.5">
          {!compact && (
            <button
              type="button"
              onClick={() =>
                setRaw((prev) =>
                  prev === "3171062104950001" ? "3471035708980002" : "3171062104950001"
                )
              }
              className="cursor-pointer rounded border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Ganti Contoh (L/P)
            </button>
          )}
          <span className="font-mono text-[11px] text-muted-foreground">
            {parsed.raw.length}/16
          </span>
        </div>
      </div>

      <Input
        id="ragam-nik-input"
        inputMode="numeric"
        value={parsed.formatted}
        onChange={(e) => setRaw(parseNik(e.target.value).raw)}
        placeholder="3171 0621 0495 0001"
        aria-invalid={parsed.raw.length > 0 && !parsed.valid}
        className="font-mono tracking-wider"
      />

      {parsed.error && (
        <p className="text-xs text-destructive" role="alert">
          {parsed.error}
        </p>
      )}

      {parsed.valid && (
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary">
            <CheckCircle2 className="h-3 w-3" />
            {parsed.provinceName} ({parsed.provinceCode})
          </Badge>
          <Badge variant="outline">Lahir: {parsed.birthDate}</Badge>
          <Badge variant="muted">{parsed.gender}</Badge>
        </div>
      )}
    </div>
  );
}

export function NpwpInputPlayground({ initialValue = "092542943407000" }: { initialValue?: string }) {
  const [raw, setRaw] = React.useState(initialValue);
  const parsed = React.useMemo(() => parseNpwp(raw), [raw]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="ragam-npwp-input" className="text-xs font-medium text-foreground">
          NPWP Wajib Pajak
        </label>
        <Badge variant={parsed.valid ? "secondary" : "muted"}>
          {parsed.kind === "16-digit-nik"
            ? "Format NIK 16 Digit"
            : parsed.kind === "15-digit"
              ? "Format 15 Digit"
              : `${parsed.raw.length} digit`}
        </Badge>
      </div>
      <Input
        id="ragam-npwp-input"
        inputMode="numeric"
        value={parsed.formatted}
        onChange={(e) => setRaw(parseNpwp(e.target.value).raw)}
        placeholder="09.254.294.3-407.000 atau 16 digit"
        className="font-mono"
      />
    </div>
  );
}

export function RupiahInputPlayground({
  value: controlledValue,
  onChange: controlledOnChange,
}: {
  value?: number;
  onChange?: (val: number) => void;
}) {
  const [internal, setInternal] = React.useState(1_750_000);
  const amount = controlledValue ?? internal;
  const setAmount = controlledOnChange ?? setInternal;

  const presets = [150_000, 1_750_000, 12_500_000];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="ragam-rupiah-input" className="text-xs font-medium text-foreground">
          Nominal Pembayaran (IDR)
        </label>
        <div className="flex gap-1">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setAmount(p)}
              className={cn(
                "cursor-pointer rounded border px-1.5 py-0.5 font-mono text-[10px] transition-colors",
                amount === p
                  ? "border-primary bg-secondary text-secondary-foreground"
                  : "border-border text-muted-foreground hover:bg-muted"
              )}
            >
              {p >= 1_000_000 ? `${p / 1_000_000}jt` : `${p / 1_000}rb`}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3 font-mono text-xs font-semibold text-muted-foreground">
          Rp
        </span>
        <Input
          id="ragam-rupiah-input"
          inputMode="numeric"
          value={formatRupiah(amount, false)}
          onChange={(e) => setAmount(parseRupiah(e.target.value))}
          className="pl-9 text-right font-mono font-medium"
        />
      </div>

      <p className="rounded-md border border-border/70 bg-muted/40 px-2.5 py-1.5 text-[11px] leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">Terbilang: </span>
        <span className="capitalize">{terbilang(amount)}</span>
      </p>
    </div>
  );
}

export function WilayahSelectPlayground() {
  const [provCode, setProvCode] = React.useState("31");
  const prov = WILAYAH_SAMPLE.find((p) => p.code === provCode) ?? WILAYAH_SAMPLE[0]!;
  const [regCode, setRegCode] = React.useState(prov.regencies[0]?.code ?? "");
  const reg = prov.regencies.find((r) => r.code === regCode) ?? prov.regencies[0]!;
  const [distCode, setDistCode] = React.useState(reg.districts[0]?.code ?? "");

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">Wilayah Administratif (Kemendagri)</span>
        <span className="font-mono text-[11px] text-muted-foreground">{distCode}</span>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <Select
          aria-label="Provinsi"
          value={prov.code}
          onChange={(e) => {
            const next = WILAYAH_SAMPLE.find((p) => p.code === e.target.value) ?? WILAYAH_SAMPLE[0]!;
            setProvCode(next.code);
            setRegCode(next.regencies[0]?.code ?? "");
            setDistCode(next.regencies[0]?.districts[0]?.code ?? "");
          }}
        >
          {WILAYAH_SAMPLE.map((p) => (
            <option key={p.code} value={p.code}>
              {p.code} · {p.name}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Kabupaten atau Kota"
          value={reg.code}
          onChange={(e) => {
            const next = prov.regencies.find((r) => r.code === e.target.value) ?? prov.regencies[0]!;
            setRegCode(next.code);
            setDistCode(next.districts[0]?.code ?? "");
          }}
        >
          {prov.regencies.map((r) => (
            <option key={r.code} value={r.code}>
              {r.name}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Kecamatan"
          value={distCode}
          onChange={(e) => setDistCode(e.target.value)}
        >
          {reg.districts.map((d) => (
            <option key={d.code} value={d.code}>
              Kec. {d.name}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}

export function PhoneIdPlayground({ initialValue = "081234567890" }: { initialValue?: string }) {
  const [raw, setRaw] = React.useState(initialValue);
  const parsed = React.useMemo(() => formatPhoneId(raw), [raw]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="ragam-phone-id" className="text-xs font-medium text-foreground">
          Nomor WhatsApp / Seluler (+62)
        </label>
        {parsed.operator && <Badge variant="secondary">{parsed.operator}</Badge>}
      </div>
      <Input
        id="ragam-phone-id"
        type="tel"
        value={parsed.display}
        onChange={(e) => setRaw(e.target.value)}
        placeholder="+62 812-3456-7890"
        className="font-mono"
      />
    </div>
  );
}

const QR_MATRIX = [
  1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
  1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1,
  1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,
  1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,
  1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1,
  1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1,
  1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
  0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,
  1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0,
  0,1,1,0,1,0,0,1,1,0,0,1,0,1,0,1,1,
  1,1,0,1,1,1,1,0,1,1,1,0,1,1,1,0,1,
  0,0,0,0,0,0,0,0,1,0,1,0,0,1,0,1,0,
  1,1,1,1,1,1,1,0,0,1,0,1,1,0,1,0,1,
  1,0,0,0,0,0,1,0,1,0,1,0,1,1,0,1,1,
  1,0,1,1,1,0,1,0,1,1,0,1,0,0,1,0,1,
  1,0,1,1,1,0,1,0,0,1,1,0,1,1,0,1,0,
  1,1,1,1,1,1,1,0,1,0,1,1,0,1,1,0,1,
];

export function QrisCardPlayground({
  merchantName,
  nmid = "ID1026000491827",
  amount = 1_750_000,
}: {
  merchantName: string;
  nmid?: string;
  amount?: number;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(`QRIS:${nmid}:${amount}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Card className="overflow-hidden">
      <div className="h-1 w-full bg-primary" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
              <QrCode className="h-3.5 w-3.5" />
              QRIS Nasional
            </div>
            <p className="truncate text-sm font-semibold text-foreground">{merchantName}</p>
          </div>
          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{nmid}</span>
        </div>

        <div className="my-4 flex flex-col items-center gap-4 sm:flex-row">
          <div className="shrink-0 rounded-lg border border-zinc-200 bg-white p-2.5 shadow-2xs">
            <div className="grid h-24 w-24 grid-cols-17 gap-px">
              {QR_MATRIX.map((cell, idx) => (
                <span key={idx} className={cell ? "bg-zinc-950" : "bg-white"} />
              ))}
            </div>
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <p className="text-[11px] text-muted-foreground">Total Tagihan</p>
              <p className="font-mono text-lg font-bold tracking-tight text-foreground">
                {formatRupiah(amount)}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Clock className="h-3 w-3 text-primary" />
              Berlaku 14:59 WIB
            </div>
            <Button size="sm" variant="outline" className="w-full" onClick={handleCopy}>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Kode Bayar Disalin" : "Salin Kode Bayar"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function KopSuratPlayground({
  theme,
  emblemSrc,
  unit = "SEKRETARIAT JENDERAL · LAYANAN DIGITAL TERPADU",
}: {
  theme: CompiledTheme;
  emblemSrc?: string | null;
  unit?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 text-card-foreground">
      <div className="flex flex-col items-center gap-3 border-b-[3px] border-double border-foreground/80 pb-4 text-center sm:flex-row sm:text-left">
        <GeometricEmblem
          motif={theme.seed.motif}
          primary={theme.hex.light.primary}
          accent={theme.hex.light["ragam-accent-strip"]}
          acronym={theme.seed.acronym}
          emblemSrc={emblemSrc}
          size={48}
        />
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {theme.seed.name}
          </p>
          <h4 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
            {unit}
          </h4>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Laman Resmi: {theme.seed.portalUrl?.replace(/^https?:\/\//, "") ?? "indonesia.go.id"} ·
            Standar Tata Naskah Dinas Elektronik (SRIKANDI)
          </p>
        </div>
        <Badge variant="outline" className="shrink-0 font-mono text-[10px]">
          {theme.seed.acronym}
        </Badge>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span className="font-mono">Nomor: 042/RGM/XII/2026</span>
        <span className="inline-flex items-center gap-1 text-primary">
          <ShieldCheck className="h-3.5 w-3.5" />
          Tersertifikasi TTE BSrE
        </span>
      </div>
    </div>
  );
}

export function StatusPermohonanPlayground() {
  const [step, setStep] = React.useState(2);
  const steps = [
    { title: "Diterima", time: "09:12 WIB" },
    { title: "Verifikasi", time: "09:28 WIB" },
    { title: "TTE BSrE", time: "Proses" },
    { title: "Selesai", time: "Estimasi 15m" },
  ];

  return (
    <Card className="p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-foreground">Status Permohonan Layanan</p>
          <p className="font-mono text-[11px] text-muted-foreground">REG-2026-008412</p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setStep((s) => (s + 1) % steps.length)}
        >
          Simulasi Tahap
        </Button>
      </div>
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((item, idx) => (
          <li key={item.title} className="space-y-1.5">
            <div
              className={cn(
                "h-1.5 rounded-full transition-colors",
                idx <= step ? "bg-primary" : "bg-muted"
              )}
            />
            <p
              className={cn(
                "text-[11px] leading-tight",
                idx <= step ? "font-semibold text-foreground" : "text-muted-foreground"
              )}
            >
              {item.title}
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">{item.time}</p>
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function LayananCardPlayground({
  title,
  description,
  sla,
  fee,
  badge = "Online 24/7",
}: {
  title: string;
  description: string;
  sla: string;
  fee: string;
  badge?: string;
}) {
  return (
    <Card className="flex flex-col justify-between p-4 transition-colors hover:border-primary/50">
      <div>
        <div className="flex items-start justify-between gap-2">
          <Badge variant="secondary">{badge}</Badge>
          <span className="font-mono text-[11px] font-semibold text-primary">{fee}</span>
        </div>
        <h4 className="mt-2.5 font-display text-sm font-semibold text-foreground">{title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[11px]">
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Clock className="h-3 w-3" />
          SLA: {sla}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-primary">
          Ajukan <ExternalLink className="h-3 w-3" />
        </span>
      </div>
    </Card>
  );
}

export function SpbeToolbarPlayground() {
  const [scale, setScale] = React.useState(100);
  const [underlineLinks, setUnderlineLinks] = React.useState(false);

  return (
    <div className="space-y-2.5 rounded-xl border border-border bg-muted/35 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Bilah Aksesibilitas SPBE
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button size="sm" variant="outline" onClick={() => setScale((s) => Math.max(90, s - 10))}>
            A-
          </Button>
          <Button size="sm" variant="outline" onClick={() => setScale(100)}>
            {scale}%
          </Button>
          <Button size="sm" variant="outline" onClick={() => setScale((s) => Math.min(130, s + 10))}>
            A+
          </Button>
          <Button
            size="sm"
            variant={underlineLinks ? "default" : "outline"}
            onClick={() => setUnderlineLinks((v) => !v)}
          >
            Garis Tautan
          </Button>
        </div>
      </div>
      <p
        style={{ fontSize: `${scale}%` }}
        className="text-xs leading-relaxed text-muted-foreground transition-all"
      >
        Layanan informasi publik wajib mudah dibaca seluruh warga negara.{" "}
        <span className={cn("font-medium text-primary", underlineLinks && "underline underline-offset-4")}>
          Lihat standar aksesibilitas WCAG 2.1 AA
        </span>
        .
      </p>
    </div>
  );
}
