import { apiClient, isApiConfigured } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiError } from "@/lib/api/errors";
import { MOCK_SCHEDULES } from "@/lib/mocks/schedules";

import { SCHEDULE_LIMIT, type Schedule, type ScheduleInput } from "../types/schedule.types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Frontend-only store. It lives for the page session, like the prototype. */
let db: Schedule[] = MOCK_SCHEDULES.map((s) => ({ ...s }));
let nextId = 5;

const sameRule = (a: ScheduleInput, b: Schedule) =>
  a.host === b.host &&
  a.type === b.type &&
  a.frequency === b.frequency &&
  a.time === b.time &&
  (a.frequency === "Daily" || (a.frequency === "Weekly" ? a.dayOfWeek === b.dayOfWeek : a.dayOfMonth === b.dayOfMonth));

export const schedulesApi = {
  list: async (): Promise<Schedule[]> => {
    if (isApiConfigured) return apiClient.get<Schedule[]>(endpoints.schedules.list);
    await wait(300);
    return db.map((s) => ({ ...s }));
  },
  get: async (id: string): Promise<Schedule> => {
    if (isApiConfigured) return apiClient.get<Schedule>(endpoints.schedules.detail(id));
    await wait(200);
    const found = db.find((s) => s.id === id);
    if (!found) throw new ApiError("not_found", 404, "Schedule not found");
    return { ...found };
  },
  save: async ({ id, input }: { id?: string; input: ScheduleInput }): Promise<Schedule> => {
    await wait(350);
    if (db.some((s) => s.id !== id && sameRule(input, s))) throw new ApiError("validation", 422, "duplicate");
    if (id) {
      const idx = db.findIndex((s) => s.id === id);
      if (idx < 0) throw new ApiError("not_found", 404, "Schedule not found");
      db[idx] = { ...db[idx], ...input };
      return { ...db[idx] };
    }
    if (db.length >= SCHEDULE_LIMIT) throw new ApiError("validation", 422, "limit");
    const created: Schedule = { id: String(nextId++), ...input, active: true, last: null };
    db = [...db, created];
    return { ...created };
  },
  setActive: async ({ id, active }: { id: string; active: boolean }): Promise<Schedule> => {
    await wait(150);
    const idx = db.findIndex((s) => s.id === id);
    if (idx < 0) throw new ApiError("not_found", 404, "Schedule not found");
    db[idx] = { ...db[idx], active, pausedReason: active ? undefined : db[idx].pausedReason };
    return { ...db[idx] };
  },
  remove: async (id: string): Promise<void> => {
    await wait(250);
    db = db.filter((s) => s.id !== id);
  },
  runNow: async (id: string): Promise<{ host: string }> => {
    await wait(300);
    const found = db.find((s) => s.id === id);
    if (!found) throw new ApiError("not_found", 404, "Schedule not found");
    return { host: found.host };
  },
};
