import { ALL_THEMES, THEME_COUNTS } from "@ragam-ui/registry";
import { Card } from "@/components/ui/primitives";
import { CliInstallTabs, CodeBlock } from "@/components/docs/code-block";

export function DocsPage() {
  const laravelSnippet = `<!-- Works in Laravel Blade, Vue, Svelte, or plain HTML -->
<link rel="stylesheet" href="https://staging.ragam-ui.pages.dev/r/themes.css" />

<html lang="id" data-ragam-theme="kemenkeu">
  <body class="bg-background text-foreground">
    <button class="rounded-md bg-primary px-4 py-2 text-primary-foreground">
      Layanan Publik
    </button>
  </body>
</html>`;

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6">
      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
          Documentation
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          Introduction &amp; Philosophy
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          ragam/ui is an open-source, AI-first Indonesian UI component registry and design token
          architecture inspired by shadcn/ui. You own the code. Every theme compiles to perceptually
          uniform OKLCH CSS variables verified against WCAG 2.1 AA contrast rules.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-foreground">1. Why ragam/ui exists</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              title: "Open Code, Zero Lock-In",
              body: "Components are copied directly into your repository via CLI, registry JSON, or MCP. Customize layout, copy, or styling freely.",
            },
            {
              title: "Indonesia First, Then Everyone",
              body: `Ships with ${THEME_COUNTS.national} national baselines, ${THEME_COUNTS.kementerian} Kementerian, ${THEME_COUNTS.lembaga} Lembaga, all ${THEME_COUNTS.provinsi} Provinsi, and ${THEME_COUNTS.ecosystem} ecosystem kits (${ALL_THEMES.length} total), plus a Logo-to-Theme Studio for any Dinas, Pemda, campus, or UMKM.`,
            },
            {
              title: "Built for AI Coding Agents",
              body: "Structured /r/*.json endpoints, /llms.txt, /llms-full.txt, SKILL.md, and an MCP server eliminate hallucinations on Indonesian formats like NIK, NPWP, Rupiah, and Kemendagri codes.",
            },
            {
              title: "Framework-Agnostic Token Layer",
              body: "Pure CSS custom properties mean Laravel Blade, Livewire, Vue, Nuxt, Svelte, React, and Next.js teams share the exact same K/L/P/D token contract.",
            },
          ].map((item) => (
            <Card key={item.title} className="p-4">
              <h3 className="font-display text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-foreground">2. Quick Installation</h2>
        <p className="text-xs text-muted-foreground">
          Initialize a project with the national Indonesia baseline or any K/L/P/D slug, then add
          only the components you need:
        </p>
        <div className="space-y-2.5">
          <CliInstallTabs command="ragam-ui init --theme indonesia" />
          <CliInstallTabs command="ragam-ui add nik-input rupiah-input wilayah-select qris-card kop-surat" />
          <CliInstallTabs command="ragam-ui theme prov-jakarta --css" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-foreground">
          3. Laravel Blade, Vue &amp; Non-React Adoption
        </h2>
        <p className="text-xs text-muted-foreground">
          Many Indonesian government and enterprise teams build with Laravel or Vue. Drop{" "}
          <code className="font-mono text-foreground">/r/themes.css</code> into any project and
          switch institutions with a single HTML attribute:
        </p>
        <CodeBlock code={laravelSnippet} label="resources/views/layouts/app.blade.php" />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-foreground">
          4. Emblem &amp; Legal Notice (UU No. 24 Tahun 2009)
        </h2>
        <Card className="space-y-2 p-5 text-xs leading-relaxed text-muted-foreground">
          <p>
            <strong className="text-foreground">Independent Community Project:</strong> ragam/ui is
            an independent MIT-licensed open-source registry and is not officially affiliated with
            or endorsed by any Indonesian Ministry, Agency, Regional Government, BUMN, or university.
          </p>
          <p>
            <strong className="text-foreground">Official Emblems &amp; State Symbols:</strong> Use
            of national symbols (Garuda Pancasila, Bendera Negara) and official institutional seals
            is regulated under Indonesian Law (UU No. 24/2009) and institutional brand guidelines.
            ragam/ui ships geometric motif placeholders and WCAG-verified color tokens only.
            Authorized teams can inject their official SVG emblem via the{" "}
            <code className="font-mono text-foreground">emblemSrc</code> prop on{" "}
            <code className="font-mono text-foreground">KopSurat</code> and{" "}
            <code className="font-mono text-foreground">InstitutionBadge</code>.
          </p>
        </Card>
      </section>
    </div>
  );
}
