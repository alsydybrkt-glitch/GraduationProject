import type { ScanTypeKey } from "@/features/scans/types/scan.types";

export type ScheduleFrequency = "Daily" | "Weekly" | "Monthly";
export type SchedulePausedReason = "FAILED_RUNS";
export type ScheduleScanType = "Quick" | "Standard" | "Deep";

export interface ScheduleNotifications {
  done: boolean;
  alert: boolean;
  cmp: boolean;
}

export interface ScheduleLastRun {
  status: "Completed" | "Failed";
  findings: number | null;
  /** ISO 8601 instant. */
  when: string;
}

export interface Schedule {
  id: string;
  host: string;
  type: ScheduleScanType;
  frequency: ScheduleFrequency;
  /** 0 = Sunday. Used when frequency is Weekly. */
  dayOfWeek: number;
  /** 1–28. Used when frequency is Monthly. */
  dayOfMonth: number;
  /** "HH:MM" in the account time zone. */
  time: string;
  active: boolean;
  pausedReason?: SchedulePausedReason;
  last: ScheduleLastRun | null;
  notify: ScheduleNotifications;
}

export type ScheduleInput = Omit<Schedule, "id" | "active" | "pausedReason" | "last">;

export const SCHEDULE_LIMIT = 10;
export type { ScanTypeKey };
