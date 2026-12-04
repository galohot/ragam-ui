export type GovDegree = "modern" | "civic" | "birokrasi" | "protokoler";

export interface GovDegreeSpec {
  id: GovDegree;
  level: 0 | 1 | 2 | 3;
  percent: 0 | 35 | 70 | 100;
  label: string;
  shortLabel: string;
  tagline: string;
  useCase: string;
  radius: string;
  fontHeading: string;
  borderWidth: string;
  focusRingWidth: string;
  cardTopBar: string;
  buttonTransform: "none" | "uppercase";
  buttonTracking: string;
  ornament: "none" | "stripe" | "kawung" | "double-gold";
}

export const GOV_DEGREES: GovDegreeSpec[] = [
  {
    id: "modern",
    level: 0,
    percent: 0,
    label: "Modern App",
    shortLabel: "Modern",
    tagline: "Pure contemporary shadcn/ui minimalism — soft corners, hairline 1px borders, sans headings.",
    useCase: "Startups, SaaS products, fintech, developer tools.",
    radius: "0.625rem",
    fontHeading: '"Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif',
    borderWidth: "1px",
    focusRingWidth: "2px",
    cardTopBar: "0px",
    buttonTransform: "none",
    buttonTracking: "0em",
    ornament: "none",
  },
  {
    id: "civic",
    level: 1,
    percent: 35,
    label: "Civic Digital",
    shortLabel: "Civic",
    tagline: "Modern digital public service (INA Digital / JAKI / GOV.UK) — crisp 6px radius, 3px institutional top bar, high-visibility SPBE focus ring.",
    useCase: "Citizen-facing digital apps, SatuSehat, OSS, regional super-apps.",
    radius: "0.375rem",
    fontHeading: '"Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif',
    borderWidth: "1.5px",
    focusRingWidth: "3px",
    cardTopBar: "3px",
    buttonTransform: "none",
    buttonTracking: "0.01em",
    ornament: "stripe",
  },
  {
    id: "birokrasi",
    level: 2,
    percent: 70,
    label: "Birokrasi SPBE",
    shortLabel: "Birokrasi",
    tagline: "Authoritative .go.id Ministry & Pemda portal — architectural 3px corners, tinted card headers, structured tables, subtle Kawung batik texture.",
    useCase: "Official K/L/P/D portals, SIASN, e-Office, PPID, JDIH, internal dashboards.",
    radius: "0.1875rem",
    fontHeading: '"Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif',
    borderWidth: "1.5px",
    focusRingWidth: "3px",
    cardTopBar: "4px",
    buttonTransform: "none",
    buttonTracking: "0.02em",
    ornament: "kawung",
  },
  {
    id: "protokoler",
    level: 3,
    percent: 100,
    label: "Protokoler Kenegaraan",
    shortLabel: "Protokoler",
    tagline: "Formal Indonesian state & diplomatic ceremonial register — 0px sharp corners, editorial Serif headings, double-rule gold framing, warm parchment card surfaces.",
    useCase: "State ceremonial portals, diplomatic protocols, official SK/Perda documents, judicial & archival sites.",
    radius: "0rem",
    fontHeading: '"Newsreader", "Georgia", "Times New Roman", serif',
    borderWidth: "2px",
    focusRingWidth: "3px",
    cardTopBar: "5px",
    buttonTransform: "uppercase",
    buttonTracking: "0.07em",
    ornament: "double-gold",
  },
];

export const GOV_DEGREES_BY_ID: Record<GovDegree, GovDegreeSpec> = Object.fromEntries(
  GOV_DEGREES.map((g) => [g.id, g])
) as Record<GovDegree, GovDegreeSpec>;

export const DEFAULT_GOV_DEGREE: GovDegree = "civic";

export function isGovDegree(value: string | null | undefined): value is GovDegree {
  return value === "modern" || value === "civic" || value === "birokrasi" || value === "protokoler";
}

export function emitGovDegreeCss(degree?: GovDegree): string {
  const list = degree ? [GOV_DEGREES_BY_ID[degree]] : GOV_DEGREES;

  const blocks = list.map((spec) => {
    const sel = `[data-ragam-gov="${spec.id}"]`;
    const baseVars = `${sel} {
  --radius: ${spec.radius};
  --ragam-font-heading: ${spec.fontHeading};
  --ragam-border-w: ${spec.borderWidth};
  --ragam-focus-w: ${spec.focusRingWidth};
  --ragam-card-top-bar: ${spec.cardTopBar};
  --ragam-btn-transform: ${spec.buttonTransform};
  --ragam-btn-tracking: ${spec.buttonTracking};
}`;

    if (spec.id === "modern") {
      return `/* Gov Degree 0% — ${spec.label} */\n${baseVars}`;
    }

    if (spec.id === "civic") {
      return `/* Gov Degree 35% — ${spec.label} */
${baseVars}
${sel} [data-slot="card"] {
  border-width: var(--ragam-border-w);
  border-top: 3px solid var(--primary);
}
${sel} [data-slot="button"][data-variant="default"] {
  box-shadow: inset 0 -2px 0 color-mix(in oklab, black 18%, transparent);
}
${sel} [data-slot="input"]:focus-visible,
${sel} [data-slot="select"]:focus-visible,
${sel} [data-slot="button"]:focus-visible {
  outline: 3px solid color-mix(in oklab, var(--ring) 45%, transparent);
  outline-offset: 1px;
}`;
    }

    if (spec.id === "birokrasi") {
      return `/* Gov Degree 70% — ${spec.label} */
${baseVars}
${sel} [data-slot="card"] {
  border-width: var(--ragam-border-w);
  border-top: 4px solid var(--primary);
  box-shadow: inset 0 1px 0 var(--ragam-accent-strip), 0 1px 2px color-mix(in oklab, black 6%, transparent);
}
${sel} [data-slot="card-header"] {
  background-color: color-mix(in oklab, var(--secondary) 55%, var(--card));
  border-bottom: 1px solid var(--border);
  margin-bottom: 0.75rem;
}
${sel} [data-slot="card-title"] {
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.8125rem;
}
${sel} [data-slot="button"] {
  letter-spacing: var(--ragam-btn-tracking);
  font-weight: 600;
}
${sel} [data-slot="button"][data-variant="default"] {
  border-bottom: 2px solid color-mix(in oklab, var(--ragam-accent-strip) 70%, black);
}
${sel} [data-slot="badge"] {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: 2px;
}
${sel} table thead {
  background-color: color-mix(in oklab, var(--secondary) 75%, var(--muted));
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.6875rem;
}
${sel} table tbody tr:nth-child(even) {
  background-color: color-mix(in oklab, var(--muted) 45%, transparent);
}`;
    }

    // protokoler (100%)
    return `/* Gov Degree 100% — ${spec.label} */
${baseVars}
${sel} {
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
${sel} h1,
${sel} h2,
${sel} h3,
${sel} [data-slot="card-title"] {
  font-family: var(--ragam-font-heading);
}
${sel} [data-slot="card"] {
  border-radius: 0px;
  background-color: color-mix(in oklab, var(--card) 96%, oklch(0.84 0.12 85));
  border: 1px solid color-mix(in oklab, var(--foreground) 24%, var(--border));
  border-top: 4px double var(--ragam-kop-border);
  outline: 1px solid color-mix(in oklab, var(--ragam-gold) 38%, transparent);
  outline-offset: -5px;
}
.dark${sel} [data-slot="card"],
.dark ${sel} [data-slot="card"] {
  background-color: color-mix(in oklab, var(--card) 94%, oklch(0.32 0.04 85));
}
${sel} [data-slot="card-header"] {
  border-bottom: 3px double color-mix(in oklab, var(--foreground) 22%, var(--border));
  margin-bottom: 0.75rem;
}
${sel} [data-slot="button"] {
  border-radius: 0px;
  text-transform: uppercase;
  letter-spacing: var(--ragam-btn-tracking);
  font-size: 0.75rem;
  font-weight: 700;
}
${sel} [data-slot="button"][data-variant="default"] {
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--ragam-gold) 45%, transparent);
}
${sel} [data-slot="input"],
${sel} [data-slot="select"],
${sel} [data-slot="badge"] {
  border-radius: 0px;
}
${sel} [data-slot="badge"] {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border: 1px solid color-mix(in oklab, var(--ragam-gold) 40%, var(--border));
}
${sel} table {
  border-collapse: collapse;
}
${sel} table thead {
  border-bottom: 3px double var(--foreground);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-family: var(--ragam-font-heading);
}`;
  });

  return [
    "/* ragam/ui Gov Register Degrees (0% Modern -> 35% Civic -> 70% Birokrasi -> 100% Protokoler) */",
    ...blocks,
    `/* SPBE Accessibility Scale, High Contrast & A4 Official Print Rules */
[data-ragam-scale="115"] { font-size: 112.5%; }
[data-ragam-scale="130"] { font-size: 122%; }
[data-ragam-motion="reduce"] *,
[data-ragam-motion="reduce"] *::before,
[data-ragam-motion="reduce"] *::after {
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}
@media print {
  @page { size: A4; margin: 18mm; }
  body { background: #ffffff !important; color: #000000 !important; }
  .ragam-print-surface { box-shadow: none !important; border-color: #000000 !important; break-inside: avoid; }
}`,
  ].join("\n\n");
}
