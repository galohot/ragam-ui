# ragam/ui

**Open-source, AI-first Indonesian UI component registry and K/L/P/D design token system.**

Built in the open-code spirit of shadcn/ui: copy-owned components, Tailwind CSS v4 OKLCH variables, Indonesian domain primitives, 96 WCAG-verified themes across Indonesia's national identity, Ministries (Kementerian), Agencies (Lembaga), all 38 Provinces (Pemerintah Daerah), and ecosystem kits — plus a live Logo-to-Theme Studio, `llms.txt`, shadcn-compatible JSON registry, CLI, and MCP server.

## Philosophy

1. **Open Code, Not a Black Box.** Install clean source files into your codebase via CLI, JSON registry, or MCP. Customize anything.
2. **Indonesia First, Then Everyone.** Start with national standards (`indonesia`, `nusantara`, `spbe`, `garuda`), switch in one command to any Kementerian, Lembaga, 38 Provinsi, BUMN, or campus — or extract a compliant theme from any logo.
3. **AI-Driven Development First.** Every component and theme ships as structured JSON (`/r/*.json`), `/llms.txt`, `/llms-full.txt`, `SKILL.md`, and an MCP server so coding agents generate accurate, accessible Indonesian UI on the first shot.
4. **Framework-Agnostic Tokens.** Pure CSS custom properties (`@theme` / `:root`) work identically in React, Next.js, Vue/Nuxt, Svelte, and Laravel Blade/Livewire.

## Packages

- `packages/theme-engine` — Perceptual OKLCH color math, WCAG 2.1 AA/AAA contrast solver, logo palette extractor, CSS & shadcn registry JSON generator.
- `packages/registry` — 96 Indonesian & K/L/P/D themes, Indonesian domain components, and static artifact builder (`/r/`, `llms.txt`, `llms-full.txt`, `SKILL.md`).
- `packages/cli` — `ragam` CLI (`init`, `add`, `theme`, `extract`, `search`).
- `packages/mcp` — Model Context Protocol stdio server for Claude Code, Cursor, Antigravity, and Codex.
- `apps/web` — Interactive documentation, live K/L/P/D theme gallery, Logo-to-Theme Studio, component playgrounds, blocks, and AI/MCP hub.

## Quick Start

```bash
pnpm install
pnpm test
pnpm build
pnpm dev
```

## License

MIT. See [LICENSE](./LICENSE) and [DISCLAIMER.md](./DISCLAIMER.md).
