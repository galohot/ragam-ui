# Contributing to Ragam UI

Ragam UI is built to hold design tokens and accessible components from across the Indonesian digital ecosystem. Adding a K/L/P/D, Pemda, campus, BUMN, or community theme takes a single Pull Request.

## Add a K/L/P/D or Institution Theme (1-PR Flow)

1. Generate tokens from a logo or primary brand hex:
   ```bash
   pnpm --filter @ragam-ui/cli dev -- extract --name "Pemkot Bandung" --acronym "PEMKOT BDG" --primary "#0066B3" --accent "#F5B800" --category pemda
   ```
2. Add the verified entry into `packages/registry/src/themes/` under the matching tier (`national.ts`, `kementerian.ts`, `lembaga.ts`, `provinsi.ts`, or `ecosystem.ts`).
3. Run validation and contrast tests:
   ```bash
   pnpm test
   pnpm build:registry
   ```
   Every theme must pass WCAG AA (>= 4.5:1) foreground/background contrast in both light and dark modes.
4. Open a PR citing the official public brand guideline or public portal URL.

## Add an Indonesian Domain Component

- Keep components copy-owned, zero hidden runtime magic, Tailwind CSS v4 CSS-variable driven, and accessible by default (ARIA + Bahasa Indonesia copy).
- Add unit tests for any Indonesian formatting/parsing logic (NIK, NPWP, Rupiah, Wilayah, dates, etc.).
- Include concise `aiRules` in the registry entry so coding agents use the component accurately on the first prompt.
