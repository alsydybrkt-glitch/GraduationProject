"use client";

import type { KeyboardEvent } from "react";
import { useFormatter, useTranslations } from "next-intl";

import { RiskValue } from "@/components/shared/data-display/risk-score";
import { StatusBadge } from "@/components/shared/data-display/status-badge";
import { Icon } from "@/components/ui/icon";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { Scan } from "../types/scan.types";
import { scanHref } from "../utils/scan-links";
import { ReportDownloadButton } from "./report-download-button";

const metricClass =
  "inline-flex items-center gap-1.5 rounded-card-compact border border-border bg-surface-inset px-2.5 py-1 text-xs text-muted-foreground [&_.ico]:size-3.5 [&_b]:text-base [&_b]:font-semibold [&_b]:text-foreground [&_small]:text-xs [&_small]:text-muted-foreground";

const actionClass =
  "act inline-grid size-9 flex-none place-items-center rounded-lg border border-primary/35 bg-primary/10 text-primary-bright transition-colors duration-fast ease-standard hover:border-primary/60 hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

interface ScanCardProps {
  scan: Scan;
}

export function ScanCard({ scan }: ScanCardProps) {
  const t = useTranslations("scans");
  const td = useTranslations("dashboard.failureReasons");
  const format = useFormatter();
  const router = useRouter();

  const done = scan.status === "Completed";
  const running = scan.status === "Running";
  const href = scanHref(scan);

  const startedAt = new Date(scan.startedAt);
  const hasValidDate = !Number.isNaN(startedAt.getTime());

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      router.push(href);
    }
  };

  return (
    <article
      className={cn(
        "rounded-card border-border bg-surface flex min-w-0 flex-col gap-2 border p-3",
        "duration-fast ease-standard transition-colors",
        "hover:border-border-strong",
        "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        "motion-reduce:transition-none",
      )}
      onClick={() => router.push(href)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={t("viewScan", { id: scan.id })}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="text-foreground flex-none text-sm font-semibold tracking-tight">#{scan.id}</span>

        <span className="text-muted-foreground min-w-0 flex-1 truncate text-xs">
          {hasValidDate ? `${format.dateTime(startedAt, "short")} · ${format.dateTime(startedAt, "time")}` : "—"}
        </span>

        <span className="flex-none">
          <StatusBadge status={scan.status} />
        </span>
      </div>

      <div className="text-text-strong flex min-w-0 items-center gap-2 text-base font-medium">
        <span className="text-primary-bright flex-none">
          <Icon name="globe" />
        </span>

        <bdi dir="auto" className="min-w-0 flex-1 truncate">
          {scan.target}
        </bdi>
      </div>

      <div className="border-border-strong flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-dashed pt-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {done ? (
            <>
              <span className={metricClass}>
                <Icon name="bug" />
                <b className="tabular-nums">{format.number(scan.findings ?? 0, "integer")}</b>
                <small>{t("card.findings")}</small>
              </span>

              <RiskValue score={scan.riskScore} />
            </>
          ) : running ? (
            <div className="flex items-center gap-2" role="status" aria-label={t("card.inProgress")}>
              <span aria-hidden="true" className="rounded-pill bg-surface-raised relative h-1.5 w-[72px] overflow-hidden">
                <span className="rounded-pill from-primary to-primary-bright absolute inset-y-0 start-0 w-2/5 animate-[scrun_1.4s_ease-in-out_infinite_alternate] bg-linear-to-r motion-reduce:animate-none rtl:animate-[scrun-rtl_1.4s_ease-in-out_infinite_alternate]" />
              </span>

              <small className="text-muted-foreground text-xs">{t("card.scanning")}</small>
            </div>
          ) : (
            <span className={cn(metricClass, "text-danger-text")} role="status">
              <Icon name="alert" />
              <small className="text-danger-text">{td("TARGET_UNREACHABLE")}</small>
            </span>
          )}
        </div>

        <div className="flex flex-none items-center gap-1.5">
          <Link className={actionClass} href={href} aria-label={t("viewScan", { id: scan.id })} onClick={(event) => event.stopPropagation()}>
            <Icon name="eye" />
          </Link>

          {done ? (
            <span onClick={(event) => event.stopPropagation()}>
              <ReportDownloadButton scanId={scan.id} />
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
