import { Icon, type IconName } from "@/components/ui/icon";
import { cardVariants } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  icon: IconName;
  value: number | string;
  label: string;
  delta?: string;
  tone?: "default" | "ok";
  /** Amber icon tile (running / pending). */
  amber?: boolean;
  /** Muted percentage shown instead of a delta chip, e.g. "(79.2%)". */
  pct?: string;
  deltaTone?: "default" | "red";
}

export function StatCard({ icon, value, label, delta, pct, amber, tone = "default", deltaTone = "default" }: StatCardProps) {
  return (
    <div className={cn(cardVariants(), "stat relative flex items-center gap-3.5 p-4 max-shell:gap-2.5 max-shell:p-3 max-2xs:px-2.5")}>
      <div
        className={cn(
          "ib grid size-[54px] flex-none place-items-center rounded-lg border border-primary/35 bg-primary/16 text-primary-bright [&_.ico]:size-[26px]",
          "max-shell:size-11 max-sm:size-10 max-sm:rounded-md max-sm:[&_.ico]:size-5",
          tone === "ok" && "border-success/40 bg-success/12 text-success-text",
          amber && "border-warning/40 bg-warning/12 text-warning-text",
        )}
      >
        <Icon name={icon} />
      </div>
      <div className="max-sm:min-w-0">
        <div className="v text-[1.75rem] font-bold leading-none tabular-nums max-shell:text-[1.375rem] max-sm:text-xl max-2xs:text-lg">{value}</div>
        <div className="l mt-1 text-muted-foreground max-sm:mt-0.5 max-sm:text-xs max-sm:leading-tight">{label}</div>
      </div>
      {delta ? (
        <span
          className={cn(
            "d absolute end-2.5 top-2.5 inline-flex items-center gap-[3px] rounded-pill px-2 py-0.5 text-xs font-semibold max-sm:end-2 max-sm:top-2 max-sm:px-1.5 max-sm:py-px max-sm:text-[11px]",
            deltaTone === "red" ? "bg-primary/14 text-primary-bright" : "bg-success/14 text-success-text",
          )}
        >
          <Icon name="arrowUp" size="sm" />
          {delta}
        </span>
      ) : pct ? (
        <span className="pct ms-auto self-end text-muted-foreground max-sm:absolute max-sm:end-2.5 max-sm:top-2 max-sm:m-0 max-sm:text-[11px]">{pct}</span>
      ) : null}
    </div>
  );
}
