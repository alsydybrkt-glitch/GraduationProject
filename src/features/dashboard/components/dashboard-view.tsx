"use client";

import { useMemo, type ReactNode, type ComponentProps } from "react";
import { useFormatter, useTranslations } from "next-intl";

import { RiskRing } from "@/components/shared/data-display/risk-score";
import { SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { SeverityDonut, SeverityLegend } from "@/components/shared/data-display/severity-donut";
import { StatCard } from "@/components/shared/data-display/stat-card";
import { barRowClass, barRowLabelClass, barRowTrackClass, barRowValueClass } from "@/components/shared/data-display/bar-row";

import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";

import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

import { Button, buttonVariants } from "@/components/ui/button";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { checkGridClass } from "@/components/ui/check-grid";
import { Icon } from "@/components/ui/icon";

import { ScanCard } from "@/features/scans/components/scan-card";
import { ScansTable } from "@/features/scans/components/scans-table";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";
import { riskLevel } from "@/lib/utils/risk";

import { useDashboard } from "../hooks/use-dashboard";

import { ScanActivityChart } from "./scan-activity-chart";

// --------------------------------------------------
// Types
// --------------------------------------------------

type IconName = ComponentProps<typeof Icon>["name"];

type DashboardData = NonNullable<ReturnType<typeof useDashboard>["data"]>;

// --------------------------------------------------
// Shared Components
// --------------------------------------------------

function SectionTitle({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <h3 className="flex min-w-0 items-center gap-2">
      <Icon name={icon} className="text-primary-bright shrink-0" />

      <span className="min-w-0">{children}</span>
    </h3>
  );
}

function ViewAll({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-primary-bright hover:text-primary focus-visible:ring-ring inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <span>{children}</span>

      <Icon name="arrowR" size="sm" />
    </Link>
  );
}

function DashboardSection({ icon, title, action, children, className }: { icon: IconName; title: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn(cardVariants(), "min-w-0", className)}>
      <div className={cn(cardHeaderVariants(), "flex-wrap")}>
        <SectionTitle icon={icon}>{title}</SectionTitle>

        {action}
      </div>

      {children}
    </section>
  );
}

// --------------------------------------------------
// Dashboard View
// --------------------------------------------------

export function DashboardView() {
  const t = useTranslations("dashboard");
  const tc = useTranslations("common");
  const format = useFormatter();

  const { data, isPending, isError, refetch } = useDashboard();

  if (isPending) {
    return <LoadingState variant="dash" />;
  }

  if (isError || !data) {
    return (
      <ErrorState
        title={t("loadError.title")}
        description={t("loadError.description")}
        action={
          <Button variant="outline" onClick={() => void refetch()}>
            <Icon name="refresh" />
            {tc("actions.tryAgain")}
          </Button>
        }
      />
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 max-sm:gap-3">
      <DashboardStats data={data} />

      <DashboardOverview data={data} />

      <DashboardActivity data={data} />

      <DashboardInsights data={data} />
    </div>
  );
}

// --------------------------------------------------
// Dashboard Stats
// --------------------------------------------------

function DashboardStats({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");
  const format = useFormatter();

  return (
    <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }}>
      {data.stats.map(({ id, deltaPercent, ...stat }) => (
        <StatCard key={id} {...stat} label={t(`stats.${id}`)} delta={deltaPercent === undefined ? undefined : format.number(deltaPercent / 100, "deltaPercent")} />
      ))}
    </ResponsiveGrid>
  );
}

// --------------------------------------------------
// Dashboard Overview
// --------------------------------------------------

function DashboardOverview({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  return (
    <ResponsiveGrid columns={{ base: 1, md: 2, wide: 3 }}>
      <SeverityOverview data={data} />

      <ActivityOverview data={data} />

      <NewScanCard />
    </ResponsiveGrid>
  );
}

// --------------------------------------------------
// Severity Overview
// --------------------------------------------------

function SeverityOverview({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  return (
    <DashboardSection icon="layers" title={t("severityTitle")}>
      <div className="flex min-w-0 flex-wrap items-center gap-5 max-sm:justify-center max-sm:gap-3">
        <SeverityDonut counts={data.severity} size={170} />

        <div className="min-w-0 flex-1">
          <SeverityLegend counts={data.severity} />
        </div>
      </div>
    </DashboardSection>
  );
}

// --------------------------------------------------
// Activity Overview
// --------------------------------------------------

function ActivityOverview({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  return (
    <DashboardSection icon="chart" title={t("activityTitle")}>
      <div className="min-w-0">
        <ScanActivityChart points={data.activity} />
      </div>
    </DashboardSection>
  );
}

// --------------------------------------------------
// New Scan Card
// --------------------------------------------------

function NewScanCard() {
  const t = useTranslations("dashboard");

  return (
    <section
      className={cn(
        cardVariants(),
        `bg-surface flex min-w-0 flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_0,rgb(var(--primary-rgb)_/_.2),transparent_65%)] text-center`,
      )}
    >
      <div className="border-primary/20 bg-surface-inset text-primary-bright grid size-16 place-items-center rounded-2xl border" aria-hidden="true">
        <Icon name="shieldcheck" className="size-9" />
      </div>

      <div className="space-y-1">
        <h3 className="text-xl font-bold">{t("newScan.title")}</h3>

        <p className="text-muted-foreground text-sm">{t("newScan.text")}</p>
      </div>

      <Link
        href="/scans/new"
        className={buttonVariants({
          variant: "primary",
          block: true,
        })}
      >
        <Icon name="scan" />
        {t("newScan.cta")}
      </Link>
    </section>
  );
}

// --------------------------------------------------
// Dashboard Activity
// --------------------------------------------------

function DashboardActivity({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  return (
    <div className="max-wide:grid-cols-1 grid min-w-0 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-4 max-sm:gap-3">
      <RecentScans data={data} />

      <ActivityTimeline data={data} />
    </div>
  );
}

// --------------------------------------------------
// Recent Scans
// --------------------------------------------------

function RecentScans({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  return (
    <DashboardSection icon="file" title={t("recentScans")} action={<ViewAll href="/scans/history">{t("viewAllScans")}</ViewAll>}>
      {data.recentScans.length === 0 ? (
        <EmptyMessage message={t("recentScans")} />
      ) : (
        <>
          {/* Desktop and Tablet */}
          <div className="hidden min-w-0 sm:block [&_table]:min-w-0 [&_td]:px-1.5 [&_td]:whitespace-normal sm:[&_td:first-child]:whitespace-nowrap [&_td:nth-child(2)]:min-w-27.5 sm:[&_td:nth-child(2)]:max-w-42.5 sm:[&_td:nth-child(2)]:overflow-hidden sm:[&_td:nth-child(2)]:text-ellipsis sm:[&_td:nth-child(2)]:whitespace-nowrap min-[1101px]:max-[1499px]:[&_td:nth-last-child(2)]:hidden [&_th]:px-1.5 min-[1101px]:max-[1499px]:[&_th:nth-last-child(2)]:hidden">
            <ScansTable scans={data.recentScans} />
          </div>

          {/* Mobile */}
          <div className="flex min-w-0 flex-col gap-2 sm:hidden">
            {data.recentScans.map((scan) => (
              <ScanCard key={scan.id} scan={scan} />
            ))}
          </div>
        </>
      )}
    </DashboardSection>
  );
}

// --------------------------------------------------
// Activity Timeline
// --------------------------------------------------

function ActivityTimeline({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");
  const format = useFormatter();

  const newestDay = useMemo(() => {
    if (data.timeline.length === 0) {
      return null;
    }

    const newest = Math.max(...data.timeline.map((event) => new Date(event.at).getTime()));

    return Number.isFinite(newest) ? new Date(newest).toDateString() : null;
  }, [data.timeline]);

  const eventTime = (at: string) => {
    const date = new Date(at);

    if (!Number.isFinite(date.getTime())) {
      return "—";
    }

    return format.dateTime(date, date.toDateString() === newestDay ? "time" : "short");
  };

  return (
    <DashboardSection icon="pulse" title={t("timelineTitle")} action={<ViewAll href="/scans/history">{t("viewAll")}</ViewAll>}>
      {data.timeline.length === 0 ? (
        <EmptyMessage message={t("timelineTitle")} />
      ) : (
        <div className="flex min-w-0 flex-col gap-4 ps-1 max-sm:gap-3">
          {data.timeline.map((event) => (
            <div key={event.id} className="flex min-w-0 items-center gap-3">
              <span
                className={cn(
                  `grid size-9 shrink-0 place-items-center rounded-full border max-sm:size-8`,
                  event.tone === "ok" ? `border-success/30 bg-success/10 text-success-text` : `border-primary/30 bg-primary/10 text-primary-bright`,
                )}
              >
                <Icon name={event.icon} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold break-words">{t(`timeline.${event.kind}.title`, { id: event.scanId })}</p>

                <p className="text-muted-foreground mt-0.5 text-xs break-words">
                  {event.kind === "scanCompleted"
                    ? t("timeline.scanCompleted.detail", {
                        count: event.count,
                      })
                    : event.kind === "scanStarted"
                      ? t("timeline.scanStarted.detail")
                      : t(`failureReasons.${event.reason}`)}
                </p>
              </div>

              <time dateTime={event.at} className="text-muted-foreground shrink-0 text-xs max-sm:hidden">
                {eventTime(event.at)}
              </time>
            </div>
          ))}
        </div>
      )}
    </DashboardSection>
  );
}

// --------------------------------------------------
// Dashboard Insights
// --------------------------------------------------

function DashboardInsights({ data }: { data: DashboardData }) {
  return (
    <ResponsiveGrid columns={{ base: 1, md: 2, wide: 3 }}>
      <TopVulnerabilities data={data} />

      <RiskOverview data={data} />

      <SupportedFeatures data={data} />
    </ResponsiveGrid>
  );
}

// --------------------------------------------------
// Top Vulnerabilities
// --------------------------------------------------

function TopVulnerabilities({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");
  const tv = useTranslations("vulnerabilities.types");
  const format = useFormatter();

  const maxCount = Math.max(0, ...data.topVulnerabilities.map((item) => item.count));

  return (
    <DashboardSection icon="shield" title={t("topVulnerabilities")} action={<ViewAll href="/vulnerabilities">{t("viewAll")}</ViewAll>}>
      {data.topVulnerabilities.length === 0 ? (
        <EmptyMessage message={t("topVulnerabilities")} />
      ) : (
        <div className="flex flex-col gap-4">
          {data.topVulnerabilities.map((item) => {
            const percentage = maxCount > 0 ? (item.count / maxCount) * 100 : 0;

            return (
              <div key={item.type} className={barRowClass}>
                <span className={barRowLabelClass}>{tv(item.type)}</span>

                <span className={barRowTrackClass} role="progressbar" aria-label={tv(item.type)} aria-valuemin={0} aria-valuemax={maxCount} aria-valuenow={item.count}>
                  <i
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </span>

                <span className={barRowValueClass}>{format.number(item.count, "integer")}</span>
              </div>
            );
          })}
        </div>
      )}
    </DashboardSection>
  );
}

// --------------------------------------------------
// Risk Overview
// --------------------------------------------------

function RiskOverview({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  const risk = riskLevel(data.risk.score);

  return (
    <DashboardSection icon="pulse" title={t("riskOverview")}>
      <div className="flex min-w-0 flex-wrap items-center gap-5">
        <div className="shrink-0">
          <RiskRing score={data.risk.score} />
        </div>

        <div className="min-w-0 flex-1">
          <SeverityBadge severity="High" label={t(`risk.${risk}.label`)} className="mb-2" />

          <p className="text-muted-foreground text-sm leading-relaxed">{t(`risk.${risk}.description`)}</p>
        </div>
      </div>
    </DashboardSection>
  );
}

// --------------------------------------------------
// Supported Features
// --------------------------------------------------

function SupportedFeatures({ data }: { data: DashboardData }) {
  const t = useTranslations("dashboard");

  return (
    <DashboardSection icon="shieldcheck" title={t("supportedTitle")}>
      {data.supported.length === 0 ? (
        <EmptyMessage message={t("supportedTitle")} />
      ) : (
        <div className={cn(checkGridClass, "grid-cols-2")}>
          {data.supported.map((item) => (
            <div key={item} className="min-w-0 text-sm">
              <Icon name="check" className="text-success-text shrink-0" />

              <span className="break-words">{t(`supported.${item}`)}</span>
            </div>
          ))}
        </div>
      )}
    </DashboardSection>
  );
}

// --------------------------------------------------
// Empty Message
// --------------------------------------------------

function EmptyMessage({ message }: { message: string }) {
  const tc = useTranslations("common");

  return (
    <div className="border-border bg-surface-inset/50 flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center" role="status">
      <Icon name="inbox" className="text-muted-foreground size-6" />

      <p className="text-muted-foreground text-sm">{tc("states.empty")}</p>
    </div>
  );
}
