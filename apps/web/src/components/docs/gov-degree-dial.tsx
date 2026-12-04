import * as React from "react";
import { GOV_DEGREES, GOV_DEGREES_BY_ID } from "@ragam-ui/theme-engine";
import { useRagamTheme } from "@/lib/theme-context";
import { cn } from "@/lib/cn";

export function GovDegreeDial({
  compact = false,
  showDescription = false,
  className,
}: {
  compact?: boolean;
  showDescription?: boolean;
  className?: string;
}) {
  const { govDegree, setGovDegree } = useRagamTheme();
  const active = GOV_DEGREES_BY_ID[govDegree];

  return (
    <div className={cn("min-w-0 space-y-2", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Gov Degree:
        </span>
        <div
          role="radiogroup"
          aria-label="Government formality degree"
          className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-muted/50 p-0.5"
        >
          {GOV_DEGREES.map((deg) => {
            const selected = govDegree === deg.id;
            return (
              <button
                key={deg.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setGovDegree(deg.id)}
                title={`${deg.percent}% ${deg.label} — ${deg.tagline}`}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium transition-all",
                  selected
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                )}
              >
                <span className="font-mono text-[10px] opacity-80">{deg.percent}%</span>
                <span>{compact ? deg.shortLabel : deg.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showDescription && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/80 bg-muted/35 px-3 py-2 text-[11px] text-muted-foreground">
          <p className="min-w-0 leading-relaxed">
            <strong className="font-semibold text-foreground">
              {active.percent}% {active.label}:
            </strong>{" "}
            {active.tagline}
          </p>
          <span className="shrink-0 font-mono text-[10px] text-primary-ink">
            data-ragam-gov=&quot;{active.id}&quot;
          </span>
        </div>
      )}
    </div>
  );
}
