"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";
import { Button, buttonVariants } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

import { useRunSchedule, useSchedules, useToggleSchedule } from "../hooks/use-schedules";
import { SCHEDULE_LIMIT, type Schedule } from "../types/schedule.types";
import { useScheduleFormat } from "../hooks/use-schedule-format";
import { nextRun } from "../utils/schedule-time";
import { DeleteScheduleDialog } from "./delete-schedule-dialog";
import { Badge } from "@/components/ui/badge";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { switchClass } from "@/components/ui/switch";
import { schedulesTableClass } from "@/components/ui/table";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

function Tile({ icon, value, label, tone }: { icon: IconName; value: string | number; label: string; tone?: "okc" | "amb" }) {
  return (
    <div className={cn(cardVariants(), "stat")}>
      <div className={cn("ib", tone)}>
        <Icon name={icon} />
      </div>
      <div>
        <div className="v">{value}</div>
        <div className="l">{label}</div>
      </div>
    </div>
  );
}

export function SchedulesView() {
  const t = useTranslations("schedules");
  const tc = useTranslations("common");
  const ts = useTranslations("scans.types");
  const { formatRun, formatShort, formatLast, frequencyText } = useScheduleFormat();
  const { data, isPending, isError, refetch } = useSchedules();
  const toggle = useToggleSchedule();
  const run = useRunSchedule();
  const [toDelete, setToDelete] = useState<Schedule | null>(null);

  if (isPending) return <LoadingState variant="list" />;
  if (isError)
    return <ErrorState title={t("loadError.title")} description={t("loadError.description")} action={<Button onClick={() => void refetch()}>{tc("actions.tryAgain")}</Button>} />;

  const active = data.filter((s) => s.active);
  const attention = data.filter((s) => s.pausedReason).length;
  const upcoming = active
    .map((s) => ({ s, d: nextRun(s) }))
    .filter((x): x is { s: Schedule; d: Date } => x.d != null)
    .sort((a, b) => a.d.getTime() - b.d.getTime())[0];
  const atLimit = data.length >= SCHEDULE_LIMIT;

  const newButton = atLimit ? (
    <Button variant="primary" size="sm" onClick={() => toast(t("list.limit", { limit: SCHEDULE_LIMIT }))}>
      <Icon name="plus" /> {t("list.new")}
    </Button>
  ) : (
    <Link className={buttonVariants({ variant: "primary", size: "sm" })} href="/schedules/new">
      <Icon name="plus" /> {t("list.new")}
    </Link>
  );

  return (
    <>
      <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }}>
        <Tile icon="calendar" value={active.length} label={t("stats.active")} tone="okc" />
        <Tile icon="clock" value={upcoming ? formatShort(upcoming.d) : tc("noValue")} label={upcoming ? t("stats.nextWithHost", { host: upcoming.s.host }) : t("stats.next")} />
        <Tile icon="alert" value={attention} label={t("stats.paused")} tone={attention ? "amb" : undefined} />
        <Tile icon="layers" value={`${data.length}/${SCHEDULE_LIMIT}`} label={t("stats.used")} />
      </ResponsiveGrid>

      <div className={cardVariants()}>
        <div className={cardHeaderVariants()}>
          <h3>
            <Icon name="calendar" />
            {t("list.title")}
          </h3>
          {data.length ? newButton : null}
        </div>
        {!data.length ? (
          <EmptyState
            icon="calendar"
            title={t("empty.title")}
            description={t("empty.description")}
            actions={
              <Link className={buttonVariants({ variant: "primary" })} href="/schedules/new">
                <Icon name="plus" /> {t("list.new")}
              </Link>
            }
          />
        ) : (
          <div className="tw -mx-1 overflow-x-auto px-1">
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
                {data.map((s) => {
                  const next = s.active ? nextRun(s) : null;
                  return (
                    <tr key={s.id}>
                      <td data-label={t("table.target")}>
                        <div>
                          <b className="[overflow-wrap:anywhere]">{s.host}</b>
                          <small className="text-muted-foreground block">{t("scanOf", { type: ts(s.type) })}</small>
                          {s.pausedReason ? (
                            <small className="why text-primary-bright mt-1 block max-w-60 text-[12.5px] whitespace-normal max-sm:max-w-none">
                              {t(`pausedReasons.${s.pausedReason}`)}
                            </small>
                          ) : null}
                        </div>
                      </td>
                      <td data-label={t("table.schedule")}>
                        <div>
                          <b className="font-semibold">{frequencyText(s)}</b>
                          <small className="text-muted-foreground mt-0.5 block">{next ? t("next", { when: formatRun(next) }) : t("paused")}</small>
                        </div>
                      </td>
                      <td data-label={t("table.lastRun")}>
                        {s.last ? (
                          <div>
                            <Badge variant={s.last.status === "Completed" ? "success" : "neutral"}>{t(`runStatus.${s.last.status}`)}</Badge>
                            <small className="text-muted-foreground mt-0.75 block">
                              {s.last.findings != null ? `${t("lastFindings", { count: s.last.findings })} · ` : ""}
                              {formatLast(s.last.when)}
                            </small>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">{t("notRun")}</span>
                        )}
                      </td>
                      <td data-label={t("table.status")}>
                        <label className="switch flex items-center justify-start gap-2.5">
                          <input
                            type="checkbox"
                            className={switchClass}
                            checked={s.active}
                            aria-label={t(s.active ? "aria.pause" : "aria.resume", { host: s.host })}
                            onChange={(e) =>
                              toggle.mutate(
                                { id: s.id, active: e.target.checked },
                                {
                                  onSuccess: () => {
                                    if (e.target.checked) {
                                      const n = nextRun(s);
                                      toast.success(t("toasts.resumed", { when: n ? formatRun(n) : "" }));
                                    } else toast(t("toasts.paused"));
                                  },
                                },
                              )
                            }
                          />
                          <span>{s.active ? t("active") : t("paused")}</span>
                        </label>
                      </td>
                      <td data-label={t("table.actions")}>
                        <div className="acts flex flex-nowrap justify-end gap-1.5 max-sm:flex-wrap max-sm:justify-start [&_.btn]:px-2.5 max-sm:[&_.btn]:flex-1">
                          <Button
                            size="sm"
                            aria-label={t("aria.run", { host: s.host })}
                            title={t("tooltips.run")}
                            onClick={() => run.mutate(s.id, { onSuccess: ({ host }) => toast.success(t("toasts.queued", { host })) })}
                          >
                            <Icon name="play" />
                          </Button>
                          <Link
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                            href={`/schedules/${s.id}/edit`}
                            aria-label={t("aria.edit", { host: s.host })}
                            title={t("tooltips.edit")}
                          >
                            <Icon name="pencil" />
                          </Link>
                          <Button size="sm" aria-label={t("aria.delete", { host: s.host })} title={t("tooltips.delete")} onClick={() => setToDelete(s)}>
                            <Icon name="trash" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className={cardVariants()}>
        <div className={cardHeaderVariants()}>
          <h3>
            <Icon name="info" />
            {t("rules.title")}
          </h3>
        </div>
        <ul className="rules text-muted-foreground grid list-disc gap-2 ps-[18px] text-base">
          <li>{t("rules.verified")}</li>
          <li>{t("rules.timezone")}</li>
          <li>{t("rules.autoPause")}</li>
          <li>{t("rules.skip")}</li>
        </ul>
      </div>
      <DeleteScheduleDialog schedule={toDelete} onClose={() => setToDelete(null)} />
    </>
  );
}
