import { Icon, type IconName } from "@/components/ui/icon";
import { cardVariants } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  icon: IconName;
  value: number | string;
  label: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
  delta?: string;
  tone?: "default" | "ok";
  /** Amber icon tile (running / pending). */
  amber?: boolean;
  /** Muted percentage shown instead of a delta chip, e.g. "(79.2%)". */
  pct?: string;
  deltaTone?: "default" | "red";
}

export function StatCard({ icon, value, label, className, valueClassName, labelClassName, delta, pct, amber, tone = "default", deltaTone = "default" }: StatCardProps) {
  return (
    <div className={cn(cardVariants(), "stat max-shell:gap-2.5 max-shell:p-3 max-2xs:px-2.5 relative flex items-center gap-3.5 p-4", className)}>
      <div
        className={cn(
          "ib border-primary/35 bg-primary/16 text-primary-bright grid size-[54px] flex-none place-items-center rounded-lg border [&_.ico]:size-[26px]",
          "max-shell:size-11 max-sm:size-10 max-sm:rounded-md max-sm:[&_.ico]:size-5",
          tone === "ok" && "border-success/40 bg-success/12 text-success-text",
          amber && "border-warning/40 bg-warning/12 text-warning-text",
        )}
      >
        <Icon name={icon} />
      </div>
      <div className="min-w-0">
        <div className={cn("v max-shell:text-[1.375rem] max-2xs:text-lg text-[1.75rem] leading-none font-bold tabular-nums max-sm:text-xl", valueClassName)} title={String(value)}>
          {value}
        </div>
        <div className={cn("l text-muted-foreground mt-1 max-sm:mt-0.5 max-sm:text-xs max-sm:leading-tight", labelClassName)} title={label}>
          {label}
        </div>
      </div>
      {delta ? (
        <span
          className={cn(
            "d rounded-pill absolute end-2.5 top-2.5 inline-flex items-center gap-[3px] px-2 py-0.5 text-xs font-semibold max-sm:end-2 max-sm:top-2 max-sm:px-1.5 max-sm:py-px max-sm:text-[11px]",
            deltaTone === "red" ? "bg-primary/14 text-primary-bright" : "bg-success/14 text-success-text",
          )}
        >
          <Icon name="arrowUp" size="sm" />
          {delta}
        </span>
      ) : pct ? (
        <span className="pct text-muted-foreground ms-auto self-end max-sm:absolute max-sm:end-2.5 max-sm:top-2 max-sm:m-0 max-sm:text-[11px]">{pct}</span>
      ) : null}
    </div>
  );
}
