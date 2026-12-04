import * as React from "react";
import { Bot, ExternalLink, FileCode2, Sparkles, Terminal } from "lucide-react";
import { emitShadcnThemeJson } from "@ragam-ui/theme-engine";
import { ALL_THEMES, REGISTRY_COMPONENTS } from "@ragam-ui/registry";
import { useRagamTheme } from "@/lib/theme-context";
import { Badge, Card, Select } from "@/components/ui/primitives";
import { CodeBlock } from "@/components/docs/code-block";

export function AiPage() {
  const { activeTheme, setThemeById } = useRagamTheme();
  const [framework, setFramework] = React.useState<"react" | "nextjs" | "laravel" | "vue">("nextjs");
  const [inspectTarget, setInspectTarget] = React.useState<string>(`theme:${activeTheme.seed.id}`);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://staging.ragam-ui.pages.dev";

  const mcpConfig = JSON.stringify(
    {
      mcpServers: {
        "ragam-ui": {
          command: "npx",
          args: ["-y", "@ragam-ui/mcp"],
        },
      },
    },
    null,
    2
  );

  const generatedPrompt = React.useMemo(() => {
    const fwLabel =
      framework === "nextjs"
        ? "Next.js (App Router + Tailwind CSS v4)"
        : framework === "laravel"
          ? "Laravel Blade / Livewire + Tailwind CSS v4 (CSS variables only)"
          : framework === "vue"
            ? "Vue 3 / Nuxt + Tailwind CSS v4"
            : "React + Vite + Tailwind CSS v4";

    return `You are building an Indonesian application for "${activeTheme.seed.name}" (${activeTheme.seed.acronym}) using ${fwLabel}.

Use the ragam/ui open registry as your source of truth:
1. Read ${origin}/llms.txt and ${origin}/SKILL.md first.
2. Fetch the verified OKLCH theme tokens from ${origin}/r/themes/${activeTheme.seed.id}.json (WCAG AA light & dark).
3. Install/copy the Indonesian domain components from ${origin}/r/index.json:
   - nik-input (16-digit Dukcapil validation + female +40 rule)
   - rupiah-input (id-ID dot grouping + terbilang)
   - wilayah-select (Kemendagri province/regency/district codes)
   - kop-surat (keep official logo in authorized emblemSrc prop per UU 24/2009)
   - spbe-toolbar (text scaling & accessibility bar)
4. Keep visual styling crisp, accessible, and faithful to the ${activeTheme.seed.acronym} identity tokens without unrequested gradients.`;
  }, [activeTheme, framework, origin]);

  const inspectedJson = React.useMemo(() => {
    if (inspectTarget.startsWith("theme:")) {
      const id = inspectTarget.replace("theme:", "");
      const t = ALL_THEMES.find((x) => x.seed.id === id) ?? activeTheme;
      return JSON.stringify(emitShadcnThemeJson(t), null, 2);
    }
    const name = inspectTarget.replace("comp:", "");
    const comp = REGISTRY_COMPONENTS.find((c) => c.name === name) ?? REGISTRY_COMPONENTS[0]!;
    return JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name: comp.name,
        type: "registry:ui",
        title: comp.title,
        description: comp.description,
        meta: {
          category: comp.category,
          aiRules: comp.aiRules,
        },
        files: comp.files.map((f) => ({ path: f.path, length: f.content.length })),
      },
      null,
      2
    );
  }, [inspectTarget, activeTheme]);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
      <div className="space-y-1.5 border-b border-border pb-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
          AI-Driven Development First
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          MCP Server, Registry JSON &amp; llms.txt
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Dirancang sejak hari pertama agar coding agent (Claude Code, Cursor, Antigravity, Codex,
          Windsurf) langsung membangun antarmuka Indonesia dan K/L/P/D yang tepat guna, aksesibel,
          dan bebas kesalahan format lokal.
        </p>
      </div>

      {/* Machine-Readable Live Endpoints */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            path: "/llms.txt",
            title: "llms.txt",
            desc: `Indeks ringkas seluruh 96 tema (85 diekstrak dari logo resmi) & ${REGISTRY_COMPONENTS.length} komponen untuk context window agent.`,
          },
          {
            path: "/llms-full.txt",
            title: "llms-full.txt",
            desc: "Referensi lengkap berisi kode sumber komponen, aturan AI, dan katalog OKLCH.",
          },
          {
            path: "/r/index.json",
            title: "Registry JSON",
            desc: "Indeks kompatibel skema shadcn/ui registry untuk CLI dan integrasi otomatis.",
          },
          {
            path: "/SKILL.md",
            title: "Agent SKILL.md",
            desc: "Instruksi skill siap pasang di Claude Code, Codex, dan Antigravity.",
          },
        ].map((ep) => (
          <a
            key={ep.path}
            href={ep.path}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
          >
            <div>
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="font-mono text-[10px]">
                  GET 200
                </Badge>
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
              </div>
              <h2 className="mt-3 font-mono text-sm font-bold text-foreground">{ep.path}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{ep.desc}</p>
            </div>
          </a>
        ))}
      </div>

      {/* One-Click Agent Prompt Builder */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="min-w-0 space-y-4 p-5 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h2 className="font-display text-base font-bold text-foreground">
              Agent Prompt Generator
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Pilih instansi dan stack Anda, lalu tempel prompt ini ke coding agent agar langsung
            mengambil token OKLCH dan komponen Indonesia dari registry.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="min-w-0 space-y-1">
              <label htmlFor="ai-theme-select" className="text-[11px] font-medium text-muted-foreground">
                Instansi / Tema ({ALL_THEMES.length})
              </label>
              <Select
                id="ai-theme-select"
                value={activeTheme.seed.id}
                onChange={(e) => {
                  setThemeById(e.target.value);
                  setInspectTarget(`theme:${e.target.value}`);
                }}
              >
                {ALL_THEMES.map((t) => (
                  <option key={t.seed.id} value={t.seed.id}>
                    {t.seed.acronym} — {t.seed.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-1">
              <label htmlFor="ai-framework-select" className="text-[11px] font-medium text-muted-foreground">Target Stack</label>
              <Select
                id="ai-framework-select"
                value={framework}
                onChange={(e) =>
                  setFramework(e.target.value as "react" | "nextjs" | "laravel" | "vue")
                }
              >
                <option value="nextjs">Next.js + Tailwind v4</option>
                <option value="react">React + Vite + Tailwind v4</option>
                <option value="laravel">Laravel Blade / Livewire</option>
                <option value="vue">Vue 3 / Nuxt</option>
              </Select>
            </div>
          </div>

          <CodeBlock code={generatedPrompt} label="agent-prompt.md" maxHeight="max-h-72" />
        </Card>

        {/* MCP Server Config */}
        <Card className="min-w-0 space-y-4 p-5 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-primary" />
            <h2 className="font-display text-base font-bold text-foreground">
              Model Context Protocol (MCP) Server
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Paket <code className="font-mono text-foreground">@ragam-ui/mcp</code> menyediakan 5 tool
            stdio untuk pencarian tema K/L/P/D, pengambilan kode komponen, dan generator tema OKLCH
            dari warna logo.
          </p>

          <CodeBlock code={mcpConfig} label="mcp.json (Claude Code / Cursor / Antigravity)" />

          <div className="space-y-1.5 rounded-lg border border-border bg-muted/35 p-3.5 text-xs">
            <p className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <Terminal className="h-3.5 w-3.5 text-primary" />
              Exposed MCP Tools:
            </p>
            <ul className="grid gap-1 font-mono text-[11px] text-muted-foreground sm:grid-cols-2">
              <li>- list_themes(query, category)</li>
              <li>- get_theme(id)</li>
              <li>- list_components()</li>
              <li>- get_component(name)</li>
              <li className="sm:col-span-2">- generate_theme_from_colors(name, primary, accent)</li>
            </ul>
          </div>
        </Card>
      </div>

      {/* Live Registry JSON Inspector */}
      <Card className="space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <FileCode2 className="h-4 w-4 text-primary" />
            <h2 className="font-display text-base font-bold text-foreground">
              Live shadcn-Schema Registry Inspector
            </h2>
          </div>
          <Select
            aria-label="Inspect registry theme or component JSON"
            value={inspectTarget}
            onChange={(e) => setInspectTarget(e.target.value)}
            className="sm:w-80"
          >
            <optgroup label="Themes (96)">
              {ALL_THEMES.slice(0, 24).map((t) => (
                <option key={t.seed.id} value={`theme:${t.seed.id}`}>
                  /r/themes/{t.seed.id}.json ({t.seed.acronym})
                </option>
              ))}
            </optgroup>
            <optgroup label={`Components (${REGISTRY_COMPONENTS.length})`}>
              {REGISTRY_COMPONENTS.map((c) => (
                <option key={c.name} value={`comp:${c.name}`}>
                  /r/styles/default/{c.name}.json
                </option>
              ))}
            </optgroup>
          </Select>
        </div>
        <CodeBlock code={inspectedJson} label="registry-item.json" maxHeight="max-h-96" />
      </Card>
    </div>
  );
}
