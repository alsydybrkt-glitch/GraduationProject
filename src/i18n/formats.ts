import type { Formats } from "next-intl";

/**
 * Named Intl formats shared by every component: `format.dateTime(date, "short")`, `format.number(n, "percent")`.
 * Latin digits are used in every locale so IDs, scores and counts read consistently in a technical UI.
 */
export const formats = {
  dateTime: {
    short: { month: "short", day: "numeric", numberingSystem: "latn" },
    time: { hour: "numeric", minute: "2-digit", numberingSystem: "latn" },
    dateTime: { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", numberingSystem: "latn" },
    date: { month: "short", day: "numeric", year: "numeric", numberingSystem: "latn" },
    /** Demo schedule times are fixed UTC instants, so they are formatted in UTC to stay stable. */
    runShort: { weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC", numberingSystem: "latn" },
    runFull: { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC", numberingSystem: "latn" },
    runDate: { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC", numberingSystem: "latn" },
    monthYear: { month: "short", year: "numeric", timeZone: "UTC", numberingSystem: "latn" },
    weekdayLong: { weekday: "long", timeZone: "UTC", numberingSystem: "latn" },
    weekdayShort: { weekday: "short", timeZone: "UTC", numberingSystem: "latn" },
  },
  number: {
    integer: { maximumFractionDigits: 0, numberingSystem: "latn" },
    score: { minimumFractionDigits: 1, maximumFractionDigits: 1, numberingSystem: "latn" },
    percent: { style: "percent", maximumFractionDigits: 1, numberingSystem: "latn" },
    percentRound: { style: "percent", maximumFractionDigits: 0, numberingSystem: "latn" },
    deltaPercent: { style: "percent", maximumFractionDigits: 0, signDisplay: "always", numberingSystem: "latn" },
  },
} satisfies Formats;
