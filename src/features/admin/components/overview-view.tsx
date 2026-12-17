"use client";

import { useFormatter, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { Icon, type IconName } from "@/components/ui/icon";

import { useAuditLog, useSystemState } from "../hooks/use-admin";
import { useAuditText } from "../hooks/use-admin-text";
import { ServicePill } from "./admin-pills";
import { AdminQuery } from "./admin-states";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

const STATS = [
  { key: "users", icon: "users", value: 1284, format: "integer", sub: 38 },
  { key: "today", icon: "scan", value: 96, format: "integer" },
  { key: "running", icon: "pulse", value: 7, format: "integer" },
  { key: "failure", icon: "alert", value: 0.031, format: "percent" },
] as const satisfies readonly { key: string; icon: IconName; value: number; format: "integer" | "percent"; sub?: number }[];
/** Demo chart: the last 7 days ending on the demo "today" (2025-01-20, a Monday). Day 0 is today. */
const DAYS: [number, number][] = [
  [-6, 82],
  [-5, 104],
  [-4, 97],
  [-3, 121],
  [-2, 110],
  [-1, 118],
  [0, 96],
];
const MAX = 121;
const ATTENTION = [
  { key: "failed", icon: "alert", href: "/admin/scans", values: { count: 2 } },
  { key: "email", icon: "mail", href: "/admin/system", values: {} },
  { key: "unverified", icon: "user", href: "/admin/users", values: { count: 1, days: 8 } },
] as const;

export function OverviewView() {
  const t = useTranslations("dashboard.admin");
  const format = useFormatter();
  const text = useAuditText();
  const system = useSystemState();
  const audit = useAuditLog();

  return (
    <>
      <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }}>
        {STATS.map((s) => (
          <div className={cn(cardVariants(), "stat")} key={s.key}>
            <div className="ib">
              <Icon name={s.icon} />
            </div>
            <div>
              <div className="v">{format.number(s.value, s.format === "percent" ? "percent" : "integer")}</div>
              <div className="l">{t(`overview.stats.${s.key}.label`)}</div>
              {"sub" in s ? <div className="sub text-success-text mt-[3px] text-xs font-semibold">{t("overview.stats.users.sub", { count: s.sub })}</div> : null}
            </div>
          </div>
        ))}
      </ResponsiveGrid>

      <div className="split wide:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] grid min-w-0 grid-cols-[minmax(0,1fr)] gap-(--card-gap)">
        <div className={cn(cardVariants(), "fill flex flex-col [&_.bars]:h-auto [&_.bars]:min-h-[170px] [&_.bars]:flex-1 [&_.stack]:flex-1 [&_.stack_.errbox]:flex-1")}>
          <div className={cardHeaderVariants()}>
            <h3>
              <Icon name="chart" />
              {t("overview.chart.title")}
            </h3>
          </div>
          <div
            className="bars [&>div]:text-muted-foreground flex h-[150px] items-end gap-2 [&>div]:flex [&>div]:h-full [&>div]:flex-1 [&>div]:flex-col [&>div]:items-center [&>div]:justify-end [&>div]:gap-1.5 [&>div]:text-[11px]"
            role="img"
            aria-label={t("overview.chart.aria")}
          >
            {DAYS.map(([offset, n]) => (
              <div key={offset}>
                <span className="tabular-nums">{format.number(n, "integer")}</span>
                <span className="bw [&_i]:from-primary-bright [&_i]:to-primary flex min-h-0 w-full flex-1 items-end [&_i]:block [&_i]:w-full [&_i]:rounded-t-[6px] [&_i]:bg-linear-to-b">
                  <i style={{ height: `${(n / MAX) * 100}%` }} />
                </span>
                <span>{offset === 0 ? t("overview.chart.today") : format.dateTime(new Date(Date.UTC(2025, 0, 20 + offset)), "weekdayShort")}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={cn(cardVariants(), "fill flex flex-col [&_.bars]:h-auto [&_.bars]:min-h-[170px] [&_.bars]:flex-1 [&_.stack]:flex-1 [&_.stack_.errbox]:flex-1")}>
          <div className={cardHeaderVariants()}>
            <h3>
              <Icon name="bell" />
              {t("overview.attention.title")}
            </h3>
          </div>
          <div className={cn("stack flex min-w-0 flex-col gap-3.5", "gap-2")}>
            {ATTENTION.map((a) => (
              <Link key={a.href} className={cn("errbox", "items-center")} href={a.href}>
                <Icon name={a.icon} />
                <b className="flex-1 font-semibold">{t(`overview.attention.${a.key}`, a.values)}</b>
                <Icon name="chevR" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <ResponsiveGrid columns={{ base: 1, wide: 2 }}>
        <div className={cardVariants()}>
          <div className={cardHeaderVariants()}>
            <h3>
              <Icon name="pulse" />
              {t("overview.health.title")}
            </h3>
            <Link className="link text-primary-bright inline-flex items-center gap-1 text-[12.5px] font-medium hover:underline" href="/admin/system">
              {t("overview.health.details")} <Icon name="arrowR" size="sm" />
            </Link>
          </div>
          <AdminQuery query={system} variant="cards">
            {(s) =>
              s.services.map((v) => (
                <div
                  className="kv border-border/50 [&>span:first-child]:text-muted-foreground flex justify-between gap-3 border-b py-[9px] last:border-0 max-sm:py-[7px] [&>span:last-child]:min-w-0 [&>span:last-child]:text-end [&>span:last-child]:[overflow-wrap:anywhere]"
                  key={v.key}
                >
                  <span>{t(`services.${v.key}.name`)}</span>
                  <span>
                    <ServicePill value={v.state} />
                  </span>
                </div>
              ))
            }
          </AdminQuery>
        </div>
        <div className={cardVariants()}>
          <div className={cardHeaderVariants()}>
            <h3>
              <Icon name="clock" />
              {t("overview.activity.title")}
            </h3>
            <Link className="link text-primary-bright inline-flex items-center gap-1 text-[12.5px] font-medium hover:underline" href="/admin/audit">
              {t("overview.activity.auditLog")} <Icon name="arrowR" size="sm" />
            </Link>
          </div>
          <AdminQuery query={audit}>
            {(entries) =>
              entries.slice(0, 5).map((a) => (
                <div
                  className="kv border-border/50 [&>span:first-child]:text-muted-foreground arow flex flex-wrap justify-between gap-3 gap-x-3 gap-y-0.5 border-b py-[9px] last:border-0 max-sm:py-[7px] [&>span:last-child]:min-w-0 [&>span:last-child]:text-end [&>span:last-child]:[overflow-wrap:anywhere]"
                  key={a.id}
                >
                  <span className="at min-w-0 flex-[1_1_200px]">
                    <b className="text-foreground">{text.actor(a)}</b> · {text.action(a)}
                    {text.target(a) ? ` · ${text.target(a)}` : ""}
                  </span>
                  <span className="atime text-muted-foreground text-xs font-normal whitespace-nowrap">{format.dateTime(new Date(a.time), "runDate")}</span>
                </div>
              ))
            }
          </AdminQuery>
        </div>
      </ResponsiveGrid>
    </>
  );
}
