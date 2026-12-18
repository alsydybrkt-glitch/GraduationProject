"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import { StatCard } from "@/components/shared/data-display/stat-card";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cardHeaderVariants, cardVariants } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";
import { switchClass } from "@/components/ui/switch";
import { schedulesTableClass } from "@/components/ui/table";

import { useRunSchedule, useSchedules, useToggleSchedule } from "../hooks/use-schedules";

import { useScheduleFormat } from "../hooks/use-schedule-format";

import { SCHEDULE_LIMIT, type Schedule } from "../types/schedule.types";

import { nextRun } from "../utils/schedule-time";

import { DeleteScheduleDialog } from "./delete-schedule-dialog";

type TileTone = "okc" | "amb";

type ScheduleStatsItem = {
  icon: IconName;
  value: string | number;
  label: string;
  tone?: TileTone;
};

function SectionCard({ icon, title, action, children }: { icon: IconName; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={cn(cardVariants(), "min-w-0 overflow-hidden p-0")}>
      <header className={cn(cardHeaderVariants(), "border-border flex min-h-[68px] items-center justify-between gap-3 border-b px-4 py-4 sm:px-5")}>
        <h3 className="flex min-w-0 items-center gap-2.5 text-base font-semibold">
          <span className="border-primary/15 bg-primary/10 text-primary-bright flex size-9 shrink-0 items-center justify-center rounded-lg border">
            <Icon name={icon} />
          </span>

          <span className="truncate">{title}</span>
        </h3>

        {action && <div className="shrink-0">{action}</div>}
      </header>

      {children}
    </section>
  );
}

function ScheduleStats({ schedules }: { schedules: Schedule[] }) {
  const t = useTranslations("schedules");
  const tc = useTranslations("common");

  const { formatShort } = useScheduleFormat();

  const active = schedules.filter((schedule) => schedule.active);

  const attention = schedules.filter((schedule) => schedule.pausedReason).length;

  const upcoming = active
    .map((schedule) => ({
      schedule,
      date: nextRun(schedule),
    }))
    .filter(
      (
        item,
      ): item is {
        schedule: Schedule;
        date: Date;
      } => item.date !== null,
    )
    .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  const stats: ScheduleStatsItem[] = [
    {
      icon: "calendar",
      value: active.length,
      label: t("stats.active"),
      tone: "okc",
    },
    {
      icon: "clock",
      value: upcoming ? formatShort(upcoming.date) : tc("noValue"),
      label: upcoming
        ? t("stats.nextWithHost", {
            host: upcoming.schedule.host,
          })
        : t("stats.next"),
    },
    {
      icon: "alert",
      value: attention,
      label: t("stats.paused"),
      tone: attention ? "amb" : undefined,
    },
    {
      icon: "layers",
      value: `${schedules.length}/${SCHEDULE_LIMIT}`,
      label: t("stats.used"),
    },
  ];

  return (
    <ResponsiveGrid columns={{ base: 2, wide: 4 }}>
      {stats.map((stat) => (
        <StatCard
          key={stat.label}
          icon={stat.icon}
          value={stat.value}
          label={stat.label}
          className="h-full"
          valueClassName="truncate whitespace-nowrap"
          labelClassName="truncate whitespace-nowrap"
          tone={stat.tone === "okc" ? "ok" : undefined}
          amber={stat.tone === "amb"}
        />
      ))}
    </ResponsiveGrid>
  );
}

function ScheduleActions({ schedule, onDelete }: { schedule: Schedule; onDelete: (schedule: Schedule) => void }) {
  const t = useTranslations("schedules");

  const run = useRunSchedule();

  const actionClass = cn(
    "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised text-muted-foreground transition-all duration-150",
    "hover:border-border-strong hover:bg-secondary hover:text-foreground",
    "disabled:pointer-events-none disabled:opacity-50",
  );

  return (
    <div className="flex items-center gap-1.5">
      <Button
        size="sm"
        className={actionClass}
        aria-label={t("aria.run", {
          host: schedule.host,
        })}
        title={t("tooltips.run")}
        disabled={run.isPending}
        onClick={() =>
          run.mutate(schedule.id, {
            onSuccess: ({ host }) => toast.success(t("toasts.queued", { host })),
          })
        }
      >
        <Icon name="play" />
      </Button>

      <Link
        className={actionClass}
        href={`/schedules/${schedule.id}/edit`}
        aria-label={t("aria.edit", {
          host: schedule.host,
        })}
        title={t("tooltips.edit")}
      >
        <Icon name="pencil" />
      </Link>

      <Button
        size="sm"
        className={cn(actionClass, "hover:border-destructive/30 hover:bg-destructive/10 hover:text-danger-text")}
        aria-label={t("aria.delete", {
          host: schedule.host,
        })}
        title={t("tooltips.delete")}
        onClick={() => onDelete(schedule)}
      >
        <Icon name="trash" />
      </Button>
    </div>
  );
}

function ScheduleStatus({ schedule }: { schedule: Schedule }) {
  const t = useTranslations("schedules");

  const { formatRun } = useScheduleFormat();

  const toggle = useToggleSchedule();

  const handleToggle = (active: boolean) => {
    toggle.mutate(
      {
        id: schedule.id,
        active,
      },
      {
        onSuccess: () => {
          if (active) {
            const next = nextRun(schedule);

            toast.success(
              t("toasts.resumed", {
                when: next ? formatRun(next) : "",
              }),
            );

            return;
          }

          toast(t("toasts.paused"));
        },
      },
    );
  };

  return (
    <label className="switch flex items-center justify-start gap-2.5">
      <input
        type="checkbox"
        className={switchClass}
        checked={schedule.active}
        disabled={toggle.isPending}
        aria-label={t(schedule.active ? "aria.pause" : "aria.resume", {
          host: schedule.host,
        })}
        onChange={(event) => handleToggle(event.target.checked)}
      />

      <span className={cn("text-sm font-medium", schedule.active ? "text-success" : "text-muted-foreground")}>{schedule.active ? t("active") : t("paused")}</span>
    </label>
  );
}

function ScheduleRow({ schedule, onDelete }: { schedule: Schedule; onDelete: (schedule: Schedule) => void }) {
  const t = useTranslations("schedules");
  const ts = useTranslations("scans.types");

  const { formatRun, formatLast, frequencyText } = useScheduleFormat();

  const next = schedule.active ? nextRun(schedule) : null;

  return (
    <tr className="group hover:bg-surface-raised/60 transition-colors">
      <td data-label={t("table.target")}>
        <div className="flex min-w-0 items-start gap-3">
          <div className="border-border bg-surface-raised text-muted-foreground flex size-10 shrink-0 items-center justify-center rounded-lg border">
            <Icon name="calendar" />
          </div>

          <div className="min-w-0">
            <b className="text-foreground block font-semibold break-all">{schedule.host}</b>

            <small className="text-muted-foreground mt-1 block">
              {t("scanOf", {
                type: ts(schedule.type),
              })}
            </small>

            {schedule.pausedReason && (
              <small className="border-warning/20 bg-warning/10 text-warning mt-2 inline-flex items-start gap-1.5 rounded-md border px-2 py-1 text-xs">
                <Icon name="alert" />
                <span>{t(`pausedReasons.${schedule.pausedReason}`)}</span>
              </small>
            )}
          </div>
        </div>
      </td>

      <td data-label={t("table.schedule")}>
        <div>
          <div className="text-foreground font-semibold">{frequencyText(schedule)}</div>

          <small className="text-muted-foreground mt-1 flex items-center gap-1.5">
            <Icon name="clock" />

            {next
              ? t("next", {
                  when: formatRun(next),
                })
              : t("paused")}
          </small>
        </div>
      </td>

      <td data-label={t("table.lastRun")}>
        {schedule.last ? (
          <div className="flex flex-col items-start gap-2">
            <Badge variant={schedule.last.status === "Completed" ? "success" : "neutral"}>{t(`runStatus.${schedule.last.status}`)}</Badge>

            <small className="text-muted-foreground">
              {schedule.last.findings != null
                ? `${t("lastFindings", {
                    count: schedule.last.findings,
                  })} · `
                : ""}
              {formatLast(schedule.last.when)}
            </small>
          </div>
        ) : (
          <span className="text-muted-foreground text-sm">{t("notRun")}</span>
        )}
      </td>

      <td data-label={t("table.status")}>
        <ScheduleStatus schedule={schedule} />
      </td>

      <td data-label={t("table.actions")}>
        <ScheduleActions schedule={schedule} onDelete={onDelete} />
      </td>
    </tr>
  );
}

function SchedulesTable({ schedules, onDelete }: { schedules: Schedule[]; onDelete: (schedule: Schedule) => void }) {
  const t = useTranslations("schedules");

  return (
    <div className="w-full overflow-x-auto">
      <table className={schedulesTableClass}>
        <thead>
          <tr>
            <th>{t("table.target")}</th>
            <th>{t("table.schedule")}</th>
            <th>{t("table.lastRun")}</th>
            <th>{t("table.status")}</th>
            <th>
              <span className="sr-only">{t("table.actions")}</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {schedules.map((schedule) => (
            <ScheduleRow key={schedule.id} schedule={schedule} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SchedulesEmptyState() {
  const t = useTranslations("schedules");

  return (
    <div className="px-4 py-10 sm:py-14">
      <EmptyState
        icon="calendar"
        title={t("empty.title")}
        description={t("empty.description")}
        actions={
          <Link
            className={buttonVariants({
              variant: "primary",
            })}
            href="/schedules/new"
          >
            <Icon name="plus" />
            {t("list.new")}
          </Link>
        }
      />
    </div>
  );
}

function ScheduleRules() {
  const t = useTranslations("schedules");

  const rules = ["verified", "timezone", "autoPause", "skip"] as const;

  return (
    <SectionCard icon="info" title={t("rules.title")}>
      <ul className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
        {rules.map((rule) => (
          <li key={rule} className={cn("border-border bg-surface-raised/50 flex items-start gap-3 rounded-xl border p-3.5", "hover:border-border-strong transition-colors")}>
            <span className="bg-success/10 text-success flex size-7 shrink-0 items-center justify-center rounded-lg">
              <Icon name="info" />
            </span>

            <span className="text-muted-foreground pt-1 text-sm leading-relaxed">{t(`rules.${rule}`)}</span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

export function SchedulesView() {
  const t = useTranslations("schedules");
  const tc = useTranslations("common");

  const { data, isPending, isError, refetch } = useSchedules();

  const [toDelete, setToDelete] = useState<Schedule | null>(null);

  if (isPending) {
    return <LoadingState variant="list" />;
  }

  if (isError) {
    return <ErrorState title={t("loadError.title")} description={t("loadError.description")} action={<Button onClick={() => void refetch()}>{tc("actions.tryAgain")}</Button>} />;
  }

  const atLimit = data.length >= SCHEDULE_LIMIT;

  const newButton = atLimit ? (
    <Button
      variant="primary"
      size="sm"
      onClick={() =>
        toast(
          t("list.limit", {
            limit: SCHEDULE_LIMIT,
          }),
        )
      }
    >
      <Icon name="plus" />
      {t("list.new")}
    </Button>
  ) : (
    <Link
      className={buttonVariants({
        variant: "primary",
        size: "sm",
      })}
      href="/schedules/new"
    >
      <Icon name="plus" />
      {t("list.new")}
    </Link>
  );

  return (
    <div className="flex flex-col gap-5">
      <ScheduleStats schedules={data} />

      <SectionCard icon="calendar" title={t("list.title")} action={data.length > 0 ? newButton : undefined}>
        {data.length === 0 ? <SchedulesEmptyState /> : <SchedulesTable schedules={data} onDelete={setToDelete} />}
      </SectionCard>

      <ScheduleRules />

      <DeleteScheduleDialog schedule={toDelete} onClose={() => setToDelete(null)} />
    </div>
  );
}
