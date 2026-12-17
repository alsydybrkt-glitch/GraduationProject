import { cva } from "class-variance-authority";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";
import type { Severity } from "@/features/scans/types/scan.types";

/** Solid chart colours (donut, bars, dots). CSS variables, so they follow the active theme. */
export const SEVERITY_COLORS: Record<Severity, string> = {
  Critical: "var(--chart-critical)",
  High: "var(--chart-high)",
  Medium: "var(--chart-medium)",
  Low: "var(--chart-low)",
  Informational: "var(--chart-info)",
};

export const severityBadgeVariants = cva("sev inline-flex min-w-[76px] items-center justify-center rounded-pill px-3 py-1 text-xs font-bold", {
  variants: {
    severity: {
      Critical: "bg-severity-critical text-primary-foreground shadow-[0_0_14px_-2px_rgb(var(--primary-rgb)/0.6)]",
      High: "border border-primary-bright/50 bg-primary-bright/18 text-danger-text",
      Medium: "border border-warning/50 bg-warning/18 text-warning-text",
      Low: "border border-[rgb(var(--caution-rgb)/0.45)] bg-[rgb(var(--caution-rgb)/0.15)] text-[var(--caution-text)]",
      Informational: "border border-[rgb(var(--neutral-rgb)/0.5)] bg-[rgb(var(--neutral-rgb)/0.2)] text-text-soft",
    },
  },
});

/** Text-only severity colour (CVSS value, severity label). */
export const SEVERITY_TEXT: Record<Severity, string> = {
  Critical: "text-danger-text",
  High: "text-danger-text",
  Medium: "text-warning-text",
  Low: "text-[var(--caution-text)]",
  Informational: "text-muted-foreground",
};

export function SeverityBadge({ severity, label, className }: { severity: Severity; label?: string; className?: string }) {
  const t = useTranslations("common.severity");
  return <span className={cn(severityBadgeVariants({ severity }), className)}>{label ?? t(severity)}</span>;
}
