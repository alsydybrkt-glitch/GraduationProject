import { useFormatter, useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";
import { riskLevel } from "@/lib/utils/risk";
import { scoreRingClass } from "./score-ring";

const RISK_STYLE = {
  hi: "border-primary/40 bg-primary/14 text-danger-text",
  mid: "border-warning/40 bg-warning/14 text-warning-text",
  lo: "border-success/40 bg-success/14 text-success-text",
} as const;

/** Inline "8.9 /10" value used in tables and cards; "—" when there is no score yet. */
export function RiskValue({ score }: { score: number | null }) {
  const format = useFormatter();
  if (score == null) return <span className="text-muted-foreground">—</span>;
  return (
    <span className={cn("risk inline-block rounded-md border px-[9px] py-[3px] font-bold tabular", RISK_STYLE[riskLevel(score)])}>
      {format.number(score, "score")} <small className="font-medium opacity-70">/10</small>
    </span>
  );
}

/** Circular risk gauge. */
export function RiskRing({ score, size = 130, caption }: { score: number; size?: number; caption?: string }) {
  const t = useTranslations("common.risk");
  const format = useFormatter();
  const label = caption ?? t("score");
  return (
    <div
      className={scoreRingClass}
      style={{ "--s": score, width: size, height: size } as React.CSSProperties}
      role="img"
      aria-label={t("aria", { caption: label, score: format.number(score, "score") })}
    >
      <div>
        <b className="text-primary-bright">{format.number(score, "score")}</b>
        <small>{label}</small>
      </div>
    </div>
  );
}
