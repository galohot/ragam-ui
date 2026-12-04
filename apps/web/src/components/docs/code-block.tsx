import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

export function CodeBlock({
  code,
  label,
  className,
  maxHeight = "max-h-96",
}: {
  code: string;
  label?: string;
  className?: string;
  maxHeight?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={cn("w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-border bg-zinc-950 text-zinc-100", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800 px-3.5 py-2">
        <span className="truncate font-mono text-[11px] text-zinc-400">{label ?? "code"}</span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={label ?? "Code snippet"}
        className={cn("w-full max-w-full overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", maxHeight)}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function CliInstallTabs({
  command,
  shadcnUrl,
}: {
  command: string;
  shadcnUrl?: string;
}) {
  const [pm, setPm] = React.useState<"pnpm" | "npm" | "bun" | "shadcn">("pnpm");
  const [copied, setCopied] = React.useState(false);

  const tabs = shadcnUrl
    ? (["pnpm", "npm", "bun", "shadcn"] as const)
    : (["pnpm", "npm", "bun"] as const);

  const fullCommand =
    pm === "shadcn" && shadcnUrl
      ? `npx shadcn@latest add ${shadcnUrl}`
      : pm === "pnpm"
        ? `pnpm dlx ${command}`
        : pm === "bun"
          ? `bunx --bun ${command}`
          : `npx ${command}`;

  const onCopy = () => {
    navigator.clipboard?.writeText(fullCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-lg border border-border bg-zinc-950 text-zinc-100">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5">
        <div className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setPm(tab)}
              className={cn(
                "cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] transition-colors",
                pm === tab ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              {tab === "shadcn" ? "shadcn CLI" : tab}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onCopy}
          aria-label="Copy CLI command"
          className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] text-zinc-400 hover:bg-zinc-800 hover:text-white"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="overflow-x-auto px-3.5 py-2.5 font-mono text-xs text-zinc-200">
        {fullCommand}
      </div>
    </div>
  );
}
