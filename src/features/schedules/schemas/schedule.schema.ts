import { z } from "zod";

import { code } from "@/lib/validation/codes";

export const scheduleSchema = z.object({
  host: z.string().min(1, code("targetRequired")),
  type: z.enum(["Quick", "Standard", "Deep"]),
  frequency: z.enum(["Daily", "Weekly", "Monthly"]),
  dayOfWeek: z.number().int().min(0).max(6),
  dayOfMonth: z.number().int().min(1).max(28),
  time: z.string().regex(/^\d{2}:\d{2}$/, code("timeRequired")),
  notify: z.object({ done: z.boolean(), alert: z.boolean(), cmp: z.boolean() }),
});

export type ScheduleFormValues = z.infer<typeof scheduleSchema>;

export const SCHEDULE_DEFAULTS: ScheduleFormValues = {
  host: "example.com",
  type: "Standard",
  frequency: "Weekly",
  dayOfWeek: 1,
  dayOfMonth: 1,
  time: "02:00",
  notify: { done: true, alert: true, cmp: true },
};
