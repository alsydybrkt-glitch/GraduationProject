import type { Schedule } from "../types/schedule.types";

/** The demo's fixed "now" (Jan 20, 2025 10:31) so next-run times stay consistent with the demo scans. */
const DEMO_NOW = Date.UTC(2025, 0, 20, 10, 31);

/** Day indexes 0–6 (Sunday first). Labels come from Intl, see `useScheduleFormat`. */
export const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6] as const;

type Rule = Pick<Schedule, "frequency" | "dayOfWeek" | "dayOfMonth" | "time">;

export function nextRun(rule: Rule): Date | null {
  const [h, m] = rule.time.split(":").map(Number);
  for (let i = 0; i < 70; i++) {
    const d = new Date(Date.UTC(2025, 0, 20 + i, h, m));
    if (d.getTime() <= DEMO_NOW) continue;
    const weekday = d.getUTCDay();
    const monthDay = d.getUTCDate();
    if (rule.frequency === "Daily" || (rule.frequency === "Weekly" && weekday === rule.dayOfWeek) || (rule.frequency === "Monthly" && monthDay === rule.dayOfMonth)) return d;
  }
  return null;
}
