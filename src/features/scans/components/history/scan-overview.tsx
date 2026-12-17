"use client";

import { useFormatter, useTranslations } from "next-intl";

import { StatusBadge } from "@/components/shared/data-display/status-badge";

import { barRowClass, barRowLabelClass, barRowTrackClass, barRowValueClass } from "@/components/shared/data-display/bar-row";

import { browserTileClass } from "@/components/shared/data-display/score-ring";

import { Button, buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

import { cardVariants, cardHeaderVariants } from "@/components/ui/card";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { Scan } from "../../types/scan.types";
import { splitBySeverity } from "../../utils/severity-split";

type ScanOverviewProps = {
  scan: Scan;
};

const SEVERITY_CLASSES: Record<string, string> = {
  critical: "bg-severity-critical",
  high: "bg-severity-high",
  medium: "bg-severity-medium",
  low: "bg-severity-low",
  info: "bg-severity-info",
};

function getSeverityClass(severity: string) {
  return SEVERITY_CLASSES[severity.toLowerCase()] ?? "bg-muted";
}

function MetricCard({ icon, value, label }: { icon: "shield" | "clock"; value: string | number; label: string }) {
  return (
    <div className="rounded-field border-border bg-surface-inset flex min-w-0 items-center gap-2.5 border p-3.5 max-sm:p-3">
      <span className="text-primary-bright flex-none">
        <Icon name={icon} />
      </span>

      <div className="min-w-0">
        <b className="text-foreground block text-xl tabular-nums">{value}</b>

        <small className="text-muted-foreground block">{label}</small>
      </div>
    </div>
  );
}

export function ScanOverview({ scan }: ScanOverviewProps) {
  const t = useTranslations("scans.overview");
  const ts = useTranslations("scans");
  const tc = useTranslations("common.severity");

  const format = useFormatter();

  const isCompleted = scan.status === "Completed";
  const isRunning = scan.status === "Running";

  const split = splitBySeverity(scan.findings ?? 0);

  const maxSeverityCount = Math.max(1, ...split.map(({ count }) => count));

  const findingsValue = scan.findings == null ? "—" : format.number(scan.findings, "integer");

  const riskScoreValue = scan.riskScore == null ? "—" : format.number(scan.riskScore, "score");

  const startedAt = new Date(scan.startedAt);

  const validStartedAt = !Number.isNaN(startedAt.getTime());

  return (
    <aside className={cn(cardVariants(), "min-w-0")} aria-label={t("title")}>
      {/* Header */}

      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="file" />
          {t("title")}
        </h3>
      </div>

      {/* Scan Identity */}

      <div className="mb-3 flex min-w-0 items-center justify-between gap-2.5">
        <b className="text-foreground min-w-0 text-[22px] font-semibold break-all tabular-nums">#{scan.id}</b>

        <StatusBadge status={scan.status} />
      </div>

      {/* Target Information */}

      <div className="mb-3.5 flex min-w-0 items-center gap-3.5">
        <div className={cn(browserTileClass, "flex h-17.5 w-21.5 flex-none items-center justify-center")} aria-hidden="true">
          <Icon name="globe" />
        </div>

        <div className="min-w-0 flex-1">
          <b className="text-foreground block break-all">{scan.target}</b>

          <div className="text-muted-foreground">
            {ts("typeScan", {
              type: ts(`types.${scan.type}`),
            })}
          </div>

          <div className="text-muted-foreground text-sm">{validStartedAt ? format.dateTime(startedAt, "dateTime") : "—"}</div>

          <div className="text-muted-foreground flex items-center gap-1.5 text-sm">
            <Icon name="clock" size="sm" />

            {t("duration", {
              value: scan.duration ?? "—",
            })}
          </div>
        </div>
      </div>

      {/* Scan Metrics */}

      <div className="mb-3.5 grid grid-cols-2 gap-2.5 max-sm:gap-2">
        <MetricCard icon="shield" value={findingsValue} label={t("findings")} />

        <MetricCard icon="clock" value={riskScoreValue} label={t("riskScore")} />
      </div>

      {/* Severity Breakdown */}

      {isCompleted && (
        <section aria-labelledby="scan-severity-title" className="min-w-0">
          <b id="scan-severity-title" className="text-foreground mb-2 block">
            {t("bySeverity")}
          </b>

          <div className="space-y-1.5">
            {split.map(({ severity, count }) => {
              const percentage = (count / maxSeverityCount) * 100;

              const severityClass = getSeverityClass(severity);

              return (
                <div className={cn(barRowClass, "mx-0 my-0")} key={severity}>
                  <span className={cn("inline-block size-2.5 flex-none rounded-[3px]", severityClass)} aria-hidden="true" />

                  <span className={cn(barRowLabelClass, "flex-[0_0_96px]")}>{tc(severity)}</span>

                  <div className={barRowTrackClass} role="progressbar" aria-label={tc(severity)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
                    <i
                      className={cn("block h-full rounded-full transition-[width] duration-300", severityClass)}
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>

                  <span className={cn(barRowValueClass, "tabular-nums")}>{format.number(count, "integer")}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Actions */}

      {isCompleted ? (
        <div className="mt-3.5 flex flex-col gap-2.5 max-sm:mt-3">
          <Link
            className={buttonVariants({
              variant: "primary",
            })}
            href={`/scans/${scan.id}/results`}
          >
            <Icon name="eye" />
            {t("viewResults")}
            <Icon name="arrowR" />
          </Link>

          <Button variant="outline" disabled title={t("downloadReport")}>
            <Icon name="download" />
            {t("downloadReport")}
          </Button>

          <Link
            className={buttonVariants({
              variant: "outline",
            })}
            href={`/compare?a=${encodeURIComponent(scan.id)}`}
          >
            <Icon name="swap" />
            {t("compare")}
          </Link>
        </div>
      ) : (
        <div className="mt-3.5">
          <p className="text-muted-foreground text-sm">{isRunning ? t("stillRunning") : t("unreachable")}</p>

          <Link
            className={buttonVariants({
              variant: "primary",
              block: true,
            })}
            href={isRunning ? `/scans/${scan.id}/progress` : "/scans/new"}
          >
            {isRunning ? t("viewProgress") : t("tryAgain")}
          </Link>
        </div>
      )}
    </aside>
  );
}
