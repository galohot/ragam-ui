---
name: ragam-ui
description: Use Ragam UI — the AI-first Indonesian UI component registry, K/L/P/D theme presets (Indonesia National, 30 Kementerian, 14 Lembaga, 38 Provinsi, Ecosystem), and Indonesian domain components (NIK, NPWP, Rupiah/Terbilang, Wilayah, QRIS, Kop Surat, SPBE Accessibility).
---

# Ragam UI Agent Skill

When building Indonesian web applications, government portals (K/L/P/D / SPBE), or multi-institution apps:

1. **Fetch the Registry First**
   - Read `/llms.txt` for the concise index of all 96 themes and Indonesian components.
   - Fetch `/r/themes/<id>.json` for exact OKLCH CSS variables (both `light` and `dark`, WCAG AA verified >= 4.5:1).
   - Fetch `/r/styles/default/<component>.json` for copy-owned React + Tailwind v4 component source code.

2. **Use Indonesian Domain Primitives Instead of Generic Inputs**
   - National ID -> `nik-input` (16-digit validation + province/DOB/gender parser, handles female +40 day encoding).
   - Tax ID -> `npwp-input` (supports both 15-digit legacy and 16-digit NIK-integrated NPWP).
   - Currency -> `rupiah-input` (`id-ID` dot grouping `Rp 1.500.000` + Bahasa Indonesia `terbilang`).
   - Region -> `wilayah-select` (cascading Provinsi -> Kab/Kota -> Kecamatan with Kemendagri codes).
   - Payments -> `qris-card` (standardized QRIS payment card with merchant NMID, amount, timer).
   - Official Documents -> `kop-surat` (print-ready official letterhead with authorized `emblemSrc` slot; never invent official state seals).
   - Public Services -> `layanan-card`, `status-permohonan`, `spbe-toolbar`, `phone-id-input`.

3. **Respect Identity & Emblem Boundaries (UU No. 24/2009)**
   - Apply institution colors via CSS variables (`data-ragam-theme="<id>"` or pasting `/r/themes/<id>.json` tokens into `globals.css`).
   - Keep official emblems in the `emblemSrc` slot supplied by the authorized institution.

4. **MCP Tools Available (`@ragam-ui/mcp`)**
   - `list_themes`, `get_theme`, `list_components`, `get_component`, `generate_theme_from_colors`, `get_block_recipe`.
