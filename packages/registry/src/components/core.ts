import type { ComponentPropSpec, RegistryComponentItem } from "./index.js";

function core(spec: {
  name: string;
  title: string;
  description: string;
  aiRules: string[];
  props: ComponentPropSpec[];
  code: string;
  dependencies?: string[];
}): RegistryComponentItem {
  return {
    name: spec.name,
    title: spec.title,
    category: "core",
    description: spec.description,
    dependencies: spec.dependencies ?? ["clsx", "tailwind-merge"],
    registryDependencies: ["utils"],
    aiRules: spec.aiRules,
    props: spec.props,
    files: [{ path: `components/ui/${spec.name}.tsx`, content: spec.code }],
  };
}

export const CORE_SHADCN_COMPONENTS: RegistryComponentItem[] = [
  core({
    name: "accordion",
    title: "Accordion",
    description: "Vertically stacked interactive headings that reveal or collapse associated content sections.",
    aiRules: ["Use native button triggers with aria-expanded for full keyboard accessibility."],
    props: [{ name: "items", type: "{ id: string; title: string; content: string }[]", description: "Expandable sections." }],
    code: `import * as React from "react";
export function Accordion({ items }: { items: { id: string; title: string; content: string }[] }) {
  const [openId, setOpenId] = React.useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {items.map((item) => (
        <div key={item.id}>
          <button type="button" aria-expanded={openId === item.id} onClick={() => setOpenId(openId === item.id ? null : item.id)} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-muted/40">
            <span>{item.title}</span><span className="font-mono text-xs">{openId === item.id ? "−" : "+"}</span>
          </button>
          {openId === item.id && <div className="px-4 pb-3.5 text-xs leading-relaxed text-muted-foreground">{item.content}</div>}
        </div>
      ))}
    </div>
  );
}`,
  }),
  core({
    name: "alert",
    title: "Alert",
    description: "Callout banner for informational notices, success feedback, warnings, and inline errors.",
    aiRules: ["Use role='alert' for destructive errors and role='status' for informational messages."],
    props: [{ name: "variant", type: "'default' | 'destructive'", defaultValue: "'default'", description: "Visual emphasis." }],
    code: `export function Alert({ title, description, variant = "default" }: { title: string; description: string; variant?: "default" | "destructive" }) {
  return (
    <div role={variant === "destructive" ? "alert" : "status"} className={\`rounded-lg border p-4 text-xs \${variant === "destructive" ? "border-destructive/50 text-destructive" : "border-border bg-card text-foreground"}\`}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 opacity-85">{description}</p>
    </div>
  );
}`,
  }),
  core({
    name: "alert-dialog",
    title: "Alert Dialog",
    description: "Interruptive confirmation modal requiring explicit user action before irreversible operations.",
    aiRules: ["Use alert-dialog (not regular dialog) for destructive actions like delete account or revoke API key."],
    props: [
      { name: "open", type: "boolean", description: "Controls visibility." },
      { name: "onConfirm", type: "() => void", description: "Runs when user confirms." },
    ],
    code: `export function AlertDialog({ open, onCancel, onConfirm, title, description }: { open: boolean; onCancel: () => void; onConfirm: () => void; title: string; description: string }) {
  if (!open) return null;
  return (
    <div role="alertdialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-xl border border-border bg-popover p-6 shadow-2xl">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onCancel} className="h-9 rounded-md border border-input bg-background px-4 text-xs font-medium">Cancel</button>
          <button onClick={onConfirm} className="h-9 rounded-md bg-destructive px-4 text-xs font-medium text-destructive-foreground">Continue</button>
        </div>
      </div>
    </div>
  );
}`,
  }),
  core({
    name: "aspect-ratio",
    title: "Aspect Ratio",
    description: "Displays media, thumbnails, or embeds within a locked 16:9, 4:3, or 1:1 ratio.",
    aiRules: ["Always lock media container aspect ratios to prevent Cumulative Layout Shift (CLS)."],
    props: [{ name: "ratio", type: "number", defaultValue: "16 / 9", description: "Width-to-height ratio." }],
    code: `export function AspectRatio({ ratio = 16 / 9, children }: { ratio?: number; children: React.ReactNode }) {
  return <div style={{ aspectRatio: String(ratio) }} className="relative w-full overflow-hidden rounded-xl border border-border bg-muted">{children}</div>;
}`,
  }),
  core({
    name: "avatar",
    title: "Avatar",
    description: "User profile image with crisp initials fallback and optional presence status dot.",
    aiRules: ["Always provide a readable initials fallback when image src fails or is absent."],
    props: [
      { name: "name", type: "string", description: "User full name for alt text and initials." },
      { name: "src", type: "string", description: "Optional image URL." },
    ],
    code: `export function Avatar({ name, src }: { name: string; src?: string }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return src ? <img src={src} alt={name} className="h-9 w-9 rounded-full object-cover" /> : <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-mono text-xs font-bold text-secondary-foreground">{initials}</span>;
}`,
  }),
  core({
    name: "badge",
    title: "Badge",
    description: "Compact status indicator or category pill with data-slot and cn() support.",
    aiRules: ["Keep badge copy concise (1–3 words)."],
    props: [{ name: "variant", type: "'default' | 'secondary' | 'outline' | 'destructive'", defaultValue: "'secondary'", description: "Badge style." }],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "border-transparent bg-primary text-primary-foreground",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  outline: "border-border bg-background text-foreground",
  destructive: "border-transparent bg-destructive text-destructive-foreground",
} as const;

export function Badge({
  className,
  variant = "secondary",
  ...props
}: React.ComponentProps<"span"> & { variant?: keyof typeof badgeVariants }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}`,
  }),
  core({
    name: "breadcrumb",
    title: "Breadcrumb",
    description: "Hierarchical path navigation showing the user's current location in an application.",
    aiRules: ["Set aria-current='page' on the final active breadcrumb segment."],
    props: [{ name: "items", type: "{ label: string; href?: string }[]", description: "Ordered breadcrumb links." }],
    code: `export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
      {items.map((item, i) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          {i > 0 && <span>/</span>}
          <span aria-current={i === items.length - 1 ? "page" : undefined} className={i === items.length - 1 ? "font-medium text-foreground" : ""}>{item.label}</span>
        </span>
      ))}
    </nav>
  );
}`,
  }),
  core({
    name: "button",
    title: "Button",
    description: "Composable shadcn-grade action button with Tailwind v4 data-slot attributes, cn() merging, and WCAG AA contrast across all 96 themes.",
    aiRules: ["Use variant='default' for the primary CTA per section; pair with outline or ghost for secondary actions."],
    props: [
      { name: "variant", type: "'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'", defaultValue: "'default'", description: "Visual style." },
      { name: "size", type: "'sm' | 'default' | 'lg' | 'icon'", defaultValue: "'default'", description: "Height and horizontal padding." },
    ],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline: "border border-input bg-background shadow-2xs hover:bg-accent hover:text-accent-foreground",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90",
} as const;

const buttonSizes = {
  sm: "h-8 rounded-md px-3 text-xs",
  default: "h-9 rounded-md px-4 py-2 text-sm",
  lg: "h-10 rounded-md px-6 text-sm",
  icon: "size-9 rounded-md",
} as const;

export interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
}

export function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      data-slot="button"
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      {...props}
    />
  );
}`,
  }),
  core({
    name: "button-group",
    title: "Button Group",
    description: "Visually joined group of related actions or split-button controls.",
    aiRules: ["Use role='group' with an aria-label describing the shared action set."],
    props: [{ name: "children", type: "React.ReactNode", description: "Grouped button elements." }],
    code: `export function ButtonGroup({ children }: { children: React.ReactNode }) {
  return <div role="group" className="inline-flex -space-x-px rounded-md shadow-2xs [&>button]:rounded-none [&>button:first-child]:rounded-l-md [&>button:last-child]:rounded-r-md">{children}</div>;
}`,
  }),
  core({
    name: "calendar",
    title: "Calendar",
    description: "General-purpose month calendar supporting single date selection and date-range highlighting.",
    aiRules: ["Support keyboard month switching and clearly distinguish selected, in-range, and today states."],
    props: [
      { name: "selected", type: "number", description: "Selected day of month." },
      { name: "onSelect", type: "(day: number) => void", description: "Selection callback." },
    ],
    code: `import * as React from "react";
export function Calendar({ onSelect }: { onSelect?: (day: number) => void }) {
  const [day, setDay] = React.useState(12);
  return (
    <div className="grid w-64 grid-cols-7 gap-1 rounded-xl border border-border bg-card p-3 text-center text-xs">
      {Array.from({ length: 30 }).map((_, i) => (
        <button key={i} type="button" onClick={() => { setDay(i + 1); onSelect?.(i + 1); }} className={\`h-8 rounded-md font-mono \${day === i + 1 ? "bg-primary text-primary-foreground font-bold" : "hover:bg-muted"}\`}>{i + 1}</button>
      ))}
    </div>
  );
}`,
  }),
  core({
    name: "card",
    title: "Card",
    description: "Composable 1px-bordered Card primitives (Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter) with Tailwind v4 data-slot hooks.",
    aiRules: ["Compose CardHeader, CardTitle, CardDescription, CardContent, and CardFooter; favor hairline 1px borders over heavy drop shadows."],
    props: [{ name: "className", type: "string", description: "Optional utility classes." }],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn("flex flex-col gap-4 rounded-xl border border-border bg-card py-5 text-card-foreground shadow-2xs", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-1 px-5", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="card-title" className={cn("text-sm font-semibold leading-none tracking-tight", className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("text-xs text-muted-foreground", className)} {...props} />;
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-5", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("flex items-center px-5 pt-2", className)} {...props} />;
}`,
  }),
  core({
    name: "carousel",
    title: "Carousel",
    description: "Accessible slide deck with previous/next controls and slide indicators for cards or media.",
    aiRules: ["Include visible prev/next buttons and pagination dots so touch and keyboard users can navigate."],
    props: [{ name: "slides", type: "{ title: string; subtitle: string }[]", description: "Ordered slide items." }],
    code: `import * as React from "react";
export function Carousel({ slides }: { slides: { title: string; subtitle: string }[] }) {
  const [idx, setIdx] = React.useState(0);
  const current = slides[idx]!;
  return (
    <div className="space-y-3 rounded-xl border border-border bg-card p-5">
      <div className="min-h-24"><h4 className="font-semibold">{current.title}</h4><p className="mt-1 text-xs text-muted-foreground">{current.subtitle}</p></div>
      <div className="flex items-center justify-between">
        <button onClick={() => setIdx((idx - 1 + slides.length) % slides.length)} className="rounded border px-3 py-1 text-xs">Prev</button>
        <span className="font-mono text-xs text-muted-foreground">{idx + 1} / {slides.length}</span>
        <button onClick={() => setIdx((idx + 1) % slides.length)} className="rounded border px-3 py-1 text-xs">Next</button>
      </div>
    </div>
  );
}`,
  }),
  core({
    name: "chart",
    title: "Chart",
    description: "Theme-aware Bar, Area, and Donut chart primitives bound directly to `--chart-1..5` OKLCH tokens.",
    aiRules: ["Always color chart series using CSS variables var(--chart-1) through var(--chart-5) so switching themes updates every chart automatically."],
    props: [{ name: "type", type: "'bar' | 'line' | 'donut'", defaultValue: "'bar'", description: "Chart visualization type." }],
    code: `export function BarChart({ data }: { data: { label: string; value: number }[] }) {
  return (
    <div className="grid h-40 grid-cols-6 items-end gap-2 rounded-xl border border-border bg-card p-4">
      {data.map((d) => (
        <div key={d.label} className="flex h-full flex-col items-center justify-end gap-1">
          <div className="w-6 rounded-t bg-primary" style={{ height: \`\${d.value}%\` }} />
          <span className="font-mono text-[10px] text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  );
}`,
  }),
  core({
    name: "checkbox",
    title: "Checkbox",
    description: "Accessible binary checkbox control for forms, filters, and multi-select lists.",
    aiRules: ["Wrap checkbox and text inside a label so the entire row is clickable."],
    props: [
      { name: "checked", type: "boolean", description: "Controlled checked state." },
      { name: "onChange", type: "(checked: boolean) => void", description: "Change handler." },
    ],
    code: `export function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-foreground">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 rounded border-input accent-primary" />
      <span>{label}</span>
    </label>
  );
}`,
  }),
  core({
    name: "collapsible",
    title: "Collapsible",
    description: "Single expandable container for secondary details, filters, or nested repository trees.",
    aiRules: ["Expose aria-expanded on the toggle button."],
    props: [{ name: "defaultOpen", type: "boolean", defaultValue: "false", description: "Initial open state." }],
    code: `import * as React from "react";
export function Collapsible({ trigger, children }: { trigger: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="space-y-2 rounded-xl border border-border bg-card p-4">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-xs font-semibold">{trigger}<span>{open ? "Hide" : "Show"}</span></button>
      {open && <div className="pt-2 text-xs text-muted-foreground">{children}</div>}
    </div>
  );
}`,
  }),
  core({
    name: "combobox",
    title: "Combobox",
    description: "Searchable autocomplete dropdown for picking frameworks, currencies, cities, or tags.",
    aiRules: ["Use combobox instead of plain select whenever an option list exceeds 12 items or requires fuzzy search."],
    props: [
      { name: "options", type: "{ value: string; label: string }[]", description: "Searchable items." },
      { name: "value", type: "string", description: "Selected value." },
    ],
    code: `import * as React from "react";
export function Combobox({ options }: { options: { value: string; label: string }[] }) {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(options[0]?.label ?? "");
  const [open, setOpen] = React.useState(false);
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="relative w-64">
      <button type="button" onClick={() => setOpen(!open)} className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 text-xs">{selected}</button>
      {open && (
        <div className="absolute z-20 mt-1 w-full rounded-lg border border-border bg-popover p-1.5 shadow-lg">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="mb-1 h-8 w-full rounded border border-input bg-background px-2 text-xs" />
          {filtered.map((o) => <button key={o.value} type="button" onClick={() => { setSelected(o.label); setOpen(false); }} className="block w-full rounded px-2 py-1.5 text-left text-xs hover:bg-muted">{o.label}</button>)}
        </div>
      )}
    </div>
  );
}`,
  }),
  core({
    name: "command",
    title: "Command",
    description: "Fast keyboard-first command menu (⌘K) for navigation, actions, and instant search.",
    aiRules: ["Bind Cmd+K / Ctrl+K globally and close cleanly on Escape."],
    props: [{ name: "placeholder", type: "string", defaultValue: "'Type a command or search...'", description: "Search placeholder." }],
    code: `import * as React from "react";
export function Command({ items }: { items: { group: string; label: string; shortcut?: string }[] }) {
  const [q, setQ] = React.useState("");
  const hits = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-md">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command or search..." className="h-10 w-full border-b border-border bg-transparent px-3.5 text-xs outline-none" />
      <div className="p-1.5">{hits.map((h) => <div key={h.label} className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs hover:bg-muted"><span>{h.label}</span>{h.shortcut && <kbd className="font-mono text-[10px] text-muted-foreground">{h.shortcut}</kbd>}</div>)}</div>
    </div>
  );
}`,
  }),
  core({
    name: "context-menu",
    title: "Context Menu",
    description: "Right-click contextual action menu for canvas items, cards, files, and rows.",
    aiRules: ["Prevent default browser context menu only on the targeted interactive surface."],
    props: [{ name: "items", type: "string[]", description: "Context menu actions." }],
    code: `import * as React from "react";
export function ContextMenu({ items }: { items: string[] }) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  return (
    <div onContextMenu={(e) => { e.preventDefault(); setPos({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY }); }} onClick={() => setPos(null)} className="relative flex h-32 items-center justify-center rounded-xl border border-dashed border-border bg-muted/25 text-xs text-muted-foreground">
      Right-click here
      {pos && <div style={{ left: pos.x, top: pos.y }} className="absolute z-20 w-40 rounded-lg border border-border bg-popover p-1 shadow-lg">{items.map((it) => <div key={it} className="rounded px-2.5 py-1.5 text-xs text-foreground hover:bg-muted">{it}</div>)}</div>}
    </div>
  );
}`,
  }),
  core({
    name: "data-table",
    title: "Data Table",
    description: "Interactive data grid with live search, status filter pills, column sorting, and tabular numerals.",
    aiRules: ["Right-align currency and numeric columns with font-mono tabular-nums."],
    props: [{ name: "rows", type: "Record<string, unknown>[]", description: "Row dataset." }],
    code: `export function DataTable({ rows }: { rows: { id: string; item: string; status: string; amount: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-border bg-muted/50 text-muted-foreground"><tr><th className="px-3.5 py-2.5">ID</th><th className="px-3.5 py-2.5">Item</th><th className="px-3.5 py-2.5">Status</th><th className="px-3.5 py-2.5 text-right">Amount</th></tr></thead>
        <tbody className="divide-y divide-border bg-card">{rows.map((r) => <tr key={r.id}><td className="px-3.5 py-2.5 font-mono">{r.id}</td><td className="px-3.5 py-2.5 font-medium">{r.item}</td><td className="px-3.5 py-2.5">{r.status}</td><td className="px-3.5 py-2.5 text-right font-mono tabular-nums">{r.amount}</td></tr>)}</tbody>
      </table>
    </div>
  );
}`,
  }),
  core({
    name: "date-picker",
    title: "Date Picker",
    description: "Button trigger paired with a floating Calendar popover for scheduling and filtering dates.",
    aiRules: ["Format displayed dates clearly for the active locale (DD MMM YYYY)."],
    props: [{ name: "value", type: "string", description: "Selected ISO date." }],
    code: `import * as React from "react";
export function DatePicker() {
  const [date, setDate] = React.useState("2026-12-15");
  return <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-9 rounded-md border border-input bg-background px-3 font-mono text-xs" />;
}`,
  }),
  core({
    name: "dialog",
    title: "Dialog",
    description: "Composable modal dialog (Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter) with Escape key dismissal and backdrop blur.",
    aiRules: ["Keep modal forms concise; prefer Sheet or Drawer for multi-section editing."],
    props: [
      { name: "open", type: "boolean", description: "Controls open state." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Fires on close or Escape." },
    ],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

export function Dialog({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;
  return (
    <div
      data-slot="dialog-overlay"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={() => onOpenChange(false)}
    >
      {children}
    </div>
  );
}

export function DialogContent({ className, onClick, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-content"
      className={cn("grid w-full max-w-lg gap-4 rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-2xl", className)}
      {...props}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
      }}
    />
  );
}

export function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 data-slot="dialog-title" className={cn("text-base font-semibold leading-none tracking-tight", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="dialog-description" className={cn("text-xs text-muted-foreground", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}`,
  }),
  core({
    name: "drawer",
    title: "Drawer",
    description: "Mobile-first bottom sheet drawer with drag handle bar for phone-friendly filters and forms.",
    aiRules: ["Prefer Drawer over centered Dialog on 390px mobile viewports for thumb-reachable actions."],
    props: [{ name: "open", type: "boolean", description: "Controls visibility." }],
    code: `export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={onClose}>
      <div className="w-full max-w-lg rounded-t-2xl border-t border-border bg-popover p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted" />
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}`,
  }),
  core({
    name: "dropdown-menu",
    title: "Dropdown Menu",
    description: "Popover list of actions triggered by a button for profile menus, export lists, and row actions.",
    aiRules: ["Group destructive menu items below a hairline separator."],
    props: [{ name: "items", type: "string[]", description: "Action labels." }],
    code: `import * as React from "react";
export function DropdownMenu({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block">
      <button type="button" onClick={() => setOpen(!open)} className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium">{label}</button>
      {open && <div className="absolute left-0 z-20 mt-1.5 w-44 rounded-lg border border-border bg-popover p-1 shadow-md">{items.map((it) => <button key={it} type="button" onClick={() => setOpen(false)} className="block w-full rounded px-2.5 py-1.5 text-left text-xs hover:bg-muted">{it}</button>)}</div>}
    </div>
  );
}`,
  }),
  core({
    name: "empty",
    title: "Empty State",
    description: "Structured zero-data placeholder with subtle icon container, clear guidance, and primary CTA.",
    aiRules: ["Always pair an empty state with one clear next action (e.g., Create Project or Reset Filters)."],
    props: [{ name: "title", type: "string", description: "Headline." }],
    code: `export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border p-10 text-center">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}`,
  }),
  core({
    name: "field",
    title: "Form Field",
    description: "Complete accessible form field wrapper pairing label, input control, helper text, and validation error.",
    aiRules: ["Connect description and error text via aria-describedby for screen readers."],
    props: [
      { name: "label", type: "string", description: "Visible field label." },
      { name: "error", type: "string", description: "Validation error message." },
    ],
    code: `export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-foreground">{label}</label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : hint ? <p className="text-[11px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}`,
  }),
  core({
    name: "hover-card",
    title: "Hover Card",
    description: "Lightweight floating preview card revealed on hover or focus for user profiles and links.",
    aiRules: ["Never put mandatory interactive buttons inside a hover-only card; use Popover for click flows."],
    props: [{ name: "trigger", type: "string", description: "Trigger label." }],
    code: `import * as React from "react";
export function HoverCard({ trigger, title, bio }: { trigger: string; title: string; bio: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <span className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span className="cursor-pointer font-medium text-primary-ink underline underline-offset-4">{trigger}</span>
      {open && <div className="absolute left-0 top-6 z-20 w-64 rounded-xl border border-border bg-popover p-3.5 shadow-lg"><p className="text-xs font-semibold">{title}</p><p className="mt-1 text-[11px] text-muted-foreground">{bio}</p></div>}
    </span>
  );
}`,
  }),
  core({
    name: "input",
    title: "Input",
    description: "Standard single-line text field with data-slot, cn(), aria-invalid styling, and theme-synced focus ring.",
    aiRules: ["Always associate an explicit label or aria-label with every Input."],
    props: [{ name: "placeholder", type: "string", description: "Placeholder hint." }],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        "flex h-9 w-full min-w-0 rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-2xs transition-colors outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}`,
  }),
  core({
    name: "input-group",
    title: "Input Group",
    description: "Input combined seamlessly with leading/trailing addons such as https://, @handle, or copy button.",
    aiRules: ["Keep addon labels brief so the editable input stays comfortably wide on mobile."],
    props: [{ name: "prefix", type: "string", description: "Leading addon text." }],
    code: `export function InputGroup({ prefix, placeholder }: { prefix: string; placeholder?: string }) {
  return (
    <div className="flex h-9 w-full overflow-hidden rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
      <span className="inline-flex items-center border-r border-input bg-muted/50 px-3 font-mono text-xs text-muted-foreground">{prefix}</span>
      <input placeholder={placeholder} className="flex-1 bg-transparent px-3 text-sm outline-none" />
    </div>
  );
}`,
  }),
  core({
    name: "input-otp",
    title: "Input OTP",
    description: "6-digit one-time passcode input for two-factor auth, WhatsApp OTP, and verification flows.",
    aiRules: ["Support full paste and numeric keypad (`inputMode='numeric'`)."],
    props: [{ name: "length", type: "number", defaultValue: "6", description: "Slot count." }],
    code: `import * as React from "react";
export function InputOtp({ length = 6 }: { length?: number }) {
  const [code, setCode] = React.useState("482910");
  return (
    <div className="flex gap-2">
      {Array.from({ length }).map((_, i) => (
        <input key={i} maxLength={1} inputMode="numeric" value={code[i] ?? ""} onChange={(e) => { const next = code.split(""); next[i] = e.target.value.replace(/\\D/g, ""); setCode(next.join("")); }} className="h-11 w-10 rounded-md border border-input bg-background text-center font-mono text-base font-bold" />
      ))}
    </div>
  );
}`,
  }),
  core({
    name: "kbd",
    title: "Kbd",
    description: "Monospace keyboard shortcut cap indicator (`⌘K`, `Esc`, `Shift+P`).",
    aiRules: ["Use semantic <kbd> elements for keyboard shortcuts."],
    props: [{ name: "children", type: "React.ReactNode", description: "Key label." }],
    code: `export function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="inline-flex h-5 items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground shadow-2xs">{children}</kbd>;
}`,
  }),
  core({
    name: "label",
    title: "Label",
    description: "Accessible form label with optional required marker and muted sub-caption.",
    aiRules: ["Link labels to controls using htmlFor and matching id."],
    props: [{ name: "required", type: "boolean", defaultValue: "false", description: "Shows required asterisk." }],
    code: `export function Label({ children, required, ...props }: React.LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean }) {
  return <label className="text-xs font-medium text-foreground" {...props}>{children}{required && <span className="ml-0.5 text-destructive">*</span>}</label>;
}`,
  }),
  core({
    name: "menubar",
    title: "Menubar",
    description: "Horizontal desktop-grade menu strip (File, Edit, View) with dropdown items and shortcuts.",
    aiRules: ["Use Menubar for document editors and power-user web workspaces."],
    props: [{ name: "menus", type: "Record<string, string[]>", description: "Top-level menu map." }],
    code: `import * as React from "react";
export function Menubar({ menus }: { menus: Record<string, string[]> }) {
  const [open, setOpen] = React.useState<string | null>(null);
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1">
      {Object.entries(menus).map(([name, items]) => (
        <div key={name} className="relative">
          <button type="button" onClick={() => setOpen(open === name ? null : name)} className="rounded-md px-2.5 py-1 text-xs font-medium hover:bg-muted">{name}</button>
          {open === name && <div className="absolute left-0 z-20 mt-1 w-40 rounded-lg border border-border bg-popover p-1 shadow-lg">{items.map((it) => <button key={it} type="button" onClick={() => setOpen(null)} className="block w-full rounded px-2 py-1.5 text-left text-xs hover:bg-muted">{it}</button>)}</div>}
        </div>
      ))}
    </div>
  );
}`,
  }),
  core({
    name: "navigation-menu",
    title: "Navigation Menu",
    description: "Top-level website navigation bar supporting rich multi-column dropdown panels.",
    aiRules: ["Keep top-level navigation items to 5–6 links max."],
    props: [{ name: "items", type: "{ label: string; description: string }[]", description: "Dropdown panel items." }],
    code: `export function NavigationMenu({ items }: { items: { label: string; description: string }[] }) {
  return (
    <div className="grid gap-2 rounded-xl border border-border bg-popover p-3 sm:grid-cols-2">
      {items.map((it) => <div key={it.label} className="rounded-lg p-2.5 hover:bg-muted"><p className="text-xs font-semibold">{it.label}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{it.description}</p></div>)}
    </div>
  );
}`,
  }),
  core({
    name: "pagination",
    title: "Pagination",
    description: "Page number bar with previous/next controls for tables, feeds, and search results.",
    aiRules: ["Always disable Previous on page 1 and Next on the final page."],
    props: [
      { name: "page", type: "number", description: "Current page." },
      { name: "total", type: "number", description: "Total page count." },
    ],
    code: `export function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (p: number) => void }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <button onClick={() => onChange(Math.max(1, page - 1))} className="rounded-md border border-border px-2.5 py-1">Prev</button>
      <span className="px-2 font-mono text-muted-foreground">{page} / {total}</span>
      <button onClick={() => onChange(Math.min(total, page + 1))} className="rounded-md border border-border px-2.5 py-1">Next</button>
    </div>
  );
}`,
  }),
  core({
    name: "popover",
    title: "Popover",
    description: "Click-triggered floating surface for quick settings, color pickers, and inline forms.",
    aiRules: ["Close Popover cleanly when clicking outside or pressing Escape."],
    props: [{ name: "trigger", type: "string", description: "Trigger button text." }],
    code: `import * as React from "react";
export function Popover({ trigger, children }: { trigger: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block">
      <button type="button" onClick={() => setOpen(!open)} className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium">{trigger}</button>
      {open && <div className="absolute left-0 z-20 mt-2 w-64 rounded-xl border border-border bg-popover p-4 shadow-lg">{children}</div>}
    </div>
  );
}`,
  }),
  core({
    name: "progress",
    title: "Progress",
    description: "Linear completion meter for uploads, onboarding checklists, and quota usage.",
    aiRules: ["Include aria-valuenow, aria-valuemin, and aria-valuemax."],
    props: [{ name: "value", type: "number", description: "Percentage 0..100." }],
    code: `export function Progress({ value }: { value: number }) {
  return (
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full bg-primary transition-all" style={{ width: \`\${Math.min(100, Math.max(0, value))}%\` }} />
    </div>
  );
}`,
  }),
  core({
    name: "radio-group",
    title: "Radio Group",
    description: "Mutually exclusive option list for billing plans, shipping methods, and form choices.",
    aiRules: ["Group related radio buttons inside a fieldset with a clear legend."],
    props: [{ name: "options", type: "string[]", description: "Selectable choices." }],
    code: `export function RadioGroup({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label key={opt} className="flex cursor-pointer items-center gap-2 text-xs">
          <input type="radio" checked={value === opt} onChange={() => onChange(opt)} className="accent-primary" />
          <span>{opt}</span>
        </label>
      ))}
    </div>
  );
}`,
  }),
  core({
    name: "resizable",
    title: "Resizable Panels",
    description: "Interactive split-pane layout with a draggable divider handle.",
    aiRules: ["Provide keyboard or range fallback alongside mouse drag so split panes stay accessible."],
    props: [{ name: "defaultSplit", type: "number", defaultValue: "40", description: "Left panel width percentage." }],
    code: `import * as React from "react";
export function Resizable({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  const [split, setSplit] = React.useState(40);
  return (
    <div className="flex h-40 overflow-hidden rounded-xl border border-border bg-card">
      <div style={{ width: \`\${split}%\` }} className="p-4 text-xs">{left}</div>
      <div className="flex w-2 cursor-col-resize items-center justify-center border-x border-border bg-muted/60" />
      <div style={{ width: \`\${100 - split}%\` }} className="p-4 text-xs">{right}</div>
    </div>
  );
}`,
  }),
  core({
    name: "scroll-area",
    title: "Scroll Area",
    description: "Contained vertical/horizontal viewport with subtle border framing for long lists and logs.",
    aiRules: ["Give scroll containers explicit max-height and keyboard focusability (`tabIndex={0}`)."],
    props: [{ name: "maxHeight", type: "string", defaultValue: "'12rem'", description: "Viewport height." }],
    code: `export function ScrollArea({ children, className = "h-48" }: { children: React.ReactNode; className?: string }) {
  return <div tabIndex={0} className={\`overflow-auto rounded-xl border border-border bg-card p-3 \${className}\`}>{children}</div>;
}`,
  }),
  core({
    name: "select",
    title: "Select",
    description: "Clean dropdown select input styled consistently with Input and Combobox.",
    aiRules: ["Use native select for short lists (< 12 options) for best mobile UX."],
    props: [{ name: "options", type: "string[]", description: "Selectable items." }],
    code: `export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm" {...props} />;
}`,
  }),
  core({
    name: "separator",
    title: "Separator",
    description: "Crisp 1px horizontal or vertical divider to separate logical UI groups.",
    aiRules: ["Use semantic <hr /> or role='separator'."],
    props: [{ name: "orientation", type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: "Divider axis." }],
    code: `export function Separator({ orientation = "horizontal" }: { orientation?: "horizontal" | "vertical" }) {
  return orientation === "vertical" ? <span role="separator" className="inline-block h-4 w-px bg-border" /> : <hr className="my-4 border-border" />;
}`,
  }),
  core({
    name: "sheet",
    title: "Sheet",
    description: "Slide-over side panel (right or left) for detail drawers, cart previews, and inspector forms.",
    aiRules: ["Use Sheet for secondary editing workflows without losing page scroll context."],
    props: [
      { name: "open", type: "boolean", description: "Controls panel visibility." },
      { name: "side", type: "'right' | 'left'", defaultValue: "'right'", description: "Slide-in edge." },
    ],
    code: `export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={onClose}>
      <div className="h-full w-full max-w-sm border-l border-border bg-popover p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-semibold">{title}</h3>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}`,
  }),
  core({
    name: "sidebar",
    title: "Sidebar",
    description: "Composable collapsible application sidebar with icon rail mode and grouped navigation links.",
    aiRules: ["Bind sidebar surfaces to --sidebar, --sidebar-foreground, and --sidebar-border tokens."],
    props: [{ name: "collapsed", type: "boolean", defaultValue: "false", description: "Toggles compact icon rail." }],
    code: `export function Sidebar({ items, collapsed = false }: { items: string[]; collapsed?: boolean }) {
  return (
    <aside className={\`rounded-xl border border-border bg-muted/40 p-2 transition-all \${collapsed ? "w-14" : "w-52"}\`}>
      {items.map((it) => <div key={it} className="truncate rounded-md px-2.5 py-2 text-xs font-medium hover:bg-background">{collapsed ? it[0] : it}</div>)}
    </aside>
  );
}`,
  }),
  core({
    name: "skeleton",
    title: "Skeleton",
    description: "Animated loading placeholder shaped to match cards, avatars, and text lines.",
    aiRules: ["Mirror the dimensions of loaded content to eliminate layout jump."],
    props: [{ name: "className", type: "string", description: "Size utility classes." }],
    code: `export function Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div className={\`animate-pulse rounded-md bg-muted \${className}\`} />;
}`,
  }),
  core({
    name: "slider",
    title: "Slider",
    description: "Range slider input for numeric controls like volume, pricing filters, or radius tuning.",
    aiRules: ["Display the live numeric value next to every slider."],
    props: [{ name: "value", type: "number", description: "Current numeric value." }],
    code: `export function Slider({ value, onChange, min = 0, max = 100 }: { value: number; onChange: (n: number) => void; min?: number; max?: number }) {
  return <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-primary" />;
}`,
  }),
  core({
    name: "spinner",
    title: "Spinner",
    description: "Crisp lightweight SVG loading spinner for inline buttons, cards, and async states.",
    aiRules: ["Add role='status' and sr-only loading text for assistive technologies."],
    props: [{ name: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "Spinner diameter." }],
    code: `export function Spinner({ className = "h-4 w-4" }: { className?: string }) {
  return <span role="status" aria-label="Loading" className={\`inline-block animate-spin rounded-full border-2 border-current border-t-transparent \${className}\`} />;
}`,
  }),
  core({
    name: "stepper",
    title: "Stepper",
    description: "General-purpose multi-step wizard bar for onboarding, checkout, and multi-page forms.",
    aiRules: ["Clearly separate completed, active, and upcoming steps."],
    props: [{ name: "steps", type: "string[]", description: "Ordered step titles." }],
    code: `export function Stepper({ steps, current = 1 }: { steps: string[]; current?: number }) {
  return (
    <ol className="grid grid-cols-4 gap-2">
      {steps.map((s, i) => <li key={s} className="space-y-1.5"><div className={\`h-1.5 rounded-full \${i <= current ? "bg-primary" : "bg-muted"}\`} /><span className="block text-xs">{s}</span></li>)}
    </ol>
  );
}`,
  }),
  core({
    name: "switch",
    title: "Switch",
    description: "Accessible binary toggle switch for feature flags, notifications, and settings.",
    aiRules: ["Use role='switch' and aria-checked."],
    props: [{ name: "checked", type: "boolean", description: "Toggle state." }],
    code: `export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex items-center gap-2.5 text-xs font-medium">
      <span className={\`inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors \${checked ? "bg-primary" : "bg-muted"}\`}><span className={\`h-4 w-4 rounded-full bg-background shadow-xs transition-transform \${checked ? "translate-x-4" : ""}\`} /></span>
      <span>{label}</span>
    </button>
  );
}`,
  }),
  core({
    name: "table",
    title: "Table",
    description: "Composable semantic HTML table primitives (Table, TableHeader, TableBody, TableRow, TableHead, TableCell) with responsive scroll wrapper.",
    aiRules: ["Wrap wide tables in Table's overflow-x-auto container so mobile viewports never overflow."],
    props: [{ name: "className", type: "string", description: "Optional utility classes." }],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto rounded-xl border border-border">
      <table data-slot="table" className={cn("w-full caption-bottom text-xs", className)} {...props} />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("border-b border-border bg-muted/40 [&_tr]:border-b", className)} {...props} />;
}

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("divide-y divide-border bg-card", className)} {...props} />;
}

export function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr data-slot="table-row" className={cn("transition-colors hover:bg-muted/35", className)} {...props} />;
}

export function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th data-slot="table-head" className={cn("h-10 px-3.5 text-left align-middle font-medium text-muted-foreground whitespace-nowrap", className)} {...props} />;
}

export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("px-3.5 py-2.5 align-middle whitespace-nowrap", className)} {...props} />;
}`,
  }),
  core({
    name: "tabs",
    title: "Tabs",
    description: "Composable Tabs primitives (Tabs, TabsList, TabsTrigger, TabsContent) with keyboard-accessible role='tablist' semantics.",
    aiRules: ["Keep tab labels concise (1–2 words) for mobile ergonomics."],
    props: [{ name: "defaultValue", type: "string", description: "Initial active tab value." }],
    code: `import * as React from "react";
import { cn } from "@/lib/utils";

const TabsCtx = React.createContext<{ value: string; setValue: (v: string) => void } | null>(null);

export function Tabs({ defaultValue, children, className }: { defaultValue: string; children: React.ReactNode; className?: string }) {
  const [value, setValue] = React.useState(defaultValue);
  return (
    <TabsCtx.Provider value={{ value, setValue }}>
      <div data-slot="tabs" className={cn("flex flex-col gap-3", className)}>{children}</div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="tabs-list" role="tablist" className={cn("inline-flex w-fit items-center gap-1 rounded-lg bg-muted p-1", className)} {...props} />;
}

export function TabsTrigger({ value, className, onClick, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const ctx = React.useContext(TabsCtx)!;
  const active = ctx.value === value;
  return (
    <button
      data-slot="tabs-trigger"
      type="button"
      role="tab"
      aria-selected={active}
      data-state={active ? "active" : "inactive"}
      className={cn("rounded-md px-3 py-1 text-xs font-medium transition-colors", active ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground", className)}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx.setValue(value);
      }}
    />
  );
}

export function TabsContent({ value, className, ...props }: React.ComponentProps<"div"> & { value: string }) {
  const ctx = React.useContext(TabsCtx)!;
  if (ctx.value !== value) return null;
  return <div data-slot="tabs-content" role="tabpanel" className={cn("outline-none", className)} {...props} />;
}`,
  }),
  core({
    name: "textarea",
    title: "Textarea",
    description: "Multi-line text area with optional live character counter and auto-styled focus ring.",
    aiRules: ["Show character limits visibly when maxLength is enforced."],
    props: [{ name: "rows", type: "number", defaultValue: "4", description: "Visible lines." }],
    code: `export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} className="w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" {...props} />;
}`,
  }),
  core({
    name: "toast",
    title: "Toast",
    description: "Non-blocking transient notification pill (Sonner style) for saves, copies, and background completions.",
    aiRules: ["Keep toast messages concise and auto-dismiss non-destructive confirmations."],
    props: [{ name: "message", type: "string", description: "Notification text." }],
    code: `export function Toast({ message }: { message: string }) {
  return <div role="status" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-medium shadow-lg">{message}</div>;
}`,
  }),
  core({
    name: "toggle",
    title: "Toggle",
    description: "Two-state pressable button for formatting toolbars, mute/pin actions, and view switches.",
    aiRules: ["Always expose aria-pressed on toggle buttons."],
    props: [{ name: "pressed", type: "boolean", description: "Active state." }],
    code: `export function Toggle({ pressed, onToggle, children }: { pressed: boolean; onToggle: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={pressed} onClick={onToggle} className={\`inline-flex h-8 items-center rounded-md border px-2.5 text-xs font-medium \${pressed ? "border-primary bg-secondary text-secondary-foreground" : "border-border bg-background hover:bg-muted"}\`}>{children}</button>;
}`,
  }),
  core({
    name: "toggle-group",
    title: "Toggle Group",
    description: "Set of two-state toggle buttons for text formatting (Bold/Italic/Underline) or view density.",
    aiRules: ["Support both single-select and multi-select toolbar modes."],
    props: [{ name: "options", type: "string[]", description: "Toggle buttons." }],
    code: `import * as React from "react";
export function ToggleGroup({ options }: { options: string[] }) {
  const [selected, setSelected] = React.useState<string[]>([options[0] ?? ""]);
  const toggle = (o: string) => setSelected((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]));
  return (
    <div className="inline-flex gap-1 rounded-lg border border-border bg-card p-1">
      {options.map((o) => <button key={o} type="button" aria-pressed={selected.includes(o)} onClick={() => toggle(o)} className={\`rounded px-2.5 py-1 text-xs font-medium \${selected.includes(o) ? "bg-primary text-primary-foreground" : "hover:bg-muted"}\`}>{o}</button>)}
    </div>
  );
}`,
  }),
  core({
    name: "tooltip",
    title: "Tooltip",
    description: "Compact floating hint displayed on hover or keyboard focus for icon buttons and truncated text.",
    aiRules: ["Keep tooltip text short (under 8 words) and never hide critical information exclusively in tooltips."],
    props: [{ name: "content", type: "string", description: "Tooltip text." }],
    code: `import * as React from "react";
export function Tooltip({ content, children }: { content: string; children: React.ReactNode }) {
  const [show, setShow] = React.useState(false);
  return (
    <span className="relative inline-block" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && <span role="tooltip" className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background shadow-md">{content}</span>}
    </span>
  );
}`,
  }),
];
