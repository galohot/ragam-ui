import * as React from "react";
import { AlertCircle, Bell, CheckCircle2, ChevronDown, Info, Search } from "lucide-react";
import { formatRupiah } from "@ragam-ui/registry";
import { Badge, Button, Card, Input, Select } from "./primitives";
import { cn } from "@/lib/cn";

const SAMPLE_TABLE_ROWS = [
  { kode: "PNBP-2601", layanan: "Legalisasi Dokumen Elektronik", pemohon: "Budi Santoso", status: "Selesai", nominal: 50_000 },
  { kode: "PNBP-2602", layanan: "Sertifikasi Standar Mutu", pemohon: "PT Nusantara Maju", status: "TTE BSrE", nominal: 1_250_000 },
  { kode: "PNBP-2603", layanan: "Permohonan Informasi PPID", pemohon: "Siti Aminah", status: "Verifikasi", nominal: 0 },
  { kode: "PNBP-2604", layanan: "Perizinan Berusaha Terpadu", pemohon: "CV Karya Mandiri", status: "Selesai", nominal: 750_000 },
];

export function DataTablePlayground() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("Semua");

  const filtered = SAMPLE_TABLE_ROWS.filter((r) => {
    const matchStatus = statusFilter === "Semua" || r.status === statusFilter;
    const matchText = `${r.kode} ${r.layanan} ${r.pemohon}`.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchText;
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode atau pemohon..."
            className="pl-8"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {["Semua", "Selesai", "TTE BSrE", "Verifikasi"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={cn(
                "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium",
                statusFilter === st
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-muted/50 text-muted-foreground">
            <tr>
              <th className="px-3.5 py-2.5 font-medium">Kode</th>
              <th className="px-3.5 py-2.5 font-medium">Layanan</th>
              <th className="px-3.5 py-2.5 font-medium">Pemohon</th>
              <th className="px-3.5 py-2.5 font-medium">Status</th>
              <th className="px-3.5 py-2.5 text-right font-medium">Tarif PNBP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {filtered.map((row) => (
              <tr key={row.kode} className="hover:bg-muted/30">
                <td className="px-3.5 py-2.5 font-mono text-muted-foreground">{row.kode}</td>
                <td className="px-3.5 py-2.5 font-medium text-foreground">{row.layanan}</td>
                <td className="px-3.5 py-2.5 text-muted-foreground">{row.pemohon}</td>
                <td className="px-3.5 py-2.5">
                  <Badge variant={row.status === "Selesai" ? "secondary" : "outline"}>
                    {row.status}
                  </Badge>
                </td>
                <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-foreground">
                  {row.nominal === 0 ? "Gratis" : formatRupiah(row.nominal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CoreComponentPlayground({ name }: { name: string }) {
  const [openAcc, setOpenAcc] = React.useState("a1");
  const [checked, setChecked] = React.useState(true);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [dropOpen, setDropOpen] = React.useState(false);
  const [otp, setOtp] = React.useState("482910");
  const [page, setPage] = React.useState(2);
  const [progress, setProgress] = React.useState(74);
  const [radio, setRadio] = React.useState("Perorangan (WNI)");
  const [sliderVal, setSliderVal] = React.useState(68);
  const [switched, setSwitched] = React.useState(true);
  const [tab, setTab] = React.useState("Ringkasan");
  const [text, setText] = React.useState("Permohonan verifikasi layanan digital terpadu untuk wilayah DKI Jakarta.");
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  switch (name) {
    case "accordion":
      return (
        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {[
            { id: "a1", q: "Apakah seluruh tema K/L/P/D menggunakan warna dari logo asli?", a: "Ya. Sebanyak 85 tema Kementerian, Lembaga, 38 Provinsi, dan kampus diekstrak secara empiris dari berkas lambang resmi di Wikimedia Commons." },
            { id: "a2", q: "Apakah ragam/ui dapat dipakai di Laravel Blade atau Vue?", a: "Ya. Lapisan token CSS OKLCH di /r/themes.css 100% framework-agnostic dan dapat dipasang cukup dengan atribut data-ragam-theme." },
            { id: "a3", q: "Bagaimana aturan penggunaan lambang negara (UU 24/2009)?", a: "ragam/ui hanya menyertakan palet warna dan motif geometris. Instansi berwenang menyisipkan logo SVG resmi melalui prop emblemSrc." },
          ].map((item) => (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={openAcc === item.id}
                onClick={() => setOpenAcc(openAcc === item.id ? "" : item.id)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-semibold text-foreground hover:bg-muted/40"
              >
                <span>{item.q}</span>
                <span className="font-mono text-muted-foreground">{openAcc === item.id ? "−" : "+"}</span>
              </button>
              {openAcc === item.id && (
                <div className="px-4 pb-3.5 text-xs leading-relaxed text-muted-foreground">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      );

    case "alert":
      return (
        <div className="space-y-3">
          <div role="status" className="flex gap-3 rounded-xl border border-border bg-card p-4 text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
            <div>
              <p className="font-semibold text-foreground">Pemeliharaan Terjadwal SPBE</p>
              <p className="mt-0.5 text-muted-foreground">Sinkronisasi data Dukcapil berlangsung Minggu pukul 01.00–02.30 WIB.</p>
            </div>
          </div>
          <div role="alert" className="flex gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-xs text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">Verifikasi NIK Gagal</p>
              <p className="mt-0.5 opacity-90">Pastikan 16 digit NIK sesuai dengan KTP-el terbaru.</p>
            </div>
          </div>
        </div>
      );

    case "avatar":
      return (
        <div className="flex flex-wrap items-center gap-3">
          {["Dedi Irawan", "Siti Rahayu", "Budi Hartono", "Ayu Lestari"].map((person) => {
            const initials = person.split(" ").map((w) => w[0]).join("");
            return (
              <div key={person} className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">
                  {initials}
                </span>
                <span className="text-xs font-medium text-foreground">{person}</span>
              </div>
            );
          })}
        </div>
      );

    case "badge":
      return (
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">Primary Theme</Badge>
          <Badge variant="secondary">WCAG AA Pass</Badge>
          <Badge variant="outline">SPBE v4</Badge>
          <Badge variant="muted">Kemendagri 31.71</Badge>
        </div>
      );

    case "breadcrumb":
      return (
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          {["Beranda", "Layanan Publik", "Kependudukan", "Verifikasi NIK"].map((seg, i, arr) => (
            <span key={seg} className="inline-flex items-center gap-1.5">
              {i > 0 && <span>/</span>}
              <span className={i === arr.length - 1 ? "font-semibold text-foreground" : "hover:text-foreground"}>
                {seg}
              </span>
            </span>
          ))}
        </nav>
      );

    case "card":
      return (
        <Card className="max-w-md p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">Ringkasan Layanan</p>
          <h4 className="mt-1 font-display text-base font-bold text-foreground">Indeks Kepuasan Masyarakat</h4>
          <p className="mt-1 text-xs text-muted-foreground">Rata-rata penilaian 14.820 responden triwulan berjalan.</p>
          <p className="mt-3 font-mono text-2xl font-bold text-foreground">92,4 / 100</p>
        </Card>
      );

    case "checkbox":
      return (
        <label className="inline-flex cursor-pointer items-start gap-2.5 text-xs text-foreground">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-input accent-primary"
          />
          <span>
            Saya menyetujui pemrosesan data pribadi sesuai <strong>UU No. 27 Tahun 2022 (UU PDP)</strong>.
          </span>
        </label>
      );

    case "data-table":
      return <DataTablePlayground />;

    case "dialog":
      return (
        <div>
          <Button onClick={() => setDialogOpen(true)}>Buka Dialog Konfirmasi TTE</Button>
          {dialogOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs" onClick={() => setDialogOpen(false)}>
              <div className="w-full max-w-md rounded-xl border border-border bg-popover p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <h4 className="font-display text-base font-bold text-foreground">Konfirmasi Tanda Tangan Elektronik</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Dokumen bernomor <span className="font-mono text-foreground">B-042/SETJEN/TI.02/XII/2026</span> akan ditandatangani menggunakan sertifikat elektronik BSrE.
                </p>
                <div className="mt-4 flex justify-end gap-2">
                  <Button size="sm" variant="outline" onClick={() => setDialogOpen(false)}>Batal</Button>
                  <Button size="sm" onClick={() => setDialogOpen(false)}>Tanda Tangani</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case "dropdown-menu":
      return (
        <div className="relative inline-block">
          <Button variant="outline" onClick={() => setDropOpen((v) => !v)}>
            Aksi Dokumen <ChevronDown className="h-3.5 w-3.5" />
          </Button>
          {dropOpen && (
            <div className="mt-1.5 w-48 rounded-lg border border-border bg-popover p-1 shadow-lg">
              {["Unduh PDF (TTE)", "Salin Nomor Surat", "Verifikasi QR BSrE", "Arsipkan ke SRIKANDI"].map((act) => (
                <button
                  key={act}
                  type="button"
                  onClick={() => setDropOpen(false)}
                  className="block w-full cursor-pointer rounded-md px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-muted"
                >
                  {act}
                </button>
              ))}
            </div>
          )}
        </div>
      );

    case "input":
      return (
        <div className="max-w-sm space-y-1.5">
          <label className="text-xs font-medium text-foreground">Nama Lengkap Sesuai KTP-el</label>
          <Input placeholder="Contoh: Rania Kusuma Putri" />
        </div>
      );

    case "input-otp":
      return (
        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground">Kode OTP WhatsApp / Passphrase BSrE (6 Digit)</p>
          <div className="flex gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <input
                key={i}
                maxLength={1}
                inputMode="numeric"
                value={otp[i] ?? ""}
                onChange={(e) => {
                  const arr = otp.padEnd(6, " ").split("");
                  arr[i] = e.target.value.replace(/\D/g, "") || "";
                  setOtp(arr.join("").trim());
                }}
                className="h-11 w-10 rounded-md border border-input bg-background text-center font-mono text-base font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            ))}
          </div>
        </div>
      );

    case "pagination":
      return (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <Button size="sm" variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))}>
            Sebelumnya
          </Button>
          {[1, 2, 3, 4, 5].map((n) => (
            <Button key={n} size="sm" variant={page === n ? "default" : "outline"} onClick={() => setPage(n)}>
              {n}
            </Button>
          ))}
          <Button size="sm" variant="outline" onClick={() => setPage((p) => Math.min(5, p + 1))}>
            Berikutnya
          </Button>
        </div>
      );

    case "progress":
      return (
        <div className="max-w-md space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Realisasi Anggaran Triwulan IV</span>
            <span className="font-mono font-bold text-foreground">{progress}%</span>
          </div>
          <div role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.max(10, p - 12))}>-12%</Button>
            <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.min(100, p + 12))}>+12%</Button>
          </div>
        </div>
      );

    case "radio-group":
      return (
        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground">Kategori Pemohon</p>
          {["Perorangan (WNI)", "Badan Usaha (NIB / OSS)", "Instansi Pemerintah (K/L/P/D)"].map((opt) => (
            <label key={opt} className="flex cursor-pointer items-center gap-2 text-xs text-foreground">
              <input type="radio" checked={radio === opt} onChange={() => setRadio(opt)} className="accent-primary" />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );

    case "select":
      return (
        <div className="max-w-sm space-y-1.5">
          <label className="text-xs font-medium text-foreground">Klasifikasi Arsip ANRI</label>
          <Select defaultValue="TI.02">
            <option value="TI.02">TI.02 — Sistem Informasi &amp; SPBE</option>
            <option value="KP.01">KP.01 — Kepegawaian &amp; ASN</option>
            <option value="KU.03">KU.03 — Perbendaharaan &amp; PNBP</option>
            <option value="HK.01">HK.01 — Peraturan Perundang-undangan</option>
          </Select>
        </div>
      );

    case "separator":
      return (
        <div className="max-w-md space-y-2 text-xs">
          <p className="font-semibold text-foreground">Bagian I — Identitas Pemohon</p>
          <hr className="border-border" />
          <p className="text-muted-foreground">Bagian II — Unggah Dokumen Persyaratan</p>
        </div>
      );

    case "skeleton":
      return (
        <div className="flex max-w-md items-center gap-3">
          <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-muted" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
          </div>
        </div>
      );

    case "slider":
      return (
        <div className="max-w-sm space-y-2">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-foreground">Target Indeks SPBE</span>
            <span className="font-mono font-semibold text-foreground">{(sliderVal / 20).toFixed(2)} / 5.00</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            value={sliderVal}
            onChange={(e) => setSliderVal(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
      );

    case "switch":
      return (
        <button
          type="button"
          role="switch"
          aria-checked={switched}
          onClick={() => setSwitched((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-foreground"
        >
          <span className={cn("inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors", switched ? "bg-primary" : "bg-muted")}>
            <span className={cn("h-4 w-4 rounded-full bg-background shadow-xs transition-transform", switched ? "translate-x-4" : "")} />
          </span>
          <span>Kirim notifikasi status berkas via WhatsApp (+62)</span>
        </button>
      );

    case "tabs":
      return (
        <div className="space-y-3">
          <div className="inline-flex gap-1 rounded-lg bg-muted p-1">
            {["Ringkasan", "Persyaratan", "Tarif PNBP"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "cursor-pointer rounded-md px-3 py-1 text-xs font-medium",
                  tab === t ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground"
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Konten aktif untuk tab <strong className="text-foreground">{tab}</strong>.
          </p>
        </div>
      );

    case "textarea":
      return (
        <div className="max-w-md space-y-1.5">
          <div className="flex justify-between text-xs">
            <label className="font-medium text-foreground">Uraian Aspirasi / Pengaduan (LAPOR!)</label>
            <span className="font-mono text-muted-foreground">{text.length}/500</span>
          </div>
          <textarea
            rows={3}
            maxLength={500}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-md border border-input bg-background p-3 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      );

    case "toast":
      return (
        <div className="space-y-3">
          <Button
            onClick={() => {
              setToastMsg("Berkas REG-2026-008412 berhasil dikirim ke verifikator.");
              setTimeout(() => setToastMsg(null), 2600);
            }}
          >
            <Bell className="h-3.5 w-3.5" /> Tampilkan Toast
          </Button>
          {toastMsg && (
            <div role="status" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-medium text-foreground shadow-lg">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {toastMsg}
            </div>
          )}
        </div>
      );

    case "button":
    default:
      return (
        <div className="flex flex-wrap items-center gap-2.5">
          <Button>Primary Action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      );
  }
}
