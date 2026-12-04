import * as React from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  QrCode,
  ShieldCheck,
  Sparkles,
  Ticket,
} from "lucide-react";
import {
  HARI_LIBUR_2026,
  WILAYAH_SAMPLE,
  buildNomorSurat,
  formatPhoneId,
  formatRupiah,
  parseNik,
  parseNip,
  parseNpwp,
  parseRupiah,
  terbilang,
} from "@ragam-ui/registry";
import type { CompiledTheme } from "@ragam-ui/theme-engine";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";
import { GeometricEmblem } from "./emblem";
import { cn } from "@/lib/cn";
import { useRagamTheme } from "@/lib/theme-context";

export function LogoPaletteBar({
  theme,
  height = "h-2",
  showLabels = false,
}: {
  theme: CompiledTheme;
  height?: string;
  showLabels?: boolean;
}) {
  const palette = theme.seed.logoPalette ?? [
    { hex: theme.seed.primary, pct: 65 },
    { hex: theme.seed.accent, pct: 35 },
  ];
  const total = palette.reduce((acc, p) => acc + Math.max(p.pct, 4), 0) || 100;

  return (
    <div className="space-y-1.5">
      <div className={cn("flex w-full overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/10", height)}>
        {palette.map((swatch, idx) => (
          <div
            key={`${swatch.hex}-${idx}`}
            style={{
              backgroundColor: swatch.hex,
              width: `${(Math.max(swatch.pct, 4) / total) * 100}%`,
            }}
            title={`${swatch.hex} (${swatch.pct}%)`}
          />
        ))}
      </div>
      {showLabels && (
        <div className="flex flex-wrap gap-1.5">
          {palette.map((s, idx) => (
            <span
              key={`${s.hex}-${idx}`}
              className="inline-flex items-center gap-1 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground"
            >
              <span
                className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15"
                style={{ backgroundColor: s.hex }}
              />
              {s.hex}
              <span className="text-muted-foreground">{s.pct}%</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function NikInputPlayground({
  initialValue = "3171062104950001",
  compact = false,
}: {
  initialValue?: string;
  compact?: boolean;
}) {
  const [raw, setRaw] = React.useState(initialValue);
  const [masked, setMasked] = React.useState(false);
  const parsed = React.useMemo(() => parseNik(raw), [raw]);

  const displayVal = masked && parsed.raw.length === 16
    ? `${parsed.raw.slice(0, 4)} •••• •••• ${parsed.raw.slice(12)}`
    : parsed.formatted;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="ragam-nik-input" className="text-xs font-medium text-foreground">
          Nomor Induk Kependudukan (NIK)
        </label>
        <div className="flex items-center gap-1.5">
          {!compact && (
            <>
              <button
                type="button"
                onClick={() =>
                  setRaw((prev) =>
                    prev === "3171062104950001" ? "3471035708980002" : "3171062104950001"
                  )
                }
                className="cursor-pointer rounded border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                L / P (+40)
              </button>
              <button
                type="button"
                onClick={() => setMasked((m) => !m)}
                aria-label="Toggle sensor NIK"
                className="cursor-pointer rounded border border-border p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {masked ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              </button>
            </>
          )}
          <span className="font-mono text-[11px] text-muted-foreground">
            {parsed.raw.length}/16
          </span>
        </div>
      </div>

      <Input
        id="ragam-nik-input"
        inputMode="numeric"
        value={displayVal}
        readOnly={masked}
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

export function NipInputPlayground({ initialValue = "199004212015031002" }: { initialValue?: string }) {
  const [raw, setRaw] = React.useState(initialValue);
  const parsed = React.useMemo(() => parseNip(raw), [raw]);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="ragam-nip-input" className="text-xs font-medium text-foreground">
          NIP ASN (18 Digit Standar BKN)
        </label>
        <span className="font-mono text-[11px] text-muted-foreground">{parsed.raw.length}/18</span>
      </div>
      <Input
        id="ragam-nip-input"
        inputMode="numeric"
        value={parsed.formatted}
        onChange={(e) => setRaw(parseNip(e.target.value).raw)}
        placeholder="19900421 201503 1 002"
        className="font-mono tracking-wide"
      />
      {parsed.error && <p className="text-xs text-destructive">{parsed.error}</p>}
      {parsed.valid && (
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">TMT CPNS: {parsed.tmtCpns}</Badge>
          <Badge variant="outline">Lahir: {parsed.birthDate}</Badge>
          <Badge variant="muted">{parsed.gender}</Badge>
          <Badge variant="muted">Est. BUP: {parsed.estimatedRetirementYear}</Badge>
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
        <span className="text-xs font-medium text-foreground">
          Wilayah Administratif (38 Provinsi · Kemendagri)
        </span>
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

const MONTH_NAMES_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function TanggalMerahCalendarPlayground({ initialMonth = 8 }: { initialMonth?: number }) {
  const [month, setMonth] = React.useState(initialMonth); // 1..12 in 2026
  const [selectedDay, setSelectedDay] = React.useState(17);

  const firstDayJs = new Date(2026, month - 1, 1).getDay(); // 0=Sun..6=Sat
  const startOffset = firstDayJs === 0 ? 6 : firstDayJs - 1; // Monday first
  const daysInMonth = new Date(2026, month, 0).getDate();

  const monthPrefix = `2026-${String(month).padStart(2, "0")}`;
  const holidayMap = React.useMemo(
    () =>
      Object.fromEntries(
        HARI_LIBUR_2026.filter((h) => h.date.startsWith(monthPrefix)).map((h) => [
          parseInt(h.date.slice(8, 10), 10),
          h,
        ])
      ),
    [monthPrefix]
  );

  const selectedHoliday = holidayMap[selectedDay];

  return (
    <Card className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary-ink" />
          <span className="font-display text-sm font-semibold text-foreground">
            {MONTH_NAMES_ID[month - 1]} 2026
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="outline"
            aria-label="Bulan sebelumnya"
            onClick={() => {
              setMonth((m) => (m === 1 ? 12 : m - 1));
              setSelectedDay(1);
            }}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label="Bulan berikutnya"
            onClick={() => {
              setMonth((m) => (m === 12 ? 1 : m + 1));
              setSelectedDay(1);
            }}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-muted-foreground">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d, i) => (
          <span key={d} className={i === 6 ? "text-destructive" : ""}>
            {d}
          </span>
        ))}
      </div>

      <div className="mt-1.5 grid grid-cols-7 gap-1">
        {Array.from({ length: startOffset }).map((_, i) => (
          <span key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = idx + 1;
          const isSunday = (startOffset + idx) % 7 === 6;
          const holiday = holidayMap[day];
          const isSelected = selectedDay === day;

          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              title={holiday?.name}
              className={cn(
                "relative flex h-8 cursor-pointer items-center justify-center rounded-md font-mono text-xs transition-colors",
                isSelected
                  ? "bg-primary font-bold text-primary-foreground"
                  : holiday || isSunday
                    ? "bg-destructive/10 font-semibold text-destructive hover:bg-destructive/20"
                    : "text-foreground hover:bg-muted"
              )}
            >
              {day}
              {holiday && !isSelected && (
                <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-destructive" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
        {selectedHoliday ? (
          <p className="font-medium text-destructive">
            {selectedDay} {MONTH_NAMES_ID[month - 1]}: {selectedHoliday.name}
          </p>
        ) : (
          <p className="text-muted-foreground">
            {selectedDay} {MONTH_NAMES_ID[month - 1]} 2026 · Hari Kerja Efektif (08.00–16.00 WIB)
          </p>
        )}
      </div>
    </Card>
  );
}

export function NomorSuratBuilderPlayground({ defaultUnit = "SETJEN" }: { defaultUnit?: string }) {
  const [sifat, setSifat] = React.useState<"B" | "R" | "SR" | "T">("B");
  const [urut, setUrut] = React.useState("042");
  const [unit, setUnit] = React.useState(defaultUnit);
  const [klas, setKlas] = React.useState("TI.02");
  const [month, setMonth] = React.useState(12);
  const [copied, setCopied] = React.useState(false);

  const nomor = buildNomorSurat({ sifat, urut, unit, klasifikasi: klas, month, year: 2026 });

  const copyNomor = () => {
    navigator.clipboard?.writeText(nomor);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Card className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-foreground">
          Generator Nomor Naskah Dinas (ANRI)
        </span>
        <Button size="sm" variant="outline" onClick={copyNomor}>
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Disalin" : "Salin"}
        </Button>
      </div>
      <div className="rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-center font-mono text-sm font-bold tracking-wide text-foreground">
        {nomor}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Select aria-label="Sifat" value={sifat} onChange={(e) => setSifat(e.target.value as "B" | "R" | "SR" | "T")}>
          <option value="B">B (Biasa)</option>
          <option value="T">T (Terbatas)</option>
          <option value="R">R (Khusus)</option>
          <option value="SR">SR (Sangat)</option>
        </Select>
        <Input aria-label="Nomor urut" value={urut} onChange={(e) => setUrut(e.target.value)} placeholder="042" className="font-mono" />
        <Input aria-label="Kode unit" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="SETJEN" className="font-mono uppercase" />
        <Input aria-label="Klasifikasi" value={klas} onChange={(e) => setKlas(e.target.value)} placeholder="TI.02" className="font-mono uppercase" />
      </div>
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Bulan ({MONTH_NAMES_ID[month - 1]})</span>
        <input
          type="range"
          min={1}
          max={12}
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          className="w-32 accent-primary"
        />
      </div>
    </Card>
  );
}

export function AntreanTicketPlayground({ instansi }: { instansi: string }) {
  const [seq, setSeq] = React.useState(42);
  const code = `A-${String(seq).padStart(3, "0")}`;

  return (
    <Card className="overflow-hidden border-dashed">
      <div className="h-1.5 w-full bg-primary" />
      <div className="p-4 text-center">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          <Ticket className="h-3.5 w-3.5 text-primary-ink" />
          Antrean Mal Pelayanan Publik
        </div>
        <p className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-foreground">
          {code}
        </p>
        <p className="mt-1 text-xs font-medium text-primary-ink">
          Loket 3 · {instansi}
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Estimasi panggilan: 6 menit (2 pemohon di depan)
        </p>
        <Button size="sm" variant="outline" className="mt-3 w-full" onClick={() => setSeq((s) => s + 1)}>
          Ambil Nomor Berikutnya
        </Button>
      </div>
    </Card>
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
      <div className="h-1.5 w-full bg-primary" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-primary-ink">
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
          <div className="w-full min-w-0 flex-1 space-y-2">
            <div>
              <p className="text-[11px] text-muted-foreground">Total Tagihan</p>
              <p className="font-mono text-lg font-bold tracking-tight text-foreground">
                {formatRupiah(amount)}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Clock className="h-3 w-3 text-primary-ink" />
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
      <LogoPaletteBar theme={theme} height="h-1.5" />
      <div className="mt-4 flex flex-col items-center gap-3 border-b-[3px] border-double border-foreground/80 pb-4 text-center sm:flex-row sm:text-left">
        <GeometricEmblem
          motif={theme.seed.motif}
          primary={theme.seed.primary}
          accent={theme.seed.accent}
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
            Tata Naskah Dinas Elektronik (SRIKANDI)
          </p>
        </div>
        <Badge variant="outline" className="shrink-0 font-mono text-[10px]">
          {theme.seed.acronym}
        </Badge>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span className="font-mono">Nomor: B-042/SETJEN/TI.02/XII/2026</span>
        <span className="inline-flex items-center gap-1 font-medium text-primary-ink">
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
    { title: "Selesai", time: "Est. 15m" },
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
    <Card className="flex flex-col justify-between p-4 transition-colors hover:border-primary/60">
      <div>
        <div className="flex items-start justify-between gap-2">
          <Badge variant="secondary">{badge}</Badge>
          <span className="font-mono text-[11px] font-semibold text-primary-ink">{fee}</span>
        </div>
        <h4 className="mt-2.5 font-display text-sm font-semibold text-foreground">{title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[11px]">
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Clock className="h-3 w-3" />
          SLA: {sla}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-primary-ink">
          Ajukan <ExternalLink className="h-3 w-3" />
        </span>
      </div>
    </Card>
  );
}

export function SpbeToolbarPlayground() {
  const {
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    reducedMotion,
    setReducedMotion,
    locale,
    setLocale,
  } = useRagamTheme();

  return (
    <div
      role="region"
      aria-label="Pengaturan Aksesibilitas SPBE"
      className="space-y-2.5 rounded-xl border border-border bg-muted/35 p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary-ink" />
          {locale === "en" ? "SPBE Accessibility Controls (Live)" : "Bilah Aksesibilitas SPBE (Aktif)"}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {([100, 115, 130] as const).map((pct) => (
            <Button
              key={pct}
              size="sm"
              variant={fontScale === pct ? "default" : "outline"}
              aria-pressed={fontScale === pct}
              onClick={() => setFontScale(pct)}
            >
              {pct}%
            </Button>
          ))}
          <Button
            size="sm"
            variant={highContrast ? "default" : "outline"}
            aria-pressed={highContrast}
            onClick={() => setHighContrast(!highContrast)}
          >
            {locale === "en" ? "AAA Contrast" : "Kontras AAA"}
          </Button>
          <Button
            size="sm"
            variant={reducedMotion ? "default" : "outline"}
            aria-pressed={reducedMotion}
            onClick={() => setReducedMotion(!reducedMotion)}
          >
            {locale === "en" ? "Reduce Motion" : "Kurangi Gerak"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setLocale(locale === "id" ? "en" : "id")}
          >
            {locale.toUpperCase()}
          </Button>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {locale === "en"
          ? "Changes apply live to the entire portal root (font scale, AAA contrast borders, reduced motion, and lang) and persist in localStorage."
          : "Pengaturan di atas aktif langsung ke seluruh halaman (skala teks, kontras tinggi AAA, kurangi gerak, dan bahasa) serta tersimpan otomatis."}
      </p>
    </div>
  );
}
