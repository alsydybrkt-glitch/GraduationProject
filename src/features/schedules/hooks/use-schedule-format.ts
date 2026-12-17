"use client";

import { useFormatter, useTranslations } from "next-intl";

import type { Schedule } from "../types/schedule.types";

type Rule = Pick<Schedule, "frequency" | "dayOfWeek" | "dayOfMonth" | "time">;

/** Locale-aware labels for schedule times. 2025-01-05 is a Sunday, so `dayOfWeek` maps straight onto it. */
export function useScheduleFormat() {
  const format = useFormatter();
  const t = useTranslations("schedules");
  const weekdayDate = (day: number) => new Date(Date.UTC(2025, 0, 5 + day));

  return {
    weekdayLong: (day: number) => format.dateTime(weekdayDate(day), "weekdayLong"),
    weekdayShort: (day: number) => format.dateTime(weekdayDate(day), "weekdayShort"),
    formatRun: (d: Date) => format.dateTime(d, "runFull"),
    formatShort: (d: Date) => format.dateTime(d, "runShort"),
    formatLast: (iso: string) => format.dateTime(new Date(iso), "runDate"),
    frequencyText: (r: Rule) =>
      t(`frequencyText.${r.frequency}`, {
        time: r.time,
        day: r.frequency === "Weekly" ? format.dateTime(weekdayDate(r.dayOfWeek), "weekdayShort") : r.dayOfMonth,
      }),
  };
}
