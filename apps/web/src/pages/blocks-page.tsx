import * as React from "react";
import { CheckCircle2, FileText, ShieldCheck } from "lucide-react";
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
import { formatRupiah } from "@ragam-ui/registry";

export function BlocksPage() {
  const { activeTheme, customEmblemUrl } = useRagamTheme();
  const [pnbpAmount, setPnbpAmount] = React.useState(350_000);
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
      <div className="space-y-1.5 border-b border-border pb-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
          Production Page Blocks
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          Full Blocks for {activeTheme.seed.name}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Blok halaman siap pakai yang otomatis mewarisi seluruh identitas warna OKLCH instansi aktif.
          Ganti tema melalui <kbd className="rounded border border-border px-1 font-mono text-[11px]">⌘K</kbd> atau halaman Themes untuk melihat keempat blok berubah seketika.
        </p>
      </div>

      {/* Block 1: Portal Layanan Publik SPBE */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">
              01. Portal Layanan Publik SPBE
            </h2>
            <p className="text-xs text-muted-foreground">
              Header instansi, bilah aksesibilitas SPBE, dan katalog layanan dengan transparansi SLA &amp; tarif.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            block:spbe-portal
          </Badge>
        </div>

        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-primary px-5 py-3 text-primary-foreground">
            <div className="flex items-center gap-3">
              <GeometricEmblem
                motif={activeTheme.seed.motif}
                primary={activeTheme.hex.light.primary}
                accent={activeTheme.hex.light["ragam-accent-strip"]}
                acronym={activeTheme.seed.acronym}
                emblemSrc={customEmblemUrl}
                size={32}
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">{activeTheme.seed.name}</p>
                <p className="text-[11px] opacity-85">Portal Layanan Digital Terpadu · {activeTheme.seed.acronym}</p>
              </div>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[11px]">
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
      </section>

      {/* Block 2: Formulir Pendaftaran Warga */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">
              02. Formulir Pendaftaran Warga Lengkap
            </h2>
            <p className="text-xs text-muted-foreground">
              Menggabungkan NIK, NPWP 15/16 digit, WhatsApp +62, dan Wilayah Administratif Kemendagri.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            block:citizen-form
          </Badge>
        </div>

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
      </section>

      {/* Block 3: Surat Keputusan & Kop Surat */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">
              03. Naskah Dinas &amp; Kop Surat Resmi (Siap Cetak)
            </h2>
            <p className="text-xs text-muted-foreground">
              Struktur Tata Naskah Dinas dengan slot emblem resmi dan blok verifikasi TTE BSrE.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            block:official-document
          </Badge>
        </div>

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
              <FileText className="h-4 w-4 text-primary" />
              <span>Dokumen ini ditandatangani secara elektronik menggunakan sertifikat BSrE.</span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5" />
              SHA-256 TERVERIFIKASI
            </span>
          </div>
        </Card>
      </section>

      {/* Block 4: PNBP & QRIS Checkout */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">
              04. Pembayaran PNBP / Retribusi &amp; Pelacakan Berkas
            </h2>
            <p className="text-xs text-muted-foreground">
              Kalkulator Rupiah + Terbilang tersinkronisasi langsung dengan kartu QRIS dan status permohonan.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            block:pnbp-qris
          </Badge>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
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
          <div className="lg:col-span-5">
            <QrisCardPlayground
              merchantName={`PNBP · ${activeTheme.seed.shortName}`}
              amount={pnbpAmount}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
