import * as React from "react";
import {
  AlertCircle,
  Bell,
  Bold,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Copy,
  FolderOpen,
  GripVertical,
  Home,
  Inbox,
  Info,
  Italic,
  LayoutGrid,
  Loader2,
  PanelLeft,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Trash2,
  Underline,
  Users,
  X,
} from "lucide-react";
import { formatRupiah } from "@ragam-ui/registry";
import { Badge, Button, Card, Input, Select } from "./primitives";
import { cn } from "@/lib/cn";

const SAMPLE_TABLE_ROWS = [
  { kode: "INV-2601", layanan: "Workspace Pro · Annual", pemohon: "Nusantara Labs", status: "Paid", nominal: 2_400_000 },
  { kode: "INV-2602", layanan: "Design System Enterprise", pemohon: "PT Karya Digital", status: "Pending", nominal: 6_500_000 },
  { kode: "INV-2603", layanan: "Community OSS Grant", pemohon: "Bandung JS", status: "Free", nominal: 0 },
  { kode: "INV-2604", layanan: "Cloud Registry Seats (10)", pemohon: "CV Sinar Kreatif", status: "Paid", nominal: 1_750_000 },
];

export function DataTablePlayground() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("All");

  const filtered = SAMPLE_TABLE_ROWS.filter((r) => {
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    const matchText = `${r.kode} ${r.layanan} ${r.pemohon}`.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchText;
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter invoices or organizations..."
            className="pl-8"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {["All", "Paid", "Pending", "Free"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={cn(
                "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium",
                statusFilter === st
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-muted/50 text-muted-foreground">
            <tr>
              <th className="px-3.5 py-2.5 font-medium">Invoice</th>
              <th className="px-3.5 py-2.5 font-medium">Item</th>
              <th className="px-3.5 py-2.5 font-medium">Customer</th>
              <th className="px-3.5 py-2.5 font-medium">Status</th>
              <th className="px-3.5 py-2.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {filtered.map((row) => (
              <tr key={row.kode} className="hover:bg-muted/30">
                <td className="px-3.5 py-2.5 font-mono text-muted-foreground">{row.kode}</td>
                <td className="px-3.5 py-2.5 font-medium text-foreground">{row.layanan}</td>
                <td className="px-3.5 py-2.5 text-muted-foreground">{row.pemohon}</td>
                <td className="px-3.5 py-2.5">
                  <Badge variant={row.status === "Paid" ? "secondary" : "outline"}>{row.status}</Badge>
                </td>
                <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-foreground">
                  {row.nominal === 0 ? "Free" : formatRupiah(row.nominal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const FRAMEWORKS = [
  { value: "next", label: "Next.js (App Router)" },
  { value: "vite", label: "React + Vite" },
  { value: "laravel", label: "Laravel Blade + Livewire" },
  { value: "nuxt", label: "Vue 3 / Nuxt" },
  { value: "svelte", label: "SvelteKit" },
  { value: "astro", label: "Astro" },
];

export function CoreComponentPlayground({ name }: { name: string }) {
  const [openAcc, setOpenAcc] = React.useState("a1");
  const [alertDialogOpen, setAlertDialogOpen] = React.useState(false);
  const [ratio, setRatio] = React.useState<number>(16 / 9);
  const [calDay, setCalDay] = React.useState(14);
  const [slide, setSlide] = React.useState(0);
  const [chartType, setChartType] = React.useState<"bar" | "line" | "donut">("bar");
  const [checked, setChecked] = React.useState(true);
  const [collapsed, setCollapsed] = React.useState(false);
  const [comboOpen, setComboOpen] = React.useState(false);
  const [comboQuery, setComboQuery] = React.useState("");
  const [comboVal, setComboVal] = React.useState("Next.js (App Router)");
  const [cmdQuery, setCmdQuery] = React.useState("");
  const [ctxPos, setCtxPos] = React.useState<{ x: number; y: number } | null>(null);
  const [ctxMsg, setCtxMsg] = React.useState<string | null>(null);
  const [dateVal, setDateVal] = React.useState("2026-12-18");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [dropOpen, setDropOpen] = React.useState(false);
  const [hoverOpen, setHoverOpen] = React.useState(false);
  const [copiedUrl, setCopiedUrl] = React.useState(false);
  const [otp, setOtp] = React.useState("482910");
  const [menuOpen, setMenuOpen] = React.useState<string | null>(null);
  const [navTab, setNavTab] = React.useState("Getting Started");
  const [page, setPage] = React.useState(2);
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [progress, setProgress] = React.useState(74);
  const [radio, setRadio] = React.useState("Pro Plan — Rp 199.000/mo");
  const [split, setSplit] = React.useState(38);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [sidebarCompact, setSidebarCompact] = React.useState(false);
  const [sliderVal, setSliderVal] = React.useState(68);
  const [step, setStep] = React.useState(1);
  const [switched, setSwitched] = React.useState(true);
  const [tab, setTab] = React.useState("Overview");
  const [text, setText] = React.useState("Ship accessible React and Tailwind CSS v4 components owned directly inside your repository.");
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [togglePressed, setTogglePressed] = React.useState(true);
  const [toggleGroup, setToggleGroup] = React.useState<string[]>(["bold"]);
  const [tipOpen, setTipOpen] = React.useState(false);

  switch (name) {
    case "accordion":
      return (
        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {[
            { id: "a1", q: "Is ragam/ui usable for standard SaaS, startup, and web apps?", a: "Yes. All 50+ standard UI primitives follow the shadcn/ui open-code model and work in any web application, alongside optional Indonesian domain and K/L/P/D presets." },
            { id: "a2", q: "Can I customize components after installing them?", a: "Every component is copied straight into your codebase via CLI or registry JSON. Zero hidden runtime wrappers or locked abstractions." },
            { id: "a3", q: "Does it work with Tailwind CSS v4 and dark mode?", a: "Yes. All tokens compile to OKLCH CSS variables with automatic WCAG 2.1 AA contrast in both light and dark modes." },
          ].map((item) => (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={openAcc === item.id}
                onClick={() => setOpenAcc(openAcc === item.id ? "" : item.id)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-semibold text-foreground hover:bg-muted/40"
              >
                <span>{item.q}</span>
                <span className="font-mono text-muted-foreground">{openAcc === item.id ? "−" : "+"}</span>
              </button>
              {openAcc === item.id && (
                <div className="px-4 pb-3.5 text-xs leading-relaxed text-muted-foreground">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      );

    case "alert":
      return (
        <div className="space-y-3">
          <div role="status" className="flex gap-3 rounded-xl border border-border bg-card p-4 text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
            <div>
              <p className="font-semibold text-foreground">Heads up! New registry release available</p>
              <p className="mt-0.5 text-muted-foreground">Run <code className="font-mono">npx ragam-ui add combobox</code> to install components directly into your project.</p>
            </div>
          </div>
          <div role="alert" className="flex gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-xs text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">Payment method expired</p>
              <p className="mt-0.5 opacity-90">Update your billing card or switch to QRIS to keep automated renewals active.</p>
            </div>
          </div>
        </div>
      );

    case "alert-dialog":
      return (
        <div>
          <Button variant="destructive" onClick={() => setAlertDialogOpen(true)}>
            <Trash2 className="h-3.5 w-3.5" /> Delete Project
          </Button>
          {alertDialogOpen && (
            <div role="alertdialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
              <div className="w-full max-w-md rounded-xl border border-border bg-popover p-6 shadow-2xl">
                <h4 className="font-display text-base font-bold text-foreground">Are you absolutely sure?</h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  This action cannot be undone. It will permanently delete your project deployment and revoke all associated API keys.
                </p>
                <div className="mt-5 flex justify-end gap-2">
                  <Button size="sm" variant="outline" onClick={() => setAlertDialogOpen(false)}>Cancel</Button>
                  <Button size="sm" variant="destructive" onClick={() => setAlertDialogOpen(false)}>Yes, delete project</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case "aspect-ratio":
      return (
        <div className="max-w-md space-y-3">
          <div className="flex gap-1.5">
            {[{ label: "16:9", val: 16 / 9 }, { label: "4:3", val: 4 / 3 }, { label: "1:1", val: 1 }].map((r) => (
              <Button key={r.label} size="sm" variant={ratio === r.val ? "default" : "outline"} onClick={() => setRatio(r.val)}>
                {r.label}
              </Button>
            ))}
          </div>
          <div style={{ aspectRatio: String(ratio) }} className="flex w-full items-center justify-center rounded-xl border border-border bg-gradient-to-br from-secondary via-muted to-background p-6 text-center transition-all">
            <div>
              <p className="font-mono text-lg font-bold text-foreground">{ratio === 1 ? "1:1" : ratio > 1.5 ? "16:9" : "4:3"}</p>
              <p className="text-xs text-muted-foreground">Locked aspect-ratio media frame</p>
            </div>
          </div>
        </div>
      );

    case "avatar":
      return (
        <div className="flex flex-wrap items-center gap-3">
          {[
            { name: "Nadia Putri", role: "Design Lead", online: true },
            { name: "Raka Pratama", role: "Frontend Eng", online: true },
            { name: "Sari Dewi", role: "Product", online: false },
          ].map((u) => (
            <div key={u.name} className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">
                {u.name.split(" ").map((w) => w[0]).join("")}
                <span className={cn("absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-card", u.online ? "bg-emerald-500" : "bg-muted-foreground")} />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-foreground">{u.name}</p>
                <p className="text-[11px] text-muted-foreground">{u.role}</p>
              </div>
            </div>
          ))}
        </div>
      );

    case "badge":
      return (
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="muted">Muted</Badge>
        </div>
      );

    case "breadcrumb":
      return (
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          {["Workspace", "Projects", "ragam-ui", "Components"].map((seg, i, arr) => (
            <span key={seg} className="inline-flex items-center gap-1.5">
              {i > 0 && <span>/</span>}
              <span aria-current={i === arr.length - 1 ? "page" : undefined} className={i === arr.length - 1 ? "font-semibold text-foreground" : "hover:text-foreground"}>
                {seg}
              </span>
            </span>
          ))}
        </nav>
      );

    case "button-group":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <div role="group" aria-label="View mode" className="inline-flex -space-x-px rounded-md shadow-2xs">
            {["Day", "Week", "Month", "Year"].map((v, idx, arr) => (
              <button
                key={v}
                type="button"
                className={cn(
                  "cursor-pointer border border-input bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted",
                  idx === 0 && "rounded-l-md",
                  idx === arr.length - 1 && "rounded-r-md",
                  v === "Month" && "bg-primary text-primary-foreground border-primary z-10 hover:bg-primary/90"
                )}
              >
                {v}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Split action" className="inline-flex -space-x-px rounded-md">
            <Button size="sm" className="rounded-r-none">Publish Release</Button>
            <Button size="sm" variant="outline" className="rounded-l-none px-2"><ChevronDown className="h-3.5 w-3.5" /></Button>
          </div>
        </div>
      );

    case "calendar":
      return (
        <Card className="w-72 p-4">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold">
            <span>December 2026</span>
            <Badge variant="outline" className="font-mono text-[10px]">Selected: {calDay}</Badge>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-muted-foreground">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="mt-1.5 grid grid-cols-7 gap-1">
            {Array.from({ length: 31 }).map((_, i) => {
              const d = i + 1;
              const inRange = d >= calDay && d <= calDay + 3;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setCalDay(d)}
                  className={cn(
                    "h-8 cursor-pointer rounded-md font-mono text-xs transition-colors",
                    d === calDay ? "bg-primary font-bold text-primary-foreground" : inRange ? "bg-secondary text-secondary-foreground" : "hover:bg-muted"
                  )}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </Card>
      );

    case "card":
      return (
        <Card className="max-w-md space-y-3 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">Monthly Usage</p>
            <Badge variant="secondary">Active</Badge>
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-foreground">API &amp; Registry Requests</h4>
            <p className="mt-0.5 text-xs text-muted-foreground">Total edge fetches across all deployments this billing cycle.</p>
          </div>
          <p className="font-mono text-2xl font-bold text-foreground">1,284,920</p>
          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="outline">Export CSV</Button>
            <Button size="sm">View Metrics</Button>
          </div>
        </Card>
      );

    case "carousel": {
      const slides = [
        { tag: "01 / Open Code", title: "Own every component in your repo", desc: "Install clean TSX files directly via CLI or MCP with zero opaque wrappers." },
        { tag: "02 / OKLCH Engine", title: "96 Indonesian & K/L/P/D themes", desc: "Switch from Indonesia National to Kemenlu, Kemenkeu, DKI Jakarta, or custom logos instantly." },
        { tag: "03 / AI Native", title: "Built for coding agents", desc: "Ships with /llms.txt, /SKILL.md, shadcn-schema JSON endpoints, and an MCP server." },
      ];
      const cur = slides[slide]!;
      return (
        <Card className="max-w-lg p-5">
          <div className="min-h-28 rounded-lg border border-border bg-muted/35 p-5">
            <Badge variant="secondary" className="font-mono text-[10px]">{cur.tag}</Badge>
            <h4 className="mt-2 font-display text-base font-bold text-foreground">{cur.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{cur.desc}</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <Button size="sm" variant="outline" onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}>
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </Button>
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button key={i} type="button" aria-label={`Slide ${i + 1}`} onClick={() => setSlide(i)} className={cn("h-2 cursor-pointer rounded-full transition-all", i === slide ? "w-5 bg-primary" : "w-2 bg-muted")} />
              ))}
            </div>
            <Button size="sm" variant="outline" onClick={() => setSlide((slide + 1) % slides.length)}>
              Next <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </Card>
      );
    }

    case "chart":
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">Revenue &amp; Active Users (Theme-Synced `--chart-1..3`)</span>
            <div className="inline-flex gap-1 rounded-lg bg-muted p-1">
              {(["bar", "line", "donut"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setChartType(t)} className={cn("cursor-pointer rounded px-2.5 py-1 text-xs font-medium capitalize", chartType === t ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground")}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {chartType === "bar" && (
            <div className="grid h-44 grid-cols-6 items-end gap-3 rounded-xl border border-border bg-card p-4">
              {[42, 65, 58, 82, 76, 94].map((v, i) => (
                <div key={i} className="flex h-full flex-col items-center justify-end gap-1.5">
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div className="w-3.5 rounded-t" style={{ height: `${v}%`, backgroundColor: "var(--chart-1)" }} />
                    <div className="w-3.5 rounded-t" style={{ height: `${Math.round(v * 0.72)}%`, backgroundColor: "var(--chart-2)" }} />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">{["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}</span>
                </div>
              ))}
            </div>
          )}

          {chartType === "line" && (
            <div className="rounded-xl border border-border bg-card p-4">
              <svg viewBox="0 0 360 120" className="h-40 w-full">
                <polyline fill="none" stroke="var(--chart-1)" strokeWidth="3" points="10,95 75,70 140,78 205,45 270,52 345,20" />
                <polyline fill="none" stroke="var(--chart-2)" strokeWidth="2.5" strokeDasharray="4 3" points="10,105 75,90 140,84 205,68 270,60 345,42" />
              </svg>
            </div>
          )}

          {chartType === "donut" && (
            <div className="flex items-center justify-center gap-6 rounded-xl border border-border bg-card p-5">
              <svg viewBox="0 0 42 42" className="h-32 w-32 -rotate-90">
                <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="var(--chart-1)" strokeWidth="6" strokeDasharray="52 48" />
                <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="var(--chart-2)" strokeWidth="6" strokeDasharray="30 70" strokeDashoffset="-52" />
                <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="var(--chart-3)" strokeWidth="6" strokeDasharray="18 82" strokeDashoffset="-82" />
              </svg>
              <div className="space-y-1.5 text-xs">
                <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--chart-1)" }} /> Direct (52%)</p>
                <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--chart-2)" }} /> Organic (30%)</p>
                <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--chart-3)" }} /> Referral (18%)</p>
              </div>
            </div>
          )}
        </div>
      );

    case "checkbox":
      return (
        <label className="inline-flex cursor-pointer items-start gap-2.5 text-xs text-foreground">
          <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-input accent-primary" />
          <span>Accept terms of service and receive product release notes.</span>
        </label>
      );

    case "collapsible":
      return (
        <div className="max-w-md space-y-2 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">@ragam-ui monorepo packages (4)</span>
            <Button size="sm" variant="ghost" onClick={() => setCollapsed((v) => !v)}>
              <ChevronsUpDown className="h-3.5 w-3.5" /> {collapsed ? "Hide" : "Show"}
            </Button>
          </div>
          <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">@ragam-ui/theme-engine</div>
          {collapsed && (
            <div className="space-y-1.5">
              <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">@ragam-ui/registry</div>
              <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">@ragam-ui/cli</div>
              <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">@ragam-ui/mcp</div>
            </div>
          )}
        </div>
      );

    case "combobox": {
      const filtered = FRAMEWORKS.filter((f) => f.label.toLowerCase().includes(comboQuery.toLowerCase()));
      return (
        <div className="relative max-w-xs">
          <button
            type="button"
            onClick={() => setComboOpen((v) => !v)}
            className="flex h-9 w-full cursor-pointer items-center justify-between rounded-md border border-input bg-background px-3 text-xs font-medium text-foreground"
          >
            <span>{comboVal}</span>
            <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {comboOpen && (
            <div className="mt-1.5 rounded-xl border border-border bg-popover p-1.5 shadow-lg">
              <Input
                value={comboQuery}
                onChange={(e) => setComboQuery(e.target.value)}
                placeholder="Search framework..."
                className="mb-1.5 h-8 text-xs"
              />
              <div className="max-h-44 space-y-0.5 overflow-auto">
                {filtered.map((fw) => (
                  <button
                    key={fw.value}
                    type="button"
                    onClick={() => {
                      setComboVal(fw.label);
                      setComboOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs hover:bg-muted"
                  >
                    <span>{fw.label}</span>
                    {comboVal === fw.label && <Check className="h-3.5 w-3.5 text-primary-ink" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    case "command": {
      const actions = [
        { label: "Switch Theme to Kemlu", shortcut: "T K" },
        { label: "Open Logo-to-Theme Studio", shortcut: "G S" },
        { label: "Copy MCP Server Config", shortcut: "⌘ C" },
        { label: "Create New Component", shortcut: "⌘ N" },
        { label: "Toggle Dark Mode", shortcut: "⌘ D" },
      ].filter((a) => a.label.toLowerCase().includes(cmdQuery.toLowerCase()));
      return (
        <div className="max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-md">
          <div className="flex items-center gap-2 border-b border-border px-3 py-2">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <input
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder="Type a command or search..."
              className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="p-1.5">
            {actions.map((a) => (
              <div key={a.label} className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs hover:bg-muted">
                <span>{a.label}</span>
                <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{a.shortcut}</kbd>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "context-menu":
      return (
        <div className="space-y-2">
          <div
            onContextMenu={(e) => {
              e.preventDefault();
              setCtxPos({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY });
            }}
            onClick={() => setCtxPos(null)}
            className="relative flex h-36 max-w-md cursor-context-menu items-center justify-center rounded-xl border border-dashed border-border bg-muted/25 text-xs text-muted-foreground select-none"
          >
            Right-click anywhere inside this box
            {ctxPos && (
              <div style={{ left: Math.min(ctxPos.x, 220), top: Math.min(ctxPos.y, 60) }} className="absolute z-20 w-44 rounded-lg border border-border bg-popover p-1 shadow-xl">
                {["Duplicate Layer", "Copy CSS Tokens", "Inspect Element", "Delete"].map((it) => (
                  <button
                    key={it}
                    type="button"
                    onClick={() => {
                      setCtxMsg(`Action triggered: ${it}`);
                      setCtxPos(null);
                    }}
                    className={cn("block w-full cursor-pointer rounded px-2.5 py-1.5 text-left text-xs hover:bg-muted", it === "Delete" && "text-destructive")}
                  >
                    {it}
                  </button>
                ))}
              </div>
            )}
          </div>
          {ctxMsg && <p className="text-xs text-primary-ink">{ctxMsg}</p>}
        </div>
      );

    case "data-table":
      return <DataTablePlayground />;

    case "date-picker":
      return (
        <div className="flex max-w-xs items-center gap-2">
          <div className="relative flex-1">
            <Calendar className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} className="pl-9 font-mono text-xs" />
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">{dateVal}</Badge>
        </div>
      );

    case "dialog":
      return (
        <div>
          <Button onClick={() => setDialogOpen(true)}>Edit Profile Dialog</Button>
          {dialogOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs" onClick={() => setDialogOpen(false)}>
              <div className="w-full max-w-md space-y-4 rounded-xl border border-border bg-popover p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-base font-bold text-foreground">Edit Profile</h4>
                  <button type="button" onClick={() => setDialogOpen(false)} className="cursor-pointer rounded p-1 hover:bg-muted"><X className="h-4 w-4" /></button>
                </div>
                <div className="space-y-2.5">
                  <Input defaultValue="Dedi Irawan" placeholder="Display Name" />
                  <Input defaultValue="@irawandotdev" placeholder="Handle" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button size="sm" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button size="sm" onClick={() => setDialogOpen(false)}>Save Changes</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case "drawer":
      return (
        <div>
          <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open Bottom Drawer</Button>
          {drawerOpen && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs" onClick={() => setDrawerOpen(false)}>
              <div className="w-full max-w-lg rounded-t-2xl border-t border-border bg-popover p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted" />
                <h4 className="font-display text-base font-bold text-foreground">Quick Filter Drawer</h4>
                <p className="mt-1 text-xs text-muted-foreground">Thumb-friendly mobile sheet for adjusting goals or filters.</p>
                <div className="my-4 flex items-center justify-between rounded-lg border border-border bg-muted/40 p-4">
                  <span className="text-xs font-medium">Daily Target</span>
                  <span className="font-mono text-xl font-bold">{sliderVal} tasks</span>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setDrawerOpen(false)}>Apply</Button>
                  <Button variant="outline" onClick={() => setDrawerOpen(false)}>Close</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case "dropdown-menu":
      return (
        <div className="relative inline-block">
          <Button variant="outline" onClick={() => setDropOpen((v) => !v)}>
            Workspace Actions <ChevronDown className="h-3.5 w-3.5" />
          </Button>
          {dropOpen && (
            <div className="mt-1.5 w-48 rounded-lg border border-border bg-popover p-1 shadow-lg">
              {["Invite Team Member", "Copy API Endpoint", "Billing & Invoices", "Keyboard Shortcuts"].map((act) => (
                <button key={act} type="button" onClick={() => setDropOpen(false)} className="block w-full cursor-pointer rounded-md px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-muted">
                  {act}
                </button>
              ))}
            </div>
          )}
        </div>
      );

    case "empty":
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 px-6 py-10 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card">
            <FolderOpen className="h-5 w-5 text-muted-foreground" />
          </span>
          <h4 className="mt-3 font-display text-sm font-semibold text-foreground">No deployments yet</h4>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            Push your first branch or import a repository to see live previews and build logs here.
          </p>
          <div className="mt-4 flex gap-2">
            <Button size="sm"><Plus className="h-3.5 w-3.5" /> New Project</Button>
            <Button size="sm" variant="outline">Import Git</Button>
          </div>
        </div>
      );

    case "field":
      return (
        <div className="max-w-sm space-y-1.5">
          <label htmlFor="demo-email" className="text-xs font-medium text-foreground">
            Work Email <span className="text-destructive">*</span>
          </label>
          <Input id="demo-email" type="email" defaultValue="team@ragam.dev" />
          <p className="text-[11px] text-muted-foreground">We will send deployment alerts and invoices to this address.</p>
        </div>
      );

    case "hover-card":
      return (
        <div className="py-6 text-xs text-muted-foreground">
          Built with{" "}
          <span
            className="relative inline-block"
            onMouseEnter={() => setHoverOpen(true)}
            onMouseLeave={() => setHoverOpen(false)}
          >
            <button type="button" onClick={() => setHoverOpen((v) => !v)} className="cursor-pointer font-semibold text-primary-ink underline underline-offset-4">
              @ragam-ui
            </button>
            {hoverOpen && (
              <div className="absolute left-0 top-6 z-20 w-64 rounded-xl border border-border bg-popover p-4 shadow-xl">
                <p className="font-display text-sm font-bold text-foreground">ragam/ui</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  Open-code React &amp; Tailwind CSS v4 component registry with 96 Indonesian themes and MCP server.
                </p>
                <p className="mt-2 font-mono text-[10px] text-muted-foreground">MIT License · 66 Components</p>
              </div>
            )}
          </span>{" "}
          (hover or click handle).
        </div>
      );

    case "input":
      return (
        <div className="max-w-sm space-y-1.5">
          <label className="text-xs font-medium text-foreground">Project Name</label>
          <Input placeholder="my-indonesian-app" />
        </div>
      );

    case "input-group":
      return (
        <div className="max-w-md space-y-3">
          <div className="flex h-9 w-full overflow-hidden rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
            <span className="inline-flex items-center border-r border-input bg-muted/50 px-3 font-mono text-xs text-muted-foreground">https://</span>
            <input defaultValue="staging.ragam-ui.pages.dev" className="flex-1 bg-transparent px-3 font-mono text-xs outline-none" />
            <button
              type="button"
              onClick={() => {
                setCopiedUrl(true);
                setTimeout(() => setCopiedUrl(false), 1400);
              }}
              className="inline-flex cursor-pointer items-center gap-1 border-l border-input bg-muted/30 px-3 text-xs font-medium hover:bg-muted"
            >
              {copiedUrl ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      );

    case "input-otp":
      return (
        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground">One-Time Verification Code (6 Digits)</p>
          <div className="flex gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <input
                key={i}
                maxLength={1}
                inputMode="numeric"
                value={otp[i] ?? ""}
                onChange={(e) => {
                  const arr = otp.padEnd(6, " ").split("");
                  arr[i] = e.target.value.replace(/\D/g, "") || "";
                  setOtp(arr.join("").trim());
                }}
                className="h-11 w-10 rounded-md border border-input bg-background text-center font-mono text-base font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            ))}
          </div>
        </div>
      );

    case "kbd":
      return (
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">Command Palette: <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">⌘</kbd><kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">K</kbd></span>
          <span className="inline-flex items-center gap-1">Save: <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">Ctrl</kbd>+<kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">S</kbd></span>
        </div>
      );

    case "label":
      return (
        <div className="space-y-2">
          <label htmlFor="lbl-demo" className="block text-xs font-medium text-foreground">
            Organization Slug <span className="text-destructive">*</span>
          </label>
          <Input id="lbl-demo" defaultValue="ragam-oss" className="max-w-xs" />
        </div>
      );

    case "menubar": {
      const menus: Record<string, string[]> = {
        File: ["New Workspace", "Import Theme JSON", "Export CSS"],
        Edit: ["Undo", "Redo", "Find & Replace"],
        View: ["Toggle Dark Mode", "Zoom In", "Zoom Out"],
      };
      return (
        <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1">
          {Object.entries(menus).map(([m, items]) => (
            <div key={m} className="relative">
              <button type="button" onClick={() => setMenuOpen(menuOpen === m ? null : m)} className={cn("cursor-pointer rounded-md px-3 py-1 text-xs font-medium", menuOpen === m ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60")}>
                {m}
              </button>
              {menuOpen === m && (
                <div className="absolute left-0 z-20 mt-1.5 w-44 rounded-lg border border-border bg-popover p-1 shadow-lg">
                  {items.map((it) => (
                    <button key={it} type="button" onClick={() => setMenuOpen(null)} className="block w-full cursor-pointer rounded px-2.5 py-1.5 text-left text-xs hover:bg-muted">{it}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }

    case "navigation-menu":
      return (
        <div className="space-y-3">
          <div className="inline-flex gap-1 rounded-lg border border-border bg-card p-1">
            {["Getting Started", "Components", "Themes"].map((t) => (
              <button key={t} type="button" onClick={() => setNavTab(t)} className={cn("cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium", navTab === t ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:text-foreground")}>
                {t}
              </button>
            ))}
          </div>
          <div className="grid max-w-xl gap-2 rounded-xl border border-border bg-popover p-3 sm:grid-cols-2">
            {[
              { title: `${navTab} · Overview`, desc: "Core setup guide for React, Next.js, Vue, and Laravel Blade." },
              { title: `${navTab} · CLI & MCP`, desc: "Install open-code components via CLI or AI agent tools." },
            ].map((item) => (
              <div key={item.title} className="rounded-lg p-2.5 hover:bg-muted/60">
                <p className="text-xs font-semibold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "pagination":
      return (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</Button>
          {[1, 2, 3, 4, 5].map((n) => (
            <Button key={n} size="sm" variant={page === n ? "default" : "outline"} onClick={() => setPage(n)}>{n}</Button>
          ))}
          <Button size="sm" variant="outline" disabled={page >= 5} onClick={() => setPage((p) => Math.min(5, p + 1))}>Next</Button>
        </div>
      );

    case "popover":
      return (
        <div className="relative inline-block">
          <Button variant="outline" onClick={() => setPopoverOpen((v) => !v)}>
            <SlidersHorizontal className="h-3.5 w-3.5" /> Dimensions
          </Button>
          {popoverOpen && (
            <div className="mt-2 w-64 space-y-3 rounded-xl border border-border bg-popover p-4 shadow-xl">
              <p className="text-xs font-semibold text-foreground">Set container dimensions</p>
              <div className="grid grid-cols-3 items-center gap-2 text-xs">
                <span className="text-muted-foreground">Width</span>
                <Input defaultValue="100%" className="col-span-2 h-8 font-mono text-xs" />
                <span className="text-muted-foreground">Max W</span>
                <Input defaultValue="1280px" className="col-span-2 h-8 font-mono text-xs" />
              </div>
            </div>
          )}
        </div>
      );

    case "progress":
      return (
        <div className="max-w-md space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Storage Quota Used</span>
            <span className="font-mono font-bold text-foreground">{progress}%</span>
          </div>
          <div role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.max(10, p - 12))}>-12%</Button>
            <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.min(100, p + 12))}>+12%</Button>
          </div>
        </div>
      );

    case "radio-group":
      return (
        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground">Choose Subscription Plan</p>
          {["Starter — Free Forever", "Pro Plan — Rp 199.000/mo", "Enterprise — Custom SLA"].map((opt) => (
            <label key={opt} className="flex cursor-pointer items-center gap-2 text-xs text-foreground">
              <input type="radio" checked={radio === opt} onChange={() => setRadio(opt)} className="accent-primary" />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );

    case "resizable":
      return (
        <div className="space-y-3">
          <div className="flex h-36 overflow-hidden rounded-xl border border-border bg-card">
            <div style={{ width: `${split}%` }} className="flex flex-col justify-between bg-muted/30 p-4 text-xs">
              <span className="font-semibold text-foreground">Navigation</span>
              <span className="font-mono text-[11px] text-muted-foreground">{split}%</span>
            </div>
            <div className="flex w-3 shrink-0 items-center justify-center border-x border-border bg-muted/60">
              <GripVertical className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div style={{ width: `${100 - split}%` }} className="flex flex-col justify-between p-4 text-xs">
              <span className="font-semibold text-foreground">Main Canvas</span>
              <span className="font-mono text-[11px] text-muted-foreground">{100 - split}%</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>Adjust split:</span>
            <input type="range" aria-label="Split panel width percentage" min={20} max={75} value={split} onChange={(e) => setSplit(Number(e.target.value))} className="w-44 accent-primary" />
          </div>
        </div>
      );

    case "scroll-area":
      return (
        <div tabIndex={0} className="h-44 max-w-sm overflow-auto rounded-xl border border-border bg-card p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Release Changelog</p>
          <div className="divide-y divide-border text-xs">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <span className="font-mono text-foreground">v0.{14 - i}.0</span>
                <span className="text-muted-foreground">Registry &amp; token update</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "select":
      return (
        <div className="max-w-xs space-y-1.5">
          <label className="text-xs font-medium text-foreground">Timezone</label>
          <Select defaultValue="WIB">
            <option value="WIB">Asia/Jakarta (WIB · UTC+7)</option>
            <option value="WITA">Asia/Makassar (WITA · UTC+8)</option>
            <option value="WIT">Asia/Jayapura (WIT · UTC+9)</option>
            <option value="UTC">UTC (Coordinated Universal Time)</option>
          </Select>
        </div>
      );

    case "separator":
      return (
        <div className="max-w-md space-y-3 text-xs">
          <div>
            <p className="font-semibold text-foreground">ragam/ui Primitives</p>
            <p className="text-muted-foreground">An open-source UI component system.</p>
          </div>
          <hr className="border-border" />
          <div className="flex items-center gap-3 text-muted-foreground">
            <span>Docs</span>
            <span className="h-3.5 w-px bg-border" />
            <span>Components</span>
            <span className="h-3.5 w-px bg-border" />
            <span>Themes</span>
          </div>
        </div>
      );

    case "sheet":
      return (
        <div>
          <Button variant="outline" onClick={() => setSheetOpen(true)}>Open Side Sheet</Button>
          {sheetOpen && (
            <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs" onClick={() => setSheetOpen(false)}>
              <div className="flex h-full w-full max-w-sm flex-col justify-between border-l border-border bg-popover p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-base font-bold text-foreground">Team Settings</h4>
                    <button type="button" onClick={() => setSheetOpen(false)} className="cursor-pointer rounded p-1 hover:bg-muted"><X className="h-4 w-4" /></button>
                  </div>
                  <p className="text-xs text-muted-foreground">Update workspace metadata without leaving the current page.</p>
                  <div className="space-y-3">
                    <Input defaultValue="Ragam Studio" />
                    <Input defaultValue="ragam.irawan.dev" />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button size="sm" variant="outline" onClick={() => setSheetOpen(false)}>Cancel</Button>
                  <Button size="sm" onClick={() => setSheetOpen(false)}>Save</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case "sidebar":
      return (
        <div className="flex max-w-xl overflow-hidden rounded-xl border border-border bg-card">
          <aside className={cn("border-r border-border bg-muted/40 p-2.5 transition-all", sidebarCompact ? "w-14" : "w-48")}>
            <div className="mb-2 flex items-center justify-between px-1.5">
              {!sidebarCompact && <span className="font-display text-xs font-bold">Workspace</span>}
              <button type="button" onClick={() => setSidebarCompact((v) => !v)} className="cursor-pointer rounded p-1 hover:bg-muted" aria-label="Toggle sidebar">
                <PanelLeft className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-0.5 text-xs">
              {[
                { label: "Home", icon: Home, active: true },
                { label: "Inbox", icon: Inbox },
                { label: "Projects", icon: LayoutGrid },
                { label: "Team", icon: Users },
                { label: "Settings", icon: Settings },
              ].map(({ label, icon: Icon, active }) => (
                <div key={label} className={cn("flex items-center gap-2 rounded-md px-2 py-1.5 font-medium", active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {!sidebarCompact && <span className="truncate">{label}</span>}
                </div>
              ))}
            </div>
          </aside>
          <div className="flex-1 p-4 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">Main Application Area</p>
            <p className="mt-1">Click the sidebar icon to toggle between full labels and compact icon rail.</p>
          </div>
        </div>
      );

    case "skeleton":
      return (
        <div className="flex max-w-md items-center gap-3">
          <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-muted" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
          </div>
        </div>
      );

    case "slider":
      return (
        <div className="max-w-sm space-y-2">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-foreground">Max Budget Filter</span>
            <span className="font-mono font-semibold text-foreground">{formatRupiah(sliderVal * 100_000)}</span>
          </div>
          <input type="range" aria-label="Maximum budget filter" min={10} max={100} value={sliderVal} onChange={(e) => setSliderVal(Number(e.target.value))} className="w-full accent-primary" />
        </div>
      );

    case "spinner":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <Loader2 className="h-4 w-4 animate-spin text-primary-ink" />
          <Loader2 className="h-6 w-6 animate-spin text-primary-ink" />
          <Button disabled>
            <Loader2 className="h-4 w-4 animate-spin" /> Deploying...
          </Button>
        </div>
      );

    case "stepper": {
      const steps = ["Account", "Workspace", "Billing", "Launch"];
      return (
        <div className="max-w-lg space-y-4">
          <ol className="grid grid-cols-4 gap-2">
            {steps.map((s, i) => (
              <li key={s} className="space-y-1.5">
                <div className={cn("h-1.5 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-muted")} />
                <p className={cn("text-xs", i <= step ? "font-semibold text-foreground" : "text-muted-foreground")}>{i + 1}. {s}</p>
              </li>
            ))}
          </ol>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
            <Button size="sm" onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}>Next Step</Button>
          </div>
        </div>
      );
    }

    case "switch":
      return (
        <button type="button" role="switch" aria-checked={switched} onClick={() => setSwitched((v) => !v)} className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-foreground">
          <span className={cn("inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors", switched ? "bg-primary" : "bg-muted")}>
            <span className={cn("h-4 w-4 rounded-full bg-background shadow-xs transition-transform", switched ? "translate-x-4" : "")} />
          </span>
          <span>Enable instant webhook notifications</span>
        </button>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 text-muted-foreground">
              <tr><th className="px-3.5 py-2.5">Package</th><th className="px-3.5 py-2.5">Version</th><th className="px-3.5 py-2.5 text-right">Size</th></tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              <tr><td className="px-3.5 py-2.5 font-mono">@ragam-ui/theme-engine</td><td className="px-3.5 py-2.5 font-mono">0.1.0</td><td className="px-3.5 py-2.5 text-right font-mono">4.2 kB</td></tr>
              <tr><td className="px-3.5 py-2.5 font-mono">@ragam-ui/registry</td><td className="px-3.5 py-2.5 font-mono">0.1.0</td><td className="px-3.5 py-2.5 text-right font-mono">18.6 kB</td></tr>
              <tr><td className="px-3.5 py-2.5 font-mono">@ragam-ui/mcp</td><td className="px-3.5 py-2.5 font-mono">0.1.0</td><td className="px-3.5 py-2.5 text-right font-mono">3.8 kB</td></tr>
            </tbody>
          </table>
        </div>
      );

    case "tabs":
      return (
        <div className="space-y-3">
          <div className="inline-flex gap-1 rounded-lg bg-muted p-1">
            {["Overview", "Analytics", "Settings"].map((t) => (
              <button key={t} type="button" onClick={() => setTab(t)} className={cn("cursor-pointer rounded-md px-3 py-1 text-xs font-medium", tab === t ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground")}>
                {t}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Active tab panel: <strong className="text-foreground">{tab}</strong></p>
        </div>
      );

    case "textarea":
      return (
        <div className="max-w-md space-y-1.5">
          <div className="flex justify-between text-xs">
            <label className="font-medium text-foreground">Bio / Project Description</label>
            <span className="font-mono text-muted-foreground">{text.length}/300</span>
          </div>
          <textarea rows={3} maxLength={300} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-md border border-input bg-background p-3 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </div>
      );

    case "toast":
      return (
        <div className="space-y-3">
          <Button
            onClick={() => {
              setToastMsg("Deployment promoted to staging.ragam-ui.pages.dev");
              setTimeout(() => setToastMsg(null), 2600);
            }}
          >
            <Bell className="h-3.5 w-3.5" /> Show Toast
          </Button>
          {toastMsg && (
            <div role="status" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-medium text-foreground shadow-lg">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {toastMsg}
            </div>
          )}
        </div>
      );

    case "toggle":
      return (
        <button
          type="button"
          aria-pressed={togglePressed}
          onClick={() => setTogglePressed((v) => !v)}
          className={cn("inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors", togglePressed ? "border-primary bg-secondary text-secondary-foreground" : "border-border bg-background hover:bg-muted")}
        >
          <Bold className="h-3.5 w-3.5" /> Bold ({togglePressed ? "On" : "Off"})
        </button>
      );

    case "toggle-group":
      return (
        <div className="inline-flex gap-1 rounded-lg border border-border bg-card p-1">
          {[
            { id: "bold", icon: Bold, label: "Bold" },
            { id: "italic", icon: Italic, label: "Italic" },
            { id: "underline", icon: Underline, label: "Underline" },
          ].map(({ id, icon: Icon, label }) => {
            const active = toggleGroup.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={active}
                onClick={() =>
                  setToggleGroup((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]))
                }
                className={cn("inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors", active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>
      );

    case "tooltip":
      return (
        <div className="py-6">
          <span className="relative inline-block" onMouseEnter={() => setTipOpen(true)} onMouseLeave={() => setTipOpen(false)}>
            <Button variant="outline" onFocus={() => setTipOpen(true)} onBlur={() => setTipOpen(false)}>
              Hover or focus me
            </Button>
            {tipOpen && (
              <span role="tooltip" className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background shadow-md">
                Add component via npx ragam-ui add
              </span>
            )}
          </span>
        </div>
      );

    case "button":
    default:
      return (
        <div className="flex flex-wrap items-center gap-2.5">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      );
  }
}
