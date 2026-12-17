
"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/ui/icon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { useScanProgress } from "../../hooks/use-scan-progress";

import { Badge } from "@/components/ui/badge";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { iconButtonVariants } from "@/components/ui/icon-button";

import { cn } from "@/lib/utils/cn";

const LOG_TONE = {
  gn: "text-success-text",
  bl: "text-info-text",
  red: "text-primary-bright",
} as const;

const SCAN_TYPES = {
  quick: "Quick",
  standard: "Standard",
  deep: "Deep",
} as const;

type ScanType = keyof typeof SCAN_TYPES;

type CSSProgress = CSSProperties & {
  "--p": string;
};

interface Props {
  scanId: string;
  url: string;
  type: ScanType;
  startedAt?: string;
}

interface DetailRowProps {
  label: string;
  children: ReactNode;
}

interface StatItemProps {
  icon: "layers" | "bug" | "code" | "clock";
  value: string | number;
  label: string;
}

function DetailRow({ label, children }: DetailRowProps) {
  return (
    <div className="flex justify-between gap-3 border-b border-border/50 py-3 last:border-0 max-sm:py-[7px]">
      <span className="shrink-0 text-muted-foreground">
        {label}
      </span>

      <span className="min-w-0 text-end [overflow-wrap:anywhere]">
        {children}
      </span>
    </div>
  );
}

function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-field border border-border bg-primary/5 p-3 max-sm:gap-2 max-sm:p-2.5">
      <Icon
        name={icon}
        className="size-[26px] flex-none text-primary-bright max-sm:size-[22px]"
      />

      <span className="min-w-0">
        <b className="block text-[1.375rem] leading-tight tabular-nums max-sm:text-[19px]">
          {value}
        </b>

        <small className="block text-xs text-muted-foreground">
          {label}
        </small>
      </span>
    </div>
  );
}

export function ScanProgressView({
  scanId,
  url,
  type,
  startedAt,
}: Props) {
  const t = useTranslations("scans.progress");
  const ts = useTranslations("scans");
  const tc = useTranslations("common");
  const tn = useTranslations("navigation.breadcrumbs");

  const format = useFormatter();

  const {
    percent,
    done,
    elapsed,
    eta,
    logs,
    stages,
    stats,
  } = useScanProgress(url);

  const logRef = useRef<HTMLDivElement>(null);
  const announced = useRef(false);

  const safePercent = Number.isFinite(percent)
    ? Math.min(100, Math.max(0, percent))
    : 0;

  const typeKey = SCAN_TYPES[type] ?? SCAN_TYPES.standard;

  const startedAtDate = startedAt
    ? new Date(startedAt)
    : null;

  const formattedStartedAt =
    startedAtDate &&
    !Number.isNaN(startedAtDate.getTime())
      ? format.dateTime(startedAtDate, "dateTime")
      : "—";

  const progressStyle: CSSProgress = {
    "--p": `${safePercent}%`,
  };

  // Keep logs at the bottom only when the user is already near it.
  useEffect(() => {
    const container = logRef.current;

    if (!container) return;

    const isNearBottom =
      container.scrollHeight -
        container.scrollTop -
        container.clientHeight <
      80;

    if (isNearBottom) {
      container.scrollTop = container.scrollHeight;
    }
  }, [logs]);

  // Show completion notification once.
  useEffect(() => {
    if (!done || announced.current) return;

    announced.current = true;

    toast.success(t("completedToast"));
  }, [done, t]);

  return (
    <>
      {/* Breadcrumb */}
      <nav
        className="flex flex-wrap items-center gap-2.5"
        aria-label={tn("label")}
      >
        <Link
          href="/scans/history"
          className={iconButtonVariants({ tone: "danger" })}
          aria-label={t("backToHistory")}
        >
          <Icon name="arrowL" />
        </Link>

        <Link
          href="/scans/history"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {t("breadcrumb.scans")}
        </Link>

        <Icon
          name="chevR"
          className="text-muted-foreground"
        />

        <b className="tabular-nums">#{scanId}</b>
      </nav>

      {/* Main Layout */}
      <div
        className={cn(
          "grid grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] gap-3.5",
          "max-wide:grid-cols-1",
          "max-sm:gap-2.5",
        )}
      >
        {/* Main Column */}
        <div className="flex min-w-0 flex-col gap-3.5">
          {/* Progress Overview */}
          <section
            className={cardVariants()}
            aria-label={t("progressLabel")}
          >
            <div className="flex flex-wrap items-center gap-5.5">
              {/* Circular Progress */}
              <div
                className={cn(
                  "grid size-[150px] flex-none place-items-center rounded-full",
                  "bg-[radial-gradient(circle,var(--surface-inset)_58%,transparent_59%),conic-gradient(var(--primary-bright)_var(--p),rgb(var(--primary-rgb)/0.18)_0)]",
                  "shadow-[0_0_40px_-8px_var(--glow)]",
                  "[direction:ltr]",
                  "max-sm:size-[92px]",
                )}
                style={progressStyle}
                role="img"
                aria-label={`${safePercent}%`}
              >
                <span className="text-primary-bright">
                  <Icon
                    name="shieldcheck"
                    className="size-[60px] [stroke-width:1.5] max-sm:size-11"
                  />
                </span>
              </div>

              {/* Progress Information */}
              <div className="min-w-[240px] flex-1">
                <div className="flex items-center justify-between gap-2.5">
                  <h2 className="flex items-center gap-2.5 text-xl font-semibold sm:text-2xl">
                    <span
                      className={
                        done
                          ? "text-success-text"
                          : "text-primary-bright"
                      }
                    >
                      <Icon name={done ? "check" : "pulse"} />
                    </span>

                    {done
                      ? t("title.done")
                      : t("title.running")}
                  </h2>

                  <b className="text-2xl tabular-nums sm:text-3xl">
                    {safePercent}%
                  </b>
                </div>

                <p className="mb-3 mt-1 text-sm text-muted-foreground">
                  {done
                    ? t("subtitle.done", {
                        count: stats.potential,
                      })
                    : t("subtitle.running")}
                </p>

                {/* Linear Progress */}
                <div
                  className="bar"
                  style={progressStyle}
                  role="progressbar"
                  aria-valuenow={safePercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={t("progressLabel")}
                  aria-valuetext={`${safePercent}%`}
                >
                  <i />
                </div>

                {/* Time Information */}
                <div className="mt-3.5 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Icon name="clock" />
                    {t("elapsed")}

                    <span className="tabular-nums">
                      {elapsed}
                    </span>
                  </span>

                  <span className="flex items-center gap-2">
                    <Icon name="hourglass" />
                    {t("estimated")}

                    <span className="tabular-nums">
                      ~{eta}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Scan Stages */}
            <div
              className={cn(
                "stages relative mt-[22px] grid grid-cols-5 text-center",
                "max-sm:mt-4 max-sm:grid-cols-1 max-sm:gap-3 max-sm:text-start",
              )}
            >
              {stages.map((stage) => (
                <div
                  key={stage.key}
                  className={cn(
                    "stg relative flex flex-col items-center gap-1.5 text-[13px]",
                    "before:absolute before:end-1/2 before:top-[22px]",
                    "before:z-0 before:h-0.5 before:w-full",
                    "before:bg-control-off before:content-['']",
                    "first:before:hidden",
                    "max-sm:flex-row max-sm:gap-3",
                    "max-sm:before:hidden",
                    stage.state === "done" &&
                      "done before:bg-success",
                    stage.state === "now" &&
                      "now before:bg-linear-to-r before:from-success before:to-primary-bright",
                  )}
                >
                  <span
                    className={cn(
                      "c relative z-[1] grid size-11 flex-none place-items-center",
                      "rounded-full border-2 border-[var(--control-edge)]",
                      "bg-surface-inset text-muted-foreground",
                      "max-sm:size-9",
                      stage.state === "done" &&
                        "border-success text-success",
                      stage.state === "now" &&
                        "border-primary-bright text-primary-bright shadow-[0_0_16px_var(--glow)]",
                    )}
                  >
                    <Icon
                      name={
                        stage.state === "done"
                          ? "check"
                          : stage.icon
                      }
                    />
                  </span>

                  <div className="flex min-w-0 flex-col gap-0.5">
                    <b className="font-semibold max-sm:text-sm">
                      {t(`stages.${stage.key}`)}
                    </b>

                    <small className="text-muted-foreground">
                      {t(`stageState.${stage.state}`)}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Scan Logs */}
          <section className={cardVariants()}>
            <div className={cardHeaderVariants()}>
              <h3>
                <Icon name="terminal" />
                {t("logsTitle")}
              </h3>

              <Badge variant={done ? "success" : "brand"}>
                {!done && (
                  <span className="size-2 rounded-full bg-success" />
                )}

                {done
                  ? tc("status.Completed")
                  : t("runningBadge")}
              </Badge>
            </div>

            <div
              ref={logRef}
              className={cn(
                "logs max-h-[300px] overflow-auto",
                "font-mono text-[13px] leading-normal",
                "max-sm:max-h-60 max-sm:text-xs",
                "[&_div]:flex [&_div]:items-center",
                "[&_div]:gap-3.5 [&_div]:border-b",
                "[&_div]:border-border/50",
                "[&_div]:px-1 [&_div]:py-2",
                "max-sm:[&_div]:gap-2",
                "max-sm:[&_div]:px-0.5",
                "max-sm:[&_div]:py-1.5",
                "[&_time]:shrink-0 [&_time]:text-muted-foreground",
                "[&_.ico]:size-4",
              )}
              role="log"
              aria-live="off"
              aria-label={t("logsLabel")}
              tabIndex={0}
            >
              {logs.map((log) => (
                <div key={log.at}>
                  <time className="shrink-0">
                    {log.time}
                  </time>

                  <span className={LOG_TONE[log.tone]}>
                    <Icon name={log.icon} />
                  </span>

                  <span className="min-w-0 break-words">
                    {t(`logs.${log.key}`, log.values)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="flex min-w-0 flex-col gap-3.5">
          {/* Scan Details */}
          <section className={cardVariants()}>
            <div className={cn(cardHeaderVariants(), "mb-1.5")}>
              <h3>
                <Icon name="info" />
                {t("details.title")}
              </h3>
            </div>

            <DetailRow label={t("details.scanId")}>
              #{scanId}
            </DetailRow>

            <DetailRow label={t("details.target")}>
              <span dir="ltr">{url}</span>
            </DetailRow>

            <DetailRow label={t("details.type")}>
              {ts("typeScan", {
                type: ts(`types.${typeKey}`),
              })}
            </DetailRow>

            <DetailRow label={t("details.startedAt")}>
              {formattedStartedAt}
            </DetailRow>

            <DetailRow label={t("details.status")}>
              <Badge variant={done ? "success" : "brand"}>
                <Icon
                  name={done ? "check" : "pulse"}
                  size="sm"
                />

                {done
                  ? tc("status.Completed")
                  : t("stageState.now")}
              </Badge>
            </DetailRow>
          </section>

          {/* Scan Statistics */}
          <section className={cardVariants()}>
            <div className={cardHeaderVariants()}>
              <h3>
                <Icon name="chart" />
                {t("stats.title")}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5 max-sm:gap-2">
              <StatItem
                icon="layers"
                value={stats.endpoints}
                label={t("stats.endpoints")}
              />

              <StatItem
                icon="bug"
                value={stats.potential}
                label={t("stats.potential")}
              />

              <StatItem
                icon="code"
                value={stats.tests}
                label={t("stats.tests")}
              />

              <StatItem
                icon="clock"
                value={eta}
                label={t("stats.eta")}
              />
            </div>
          </section>

          {/* What's Happening */}
          <section className={cardVariants()}>
            <div className={cardHeaderVariants()}>
              <h3>
                <Icon name="bulb" />
                {t("happening.title")}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("happening.text")}
            </p>

            {done && (
              <div className="mt-3.5">
                <Link
                  href={`/scans/${scanId}/results`}
                  className={buttonVariants({
                    variant: "primary",
                    block: true,
                  })}
                >
                  {t("happening.viewResults")}
                  <Icon name="arrowR" />
                </Link>
              </div>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
