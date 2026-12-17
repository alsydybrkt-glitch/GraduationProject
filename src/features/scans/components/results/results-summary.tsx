import { useFormatter, useTranslations } from "next-intl";

import { SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { browserTileClass, scoreRingClass } from "@/components/shared/data-display/score-ring";

import { Icon, type IconName } from "@/components/ui/icon";
import { cardVariants } from "@/components/ui/card";

import type { Severity } from "@/features/scans/types/scan.types";

import { cn } from "@/lib/utils/cn";

interface SeverityCount {
  severity: Severity;
  icon: IconName;
  count: number;
  color: string;
}

interface ResultsSummaryProps {
  scanId: string;
  url?: string;
  startedAt?: string;
  duration?: string;
  score?: number;
}

const SEVERITY_COUNTS: SeverityCount[] = [
  {
    severity: "Critical",
    icon: "shield",
    count: 5,
    color: "var(--chart-critical)",
  },
  {
    severity: "High",
    icon: "alert",
    count: 8,
    color: "var(--chart-high)",
  },
  {
    severity: "Medium",
    icon: "alert",
    count: 7,
    color: "var(--chart-medium)",
  },
  {
    severity: "Low",
    icon: "info",
    count: 5,
    color: "var(--chart-low)",
  },
  {
    severity: "Informational",
    icon: "info",
    count: 3,
    color: "var(--chart-info)",
  },
];

const DEFAULT_SUMMARY = {
  url: "https://example.com",
  startedAt: "2025-01-20T10:24:00",
  duration: "02:18",
  score: 8.9,
  severity: "High",
} as const;

const RISK_LEVELS = {
  Critical: "hi",
  High: "hi",
  Medium: "mid",
  Low: "lo",
  Informational: "lo",
} as const;

function SeverityStatistics() {
  const format = useFormatter();
  const t = useTranslations("common.severity");

  return (
    <div className={cn("sevs grid grid-cols-[repeat(5,minmax(60px,1fr))] gap-2", "max-sm:grid-cols-5]", "max-2xs:gap-1 max-sm:gap-1.25")}>
      {SEVERITY_COUNTS.map((item) => (
        <div
          key={item.severity}
          className={cn(
            " rounded-field border-border bg-surface-inset border",
            "px-2 py-3.5 text-center",
            "max-sm:px-0.5 max-sm:py-2",
            "[&_svg]:mx-auto [&_svg]:mb-1",
            "[&_svg]:size-7",
            "max-sm:[&_svg]:size-5.5",
            "[&_b]:block [&_b]:text-[1.5rem]",
            "[&_b]:leading-[1.1]",
            "max-sm:[&_b]:text-[19px]",
            "[&_small]:text-muted-foreground",
            "max-sm:[&_small]:text-[11px]",
          )}
          style={{
            borderColor: `color-mix(in srgb, ${item.color} 33%, transparent)`,
          }}
        >
          <span className="flex justify-center" style={{ color: item.color }}>
            <Icon name={item.icon} />
          </span>

          <b className="tabular-nums">{format.number(item.count, "integer")}</b>

          <small>{t(item.severity)}</small>
        </div>
      ))}
    </div>
  );
}

function ScanMetadata({ scanId, url, startedAt, duration }: Required<Pick<ResultsSummaryProps, "scanId" | "url" | "startedAt" | "duration">>) {
  const t = useTranslations("scans.results.summary");
  const format = useFormatter();

  const date = new Date(startedAt);

  const formattedDate = Number.isNaN(date.getTime()) ? "—" : format.dateTime(date, "dateTime");

  return (
    <div className="flex min-w-0 items-center gap-4">
      <div className={browserTileClass}>
        <Icon name="globe" />
      </div>

      <div className="min-w-0">
        <h2 className="text-2xl font-semibold tabular-nums">#{scanId}</h2>

        <p className="truncate text-sm" dir="ltr" title={url}>
          {url}
        </p>

        <div className="text-muted-foreground mt-0.75 flex items-center gap-1.5 text-sm">
          <Icon name="calendar" size="sm" />

          <time dateTime={startedAt}>{formattedDate}</time>
        </div>

        <div className="text-muted-foreground flex items-center gap-1.5 text-sm">
          <Icon name="clock" size="sm" />

          {t("duration", { value: duration })}
        </div>
      </div>
    </div>
  );
}

function RiskScore({ score, severity }: { score: number; severity: Severity }) {
  const t = useTranslations("scans.results.summary");
  const tc = useTranslations("common");
  const format = useFormatter();

  const safeScore = Number.isFinite(score) ? Math.min(10, Math.max(0, score)) : 0;

  const formattedScore = format.number(safeScore, "score");

  const riskLevel = RISK_LEVELS[severity];

  return (
    <>
      <div
        className={scoreRingClass}
        style={{ "--s": safeScore } as React.CSSProperties}
        role="img"
        aria-label={tc("risk.aria", {
          caption: tc("risk.score"),
          score: formattedScore,
        })}
      >
        <div>
          <b className="text-primary-bright tabular-nums">{formattedScore}</b>

          <small>{t("scoreLabel")}</small>
        </div>
      </div>

      <div className="min-w-0">
        <SeverityBadge severity={severity} className="mb-2" />

        <p className="text-text-soft">{t(`level.${riskLevel}`)}</p>
      </div>
    </>
  );
}

export function ResultsSummary({
  scanId,
  url = DEFAULT_SUMMARY.url,
  startedAt = DEFAULT_SUMMARY.startedAt,
  duration = DEFAULT_SUMMARY.duration,
  score = DEFAULT_SUMMARY.score,
}: ResultsSummaryProps) {
  return (
    <section
      className={cn(
        cardVariants(),
        "sumcard grid grid-cols-[auto_auto_minmax(0,1fr)_auto]",
        "items-center gap-[22px]",
        "max-[1320px]:grid-cols-[minmax(0,1fr)_auto]",
        "max-[1320px]:[&_.sevs]:col-span-full",
        "max-sm:grid-cols-1 max-sm:gap-3",
      )}
      aria-label="Scan results summary"
    >
      <ScanMetadata scanId={scanId} url={url} startedAt={startedAt} duration={duration} />

      <RiskScore score={score} severity={DEFAULT_SUMMARY.severity} />

      <SeverityStatistics />
    </section>
  );
}
