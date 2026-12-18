"use client";

import { useFormatter, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { Icon, type IconName } from "@/components/ui/icon";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import { cn } from "@/lib/utils/cn";

import { useAuditLog, useSystemState } from "../hooks/use-admin";
import { useAuditText } from "../hooks/use-admin-text";

import { ServicePill } from "./admin-pills";
import { AdminQuery } from "./admin-states";

/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

const STATS = [
  { key: "users", icon: "users", value: 1284, format: "integer", sub: 38 },
  { key: "today", icon: "scan", value: 96, format: "integer" },
  { key: "running", icon: "pulse", value: 7, format: "integer" },
  { key: "failure", icon: "alert", value: 0.031, format: "percent" },
] as const satisfies readonly {
  key: string;
  icon: IconName;
  value: number;
  format: "integer" | "percent";
  sub?: number;
}[];

const CHART_BASE_DATE = new Date(Date.UTC(2025, 0, 20));

const DAYS = [
  [-6, 82],
  [-5, 104],
  [-4, 97],
  [-3, 121],
  [-2, 110],
  [-1, 118],
  [0, 96],
] as const;

const CHART_MAX = Math.max(...DAYS.map(([, value]) => value));

const ATTENTION = [
  { key: "failed", icon: "alert", href: "/admin/scans", values: { count: 2 } },
  { key: "email", icon: "mail", href: "/admin/system", values: {} },
  {
    key: "unverified",
    icon: "user",
    href: "/admin/users",
    values: { count: 1, days: 8 },
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Shared Styles                                                              */
/* -------------------------------------------------------------------------- */

const PANEL_CLASS = cn(cardVariants(), "min-w-0 overflow-hidden");

const PANEL_HEADER_CLASS = cn(cardHeaderVariants(), "mb-3 flex flex-wrap items-center justify-between gap-3");

const PANEL_TITLE_CLASS = "flex min-w-0 items-center gap-2 text-base font-semibold text-text-strong";

/* -------------------------------------------------------------------------- */
/* Statistics                                                                 */
/* -------------------------------------------------------------------------- */

function StatCard({ stat }: { stat: (typeof STATS)[number] }) {
  const t = useTranslations("dashboard.admin");
  const format = useFormatter();

  const formattedValue = format.number(stat.value, stat.format === "percent" ? "percent" : "integer");

  return (
    <article className={cn(PANEL_CLASS, "group relative flex items-center gap-3.5 p-4 max-shell:gap-2.5 max-shell:p-3 max-2xs:px-2.5")}>
      <div
        className={cn(
          "grid size-[54px] flex-none place-items-center rounded-lg border border-primary/35",
          "bg-primary/16 text-primary-bright",
          "transition-colors duration-200",
          "group-hover:bg-primary/15",
          "max-shell:size-11 max-sm:size-10 max-sm:rounded-md [&_.ico]:size-[26px] max-sm:[&_.ico]:size-5",
        )}
        aria-hidden="true"
      >
        <Icon name={stat.icon} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-text-strong max-shell:text-[1.375rem] max-2xs:text-lg truncate text-[1.75rem] leading-none font-bold tracking-tight tabular-nums max-sm:text-xl">{formattedValue}</p>

        <p className="text-muted-foreground mt-1 leading-relaxed max-sm:mt-0.5 max-sm:text-xs max-sm:leading-tight">{t(`overview.stats.${stat.key}.label`)}</p>

        {"sub" in stat && <p className="text-success-text mt-1 text-xs font-semibold">{t("overview.stats.users.sub", { count: stat.sub })}</p>}
      </div>
    </article>
  );
}

function StatisticsSection() {
  return (
    <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }}>
      {STATS.map((stat) => (
        <StatCard key={stat.key} stat={stat} />
      ))}
    </ResponsiveGrid>
  );
}

/* -------------------------------------------------------------------------- */
/* Activity Chart                                                             */
/* -------------------------------------------------------------------------- */

function ActivityChart() {
  const t = useTranslations("dashboard.admin");
  const format = useFormatter();

  return (
    <section className={cn(PANEL_CLASS, "flex flex-col")}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="chart" className="text-primary-bright shrink-0" />
          {t("overview.chart.title")}
        </h2>
      </div>

      <div className="flex min-h-[190px] flex-1 items-end gap-2 pt-3 sm:gap-4" role="img" aria-label={t("overview.chart.aria")}>
        {DAYS.map(([offset, value]) => {
          const date = new Date(CHART_BASE_DATE);
          date.setUTCDate(date.getUTCDate() + offset);

          const percentage = (value / CHART_MAX) * 100;

          return (
            <div key={offset} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
              <span className="text-muted-foreground text-[10px] font-medium tabular-nums sm:text-xs">{format.number(value, "integer")}</span>

              <div className="bg-surface-inset flex h-28 w-full items-end overflow-hidden rounded-t-md sm:h-36">
                <div
                  className={cn("w-full rounded-t-md", "from-primary to-primary-bright bg-linear-to-t", "ease-standard transition-[height] duration-300")}
                  style={{ height: `${percentage}%` }}
                />
              </div>

              <span className="text-muted-foreground text-[10px] whitespace-nowrap sm:text-xs">
                {offset === 0 ? t("overview.chart.today") : format.dateTime(date, "weekdayShort")}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Attention Section                                                          */
/* -------------------------------------------------------------------------- */

function AttentionSection() {
  const t = useTranslations("dashboard.admin");

  return (
    <section className={cn(PANEL_CLASS, "flex flex-col")}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="bell" className="text-primary-bright shrink-0" />
          {t("overview.attention.title")}
        </h2>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        {ATTENTION.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={cn(
              "group flex min-w-0 items-center gap-3 rounded-lg",
              "border-border bg-surface border px-3 py-3",
              "transition-colors duration-150",
              "hover:border-primary/30 hover:bg-surface-raised",
              "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
            )}
          >
            <span className="bg-warning/10 text-warning-text flex size-9 shrink-0 items-center justify-center rounded-lg" aria-hidden="true">
              <Icon name={item.icon} />
            </span>

            <span className="text-foreground min-w-0 flex-1 text-sm leading-relaxed font-medium">{t(`overview.attention.${item.key}`, item.values)}</span>

            <Icon name="chevR" className="text-muted-foreground group-hover:text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* System Health                                                              */
/* -------------------------------------------------------------------------- */

function SystemHealthSection() {
  const t = useTranslations("dashboard.admin");

  const system = useSystemState();

  return (
    <section className={PANEL_CLASS}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="pulse" className="text-primary-bright shrink-0" />
          {t("overview.health.title")}
        </h2>

        <Link href="/admin/system" className="text-primary-bright hover:text-primary inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-colors hover:underline">
          {t("overview.health.details")}
          <Icon name="arrowR" size="sm" />
        </Link>
      </div>

      <AdminQuery query={system} variant="cards">
        {(state) => (
          <div className="flex flex-col">
            {state.services.map((service) => (
              <div key={service.key} className={cn("flex min-w-0 items-center justify-between gap-3", "border-border/60 border-b py-3 last:border-0")}>
                <span className="text-muted-foreground min-w-0 text-sm">{t(`services.${service.key}.name`)}</span>

                <span className="shrink-0">
                  <ServicePill value={service.state} />
                </span>
              </div>
            ))}
          </div>
        )}
      </AdminQuery>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Recent Activity                                                            */
/* -------------------------------------------------------------------------- */

function RecentActivitySection() {
  const t = useTranslations("dashboard.admin");

  const format = useFormatter();
  const text = useAuditText();
  const audit = useAuditLog();

  return (
    <section className={PANEL_CLASS}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="clock" className="text-primary-bright shrink-0" />
          {t("overview.activity.title")}
        </h2>

        <Link href="/admin/audit" className="text-primary-bright hover:text-primary inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-colors hover:underline">
          {t("overview.activity.auditLog")}
          <Icon name="arrowR" size="sm" />
        </Link>
      </div>

      <AdminQuery query={audit}>
        {(entries) => (
          <div className="flex flex-col">
            {entries.slice(0, 5).map((entry) => (
              <article
                key={entry.id}
                className={cn("flex min-w-0 flex-col gap-1.5", "border-border/60 border-b py-3 last:border-0", "sm:flex-row sm:items-start sm:justify-between sm:gap-4")}
              >
                <p className="text-muted-foreground min-w-0 flex-1 text-sm leading-relaxed [overflow-wrap:anywhere]">
                  <b className="text-text-strong font-semibold">{text.actor(entry)}</b>

                  {" · "}
                  {text.action(entry)}

                  {text.target(entry) ? ` · ${text.target(entry)}` : ""}
                </p>

                <time dateTime={entry.time} className="text-muted-foreground shrink-0 text-xs sm:pt-0.5">
                  {format.dateTime(new Date(entry.time), "runDate")}
                </time>
              </article>
            ))}
          </div>
        )}
      </AdminQuery>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Overview View                                                              */
/* -------------------------------------------------------------------------- */

export function OverviewView() {
  return (
    <div className="flex min-w-0 flex-col gap-(--card-gap)">
      {/* Statistics */}
      <StatisticsSection />

      {/* Chart & Attention */}
      <ResponsiveGrid columns={{ base: 1, wide: 2 }}>
        <ActivityChart />
        <AttentionSection />
      </ResponsiveGrid>

      {/* System Health & Recent Activity */}
      <ResponsiveGrid columns={{ base: 1, wide: 2 }}>
        <SystemHealthSection />
        <RecentActivitySection />
      </ResponsiveGrid>
    </div>
  );
}
