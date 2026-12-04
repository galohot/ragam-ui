# ragam/ui — Technical & Feature Audit (v0.1 -> v0.2 Marathon)

## Executive Summary

After shipping the initial 96-theme + 71-component registry on `main` (`3ef567e`), a thorough engineering audit against `shadcn/ui` standards identified six concrete technical and UX gaps. This document records each shortcoming and the two-PR plan to resolve them cleanly.

## Shortcomings Identified

### Technical Shortcomings
1. **Non-standalone registry component imports (`@ragam-ui/registry`):**
   - Generated JSON files in `/r/styles/default/*.json` for Indonesian components (`nik-input`, `nip-input`, `npwp-input`, `rupiah-input`, `wilayah-select`, `phone-id-input`, `qris-card`, `tanggal-merah-calendar`, `nomor-surat-builder`) imported from `@ragam-ui/registry`, which is not published on npm. Copying them into a fresh user project would fail TypeScript compilation.
   - **Fix:** Publish `utils.json` (`lib/utils.ts` with `cn`) and `id-utils.json` (`lib/ragam-id.ts` with all Indonesian validators/parsers/Wilayah/holidays) as `registry:lib` items, rewrite every registry component to import `@/lib/utils` and `@/lib/ragam-id`, and add an automated test asserting zero `@ragam-ui/*` workspace imports exist in any generated `/r/styles/default/*.json`.
2. **Shallow single-export core component code:**
   - Core primitives lacked shadcn's Tailwind v4 `data-slot="..."` convention, `cn()` merging, and composable multi-part subcomponents (`CardHeader`/`CardTitle`/`CardContent`/`CardFooter`, `DialogContent`/`DialogHeader`/`DialogFooter`, `TabsList`/`TabsTrigger`/`TabsContent`, etc.).
   - **Fix:** Upgrade core registry components to composable `data-slot` Tailwind v4 TypeScript modules compatible with both `npx ragam-ui add` and `npx shadcn@latest add <registry-url>`.
3. **CLI missing recursive `registryDependencies` resolution & disk integration tests:**
   - `ragam add nik-input` did not automatically install its `registryDependencies` (`id-utils`, `utils`), and tests only exercised `--dry-run`.
   - **Fix:** Add recursive dependency resolution in `@ragam-ui/cli` and write a real temp-directory integration test proving files land cleanly on disk.
4. **Oversized single JS bundle (`588.59 kB`):**
   - Vite emitted a `>500 kB` chunk warning because all 7 pages, all 96 compiled themes, and all 71 source strings loaded eagerly in one bundle.
   - **Fix:** Implement route-level `React.lazy()` + `Suspense` and Rollup `manualChunks` (`react-vendor`, `icons`, `registry-themes`, `registry-components`) so every chunk stays crisp and fast.
5. **Missing GitHub Actions CI:**
   - No automated PR workflow running `pnpm test`, `pnpm typecheck`, and `pnpm build`.
   - **Fix:** Add `.github/workflows/ci.yml`.

### Feature & UX Shortcomings
6. **Tailwind v3 (HSL) & Plain CSS export missing:**
   - Many Indonesian Laravel/Next.js/Vue repositories still run Tailwind v3 (`hsl(...)` CSS variables). Adding Tailwind v3 HSL + Plain Hex CSS output alongside Tailwind v4 OKLCH unlocks immediate adoption across older stacks.
7. **Primary/Accent role swap missing for multi-hue emblems (e.g. Kemlu):**
   - Multi-color emblems like Kemlu (`#febc01` gold 41.4% + `#4a64c5` blue 33.4%) or KemenPU (`#fcb717` gold + `#223468` navy) benefit from a one-click Primary/Accent swap so teams can choose either Gold-primary or Blue-primary while keeping WCAG AA guaranteed.
8. **No URL-shareable theme or component deep links:**
   - Adding `?theme=<id>&mode=<light|dark>&swap=<0|1>` and `/components/<name>` lets teams share exact K/L/P/D previews and component docs directly.
9. **`⌘K` Command Palette lacks arrow-key navigation:**
   - Add `ArrowDown`, `ArrowUp`, and `Enter` keyboard selection.
10. **`/blocks` lacks Preview/Code tabs, responsive viewport switcher, and a general SaaS block:**
    - Upgrade `/blocks` with Preview/Code tabs, Desktop/Tablet/Mobile viewport toggles, copyable source, and a 5th general-purpose SaaS Workspace block.

## Execution Plan
- **PR #1 (`feat/standalone-registry-and-ci`):** Theme engine v3/v4/Hex + swap, standalone 73-item registry (`utils` + `id-utils` + 71 components with `data-slot`), recursive CLI + disk integration tests, GitHub Actions CI.
- **PR #2 (`feat/web-ux-splitting-and-blocks`):** Route-level code splitting & `manualChunks`, shareable URL state, keyboard `⌘K`, v4/v3/Hex + Primary/Accent swap in Themes Inspector, `shadcn add` URL copy, and full `/blocks` Preview/Code/Viewport studio.
