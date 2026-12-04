import * as React from "react";
import { CheckCircle2, Palette, Sparkles, Upload, Wand2 } from "lucide-react";
import {
  compileTheme,
  emitShadcnThemeJson,
  emitThemeCss,
  extractPaletteFromPixels,
  extractPaletteFromSvg,
  type ThemeSeed,
} from "@ragam-ui/theme-engine";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Button, Card, Input } from "@/components/ui/primitives";
import { KopSuratPlayground, LayananCardPlayground, NikInputPlayground } from "@/components/id/indonesian-components";
import { CodeBlock } from "@/components/docs/code-block";
import { cn } from "@/lib/cn";

interface SampleLogoPreset {
  name: string;
  acronym: string;
  svg: string;
}

const SAMPLE_LOGOS: SampleLogoPreset[] = [
  {
    name: "Pemerintah Kota Bandung",
    acronym: "PEMKOT BDG",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="#0066B3"/><path d="M40 12L66 24V44C66 58 55 67 40 72C25 67 14 58 14 44V24L40 12Z" fill="#15803D"/><circle cx="40" cy="40" r="14" fill="#F5B800"/></svg>`,
  },
  {
    name: "Pemerintah Kabupaten Banyuwangi",
    acronym: "BANYUWANGI",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="#0F766E"/><polygon points="40,12 66,40 40,68 14,40" fill="#EA580C"/><circle cx="40" cy="40" r="11" fill="#FACC15"/></svg>`,
  },
  {
    name: "Dinas Kesehatan Daerah",
    acronym: "DINKES",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="#008B8B"/><rect x="32" y="16" width="16" height="48" rx="4" fill="#65A30D"/><rect x="16" y="32" width="48" height="16" rx="4" fill="#65A30D"/></svg>`,
  },
  {
    name: "Politeknik Negeri Nusantara",
    acronym: "POLINUS",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="#4C1D95"/><path d="M16 54L40 18L64 54H16Z" fill="#D97706"/><circle cx="40" cy="44" r="8" fill="#0EA5E9"/></svg>`,
  },
  {
    name: "Koperasi & UMKM Daerah",
    acronym: "KOPERASI",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="#9A3412"/><circle cx="32" cy="40" r="16" fill="#CA8A04"/><circle cx="48" cy="40" r="16" fill="#15803D" fill-opacity="0.85"/></svg>`,
  },
  {
    name: "RSUD Provinsi Terpadu",
    acronym: "RSUD",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="#1D4ED8"/><circle cx="40" cy="40" r="22" fill="#0D9488"/><rect x="35" y="24" width="10" height="32" rx="2" fill="#F8FAFC"/><rect x="24" y="35" width="32" height="10" rx="2" fill="#F8FAFC"/></svg>`,
  },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function StudioPage() {
  const { applyCustomTheme, mode } = useRagamTheme();
  const [name, setName] = React.useState("Pemerintah Kota Bandung");
  const [acronym, setAcronym] = React.useState("PEMKOT BDG");
  const [primary, setPrimary] = React.useState("#0066b3");
  const [accent, setAccent] = React.useState("#f5b800");
  const [neutralTint, setNeutralTint] = React.useState<ThemeSeed["neutralTint"]>("slate");
  const [radius, setRadius] = React.useState("0.5rem");
  const [extractedSwatches, setExtractedSwatches] = React.useState<string[]>([
    "#0066b3",
    "#15803d",
    "#f5b800",
  ]);
  const [logoPreviewUrl, setLogoPreviewUrl] = React.useState<string>(
    svgToDataUrl(SAMPLE_LOGOS[0]!.svg)
  );
  const [exportTab, setExportTab] = React.useState<"css" | "json" | "pr" | "prompt">("css");
  const [appliedToast, setAppliedToast] = React.useState(false);

  const compiled = React.useMemo(
    () =>
      compileTheme({
        id: name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "custom-instansi",
        name,
        shortName: name,
        acronym: acronym || "CUSTOM",
        category: "custom",
        primary,
        accent,
        neutralTint,
        radius,
        tagline: `Tema OKLCH otomatis dari logo ${name} dengan kontras WCAG AA.`,
        motif: "shield",
      }),
    [name, acronym, primary, accent, neutralTint, radius]
  );

  const handleFileUpload = (file: File) => {
    const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    if (baseName.length > 2) {
      setName(baseName.replace(/\b\w/g, (c) => c.toUpperCase()));
      setAcronym(baseName.slice(0, 8).toUpperCase());
    }

    if (file.type === "image/svg+xml" || file.name.endsWith(".svg")) {
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result ?? "");
        const palette = extractPaletteFromSvg(text);
        setPrimary(palette.primary);
        setAccent(palette.accent);
        setExtractedSwatches(palette.swatches);
        setLogoPreviewUrl(svgToDataUrl(text));
      };
      reader.readAsText(file);
      return;
    }

    const url = URL.createObjectURL(file);
    setLogoPreviewUrl(url);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxDim = 96;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const palette = extractPaletteFromPixels(data, 1);
      setPrimary(palette.primary);
      setAccent(palette.accent);
      setExtractedSwatches(palette.swatches);
    };
    img.src = url;
  };

  const applySample = (preset: SampleLogoPreset) => {
    setName(preset.name);
    setAcronym(preset.acronym);
    const palette = extractPaletteFromSvg(preset.svg);
    setPrimary(palette.primary);
    setAccent(palette.accent);
    setExtractedSwatches(palette.swatches);
    setLogoPreviewUrl(svgToDataUrl(preset.svg));
  };

  const handleApplyGlobal = () => {
    applyCustomTheme(compiled, logoPreviewUrl);
    setAppliedToast(true);
    setTimeout(() => setAppliedToast(false), 2200);
  };

  const previewStyle = React.useMemo(() => {
    const tokens = mode === "dark" ? compiled.oklch.dark : compiled.oklch.light;
    const vars: Record<string, string> = {};
    for (const [k, v] of Object.entries(tokens)) {
      vars[`--${k}`] = v;
    }
    return vars as React.CSSProperties;
  }, [compiled, mode]);

  const cssCode = React.useMemo(
    () => emitThemeCss(compiled, { includeThemeBlock: true }),
    [compiled]
  );
  const jsonCode = React.useMemo(
    () => JSON.stringify(emitShadcnThemeJson(compiled), null, 2),
    [compiled]
  );
  const prManifestCode = React.useMemo(
    () =>
      JSON.stringify(
        {
          id: compiled.seed.id,
          name: compiled.seed.name,
          shortName: compiled.seed.shortName,
          acronym: compiled.seed.acronym,
          category: "provinsi",
          primary,
          accent,
          neutralTint,
          radius,
          tagline: compiled.seed.tagline,
          motif: "shield",
        },
        null,
        2
      ),
    [compiled, primary, accent, neutralTint, radius]
  );
  const aiPromptCode = `Build an Indonesian web portal for "${name}" (${acronym}) using ragam/ui.\n\n1. Apply these WCAG AA verified OKLCH tokens in globals.css:\n   - Light primary: ${compiled.oklch.light.primary}\n   - Dark primary: ${compiled.oklch.dark.primary}\n   - Accent strip: ${compiled.oklch.light["ragam-accent-strip"]}\n   - Radius: ${radius}\n2. Fetch Indonesian domain components from https://staging.ragam-ui.pages.dev/r/index.json\n3. Use nik-input, wilayah-select, rupiah-input, kop-surat (with authorized emblemSrc), and spbe-toolbar.`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
            K/L/P/D by Logo Engine
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            Logo-to-Theme Studio
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Unggah logo PNG, JPG, atau SVG dari Dinas, Pemda, BUMN, kampus, atau UMKM Anda.
            Mesin OKLCH mengekstrak warna dominan, memperbaiki kontras WCAG AA otomatis untuk mode
            terang &amp; gelap, dan menghasilkan CSS Tailwind v4 + JSON registry siap pakai.
          </p>
        </div>
        <Button onClick={handleApplyGlobal}>
          <Wand2 className="h-4 w-4" />
          {appliedToast ? "Diterapkan ke Seluruh Situs!" : "Terapkan Tema Ini ke Situs"}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <Card className="p-5">
            <h2 className="font-display text-sm font-semibold text-foreground">
              1. Unggah Logo atau Pilih Sampel Instansi
            </h2>
            <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-4 py-6 text-center transition-colors hover:border-primary/60 hover:bg-muted/50">
              <Upload className="h-6 w-6 text-primary" />
              <span className="mt-2 text-xs font-medium text-foreground">
                Klik untuk unggah logo (PNG, JPG, SVG)
              </span>
              <span className="mt-0.5 text-[11px] text-muted-foreground">
                Diproses 100% lokal di browser — logo tidak dikirim ke server
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,.svg"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileUpload(f);
                }}
              />
            </label>

            <div className="mt-4">
              <p className="mb-2 text-[11px] font-medium text-muted-foreground">
                Atau coba ekstraksi dari sampel logo instansi:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_LOGOS.map((sample) => (
                  <button
                    key={sample.acronym}
                    type="button"
                    onClick={() => applySample(sample)}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-left text-xs transition-colors",
                      name === sample.name
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    )}
                  >
                    <img
                      src={svgToDataUrl(sample.svg)}
                      alt={sample.acronym}
                      className="h-6 w-6 shrink-0 rounded"
                    />
                    <span className="truncate font-medium">{sample.acronym}</span>
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card className="space-y-4 p-5">
            <h2 className="font-display text-sm font-semibold text-foreground">
              2. Sesuaikan Identitas &amp; Token OKLCH
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="studio-institution-name" className="text-[11px] font-medium text-muted-foreground">Nama Instansi</label>
                <Input id="studio-institution-name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label htmlFor="studio-acronym" className="text-[11px] font-medium text-muted-foreground">Akronim</label>
                <Input id="studio-acronym" value={acronym} onChange={(e) => setAcronym(e.target.value)} />
              </div>
            </div>

            {extractedSwatches.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Warna Terekstrak dari Logo (klik untuk jadikan Primary):
                </p>
                <div className="flex flex-wrap gap-2">
                  {extractedSwatches.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setPrimary(hex)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] hover:border-primary"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: hex }}
                      />
                      {hex}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="studio-primary-hex" className="text-[11px] font-medium text-muted-foreground">Primary Seed</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    aria-label="Primary color picker"
                    value={primary}
                    onChange={(e) => setPrimary(e.target.value)}
                    className="h-9 w-11 cursor-pointer rounded border border-input bg-background p-0.5"
                  />
                  <Input
                    id="studio-primary-hex"
                    value={primary}
                    onChange={(e) => {
                      if (/^#[0-9a-fA-F]{6}$/.test(e.target.value)) setPrimary(e.target.value);
                    }}
                    className="font-mono text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="studio-accent-hex" className="text-[11px] font-medium text-muted-foreground">Accent Seed</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    aria-label="Accent color picker"
                    value={accent}
                    onChange={(e) => setAccent(e.target.value)}
                    className="h-9 w-11 cursor-pointer rounded border border-input bg-background p-0.5"
                  />
                  <Input
                    id="studio-accent-hex"
                    value={accent}
                    onChange={(e) => {
                      if (/^#[0-9a-fA-F]{6}$/.test(e.target.value)) setAccent(e.target.value);
                    }}
                    className="font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-medium text-muted-foreground">Neutral Surface</span>
                <div className="grid grid-cols-2 gap-1">
                  {(["zinc", "slate", "stone", "warm"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNeutralTint(t)}
                      className={cn(
                        "cursor-pointer rounded border px-2 py-1 text-xs capitalize",
                        neutralTint === t
                          ? "border-primary bg-secondary text-secondary-foreground"
                          : "border-border text-muted-foreground"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-medium text-muted-foreground">Radius</span>
                <div className="grid grid-cols-2 gap-1">
                  {["0rem", "0.375rem", "0.5rem", "0.75rem"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRadius(r)}
                      className={cn(
                        "cursor-pointer rounded border px-2 py-1 font-mono text-xs",
                        radius === r
                          ? "border-primary bg-secondary text-secondary-foreground"
                          : "border-border text-muted-foreground"
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Auto-Balanced WCAG AA
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Light {compiled.audit.light.primaryForegroundOnPrimary}:1 · Dark{" "}
                {compiled.audit.dark.primaryForegroundOnPrimary}:1
              </span>
            </div>
          </Card>
        </div>

        {/* Right Live Scoped Preview + Export */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div
            style={previewStyle}
            className="space-y-4 rounded-2xl border border-border bg-background p-5 text-foreground shadow-xs"
          >
            <div className="flex items-center justify-between">
              <Badge variant="secondary">
                <Palette className="h-3 w-3" />
                Live Scoped Preview ({mode})
              </Badge>
              <span className="font-mono text-[11px] text-muted-foreground">
                {compiled.oklch.light.primary}
              </span>
            </div>

            <KopSuratPlayground theme={compiled} emblemSrc={logoPreviewUrl} />

            <div className="grid gap-4 sm:grid-cols-2">
              <LayananCardPlayground
                title="Layanan Terpadu Satu Pintu"
                description="Antarmuka otomatis menyesuaikan palet logo instansi tanpa melanggar kontras teks."
                sla="1 Hari Kerja"
                fee="Gratis"
              />
              <Card className="p-4">
                <NikInputPlayground compact />
                <div className="mt-3 flex gap-2">
                  <Button size="sm" className="flex-1">
                    Kirim Berkas
                  </Button>
                  <Button size="sm" variant="outline">
                    Batal
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          <Card className="space-y-3 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                3. Ekspor untuk Proyek atau Pull Request
              </h2>
              <div className="flex gap-1 rounded-lg bg-muted p-1">
                {(
                  [
                    { id: "css", label: "globals.css" },
                    { id: "json", label: "theme.json" },
                    { id: "pr", label: "1-PR Manifest" },
                    { id: "prompt", label: "AI Prompt" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExportTab(tab.id)}
                    className={cn(
                      "cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium",
                      exportTab === tab.id
                        ? "bg-background text-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {exportTab === "css" && <CodeBlock code={cssCode} label="globals.css (Tailwind v4 OKLCH)" />}
            {exportTab === "json" && <CodeBlock code={jsonCode} label={`${compiled.seed.id}.json`} />}
            {exportTab === "pr" && (
              <CodeBlock
                code={prManifestCode}
                label="packages/registry/src/themes/ (1-PR Manifest)"
              />
            )}
            {exportTab === "prompt" && (
              <CodeBlock code={aiPromptCode} label="Prompt untuk Claude / Cursor / Antigravity" />
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
