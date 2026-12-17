import { ApiError } from "@/lib/api/errors";

import type { AdminScan, AdminUser, AuditAction, AuditCategory, AuditTarget, AuditEntry, PlatformLimits, SystemState, UserAction } from "../types/admin.types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Frontend-only admin store (kept in memory for the page session, like the prototype).
 * Every write also appends an audit entry, so the audit page reflects what you did.
 */
const ACTOR = "Sara Ali";
const text = (value: string): AuditTarget => ({ kind: "text", value });
const ACTOR_IP = "102.40.•.•";

const users: AdminUser[] = [
  { id: "U-1001", name: "Ahmed Hassan", email: "ahmed.hassan@email.com", role: "User", status: "Active", scans: 48, joined: "2024-12-10T00:00:00Z", lastActive: "2025-01-20T10:24:00Z" },
  { id: "U-1002", name: "Sara Ali", email: "sara.ali@intelliscan.dev", role: "Admin", status: "Active", scans: 3, joined: "2024-10-05T00:00:00Z", lastActive: "2025-01-20T10:31:00Z" },
  { id: "U-1003", name: "Omar Khaled", email: "omar.khaled@email.com", role: "User", status: "Active", scans: 31, joined: "2024-11-08T00:00:00Z", lastActive: "2025-01-20T09:47:00Z" },
  { id: "U-1004", name: "Mona Adel", email: "mona.adel@email.com", role: "User", status: "Suspended", scans: 12, joined: "2024-11-08T00:00:00Z", lastActive: "2025-01-18T12:00:00Z" },
  { id: "U-1005", name: "Youssef Nabil", email: "youssef.nabil@email.com", role: "User", status: "Unverified", scans: 0, joined: "2025-01-12T00:00:00Z", lastActive: null },
  { id: "U-1006", name: "Hana Mostafa", email: "hana.m@email.com", role: "User", status: "Active", scans: 7, joined: "2025-01-03T00:00:00Z", lastActive: "2025-01-19T12:00:00Z" },
  { id: "U-1007", name: "Karim Samy", email: "karim.samy@email.com", role: "User", status: "Active", scans: 19, joined: "2024-12-10T00:00:00Z", lastActive: "2025-01-20T08:00:00Z" },
  { id: "U-1008", name: "Nour Tarek", email: "nour.tarek@intelliscan.dev", role: "Admin", status: "Active", scans: 4, joined: "2024-10-05T00:00:00Z", lastActive: "2025-01-20T09:58:00Z" },
];

let audit: AuditEntry[] = (
  [
    ["2025-01-20T10:31:00Z", "Sara Ali", "suspendedUser", { kind: "text", value: "Mona Adel" }, "102.40.•.•", "users"],
    ["2025-01-20T09:58:00Z", "Nour Tarek", "cancelledScan", { kind: "text", value: "#48207" }, "197.55.•.•", "scans"],
    ["2025-01-20T09:12:00Z", "Sara Ali", "updatedLimits", { kind: "label", key: "maxConcurrent" }, "102.40.•.•", "system"],
    ["2025-01-19T18:44:00Z", "Sara Ali", "sentReset", { kind: "text", value: "Youssef Nabil" }, "102.40.•.•", "users"],
    ["2025-01-19T15:20:00Z", "Nour Tarek", "signedIn", null, "197.55.•.•", "auth"],
    ["2025-01-19T11:05:00Z", "Sara Ali", "changedRoleAdmin", { kind: "text", value: "Nour Tarek" }, "102.40.•.•", "users"],
    ["2025-01-18T17:50:00Z", null, "rulesUpdated", { kind: "label", key: "rules" }, null, "system"],
    ["2025-01-18T10:02:00Z", "Nour Tarek", "exportedAudit", { kind: "label", key: "last7days" }, "197.55.•.•", "system"],
  ] as const
).map(([time, actor, action, target, ip, category], i): AuditEntry => ({ id: `a${i}`, time, actor, action, target: target as AuditTarget, ip, category }));

let scans: AdminScan[] = [
  { id: "#48213", user: "Omar Khaled", target: "https://shop-demo.com", type: "Standard", status: "Running", started: "2025-01-20T10:20:00Z" },
  { id: "#48212", user: "Karim Samy", target: "https://api.test.com", type: "Deep", status: "Running", started: "2025-01-20T10:02:00Z" },
  { id: "#48211", user: "Hana Mostafa", target: "https://dev-portal.com", type: "Quick", status: "Queued", started: "2025-01-20T10:29:00Z" },
  { id: "#48210", user: "Ahmed Hassan", target: "https://example.com", type: "Standard", status: "Completed", started: "2025-01-20T10:24:00Z" },
  { id: "#48209", user: "Omar Khaled", target: "https://staging.site", type: "Quick", status: "Failed", started: "2025-01-20T09:55:00Z" },
  { id: "#48207", user: "Karim Samy", target: "https://myapp.com", type: "Standard", status: "Cancelled", started: "2025-01-20T09:40:00Z" },
  { id: "#48204", user: "Ahmed Hassan", target: "https://testsite.org", type: "Quick", status: "Running", started: "2025-01-20T09:47:00Z" },
];

let system: SystemState = {
  maintenance: false,
  services: [
    { key: "api", state: "Operational", values: { ms: 120, uptime: 99.98 } },
    { key: "workers", state: "Operational", values: { online: 4, total: 4, count: 7 } },
    { key: "queue", state: "Operational", values: { count: 3, seconds: 40 } },
    { key: "database", state: "Operational", values: { ms: 8, uptime: 99.99 } },
    { key: "email", state: "Degraded", values: { minutes: 2, count: 6 } },
    { key: "storage", state: "Operational", values: { percent: 62, days: 90 } },
  ],
  limits: { concurrentScans: 2, requestsPerSecond: 25, retentionDays: 90, resetExpiryMinutes: 30 },
};

let auditSeq = 100;
function log(action: AuditAction, target: AuditTarget, category: AuditCategory) {
  audit = [{ id: `a${auditSeq++}`, time: new Date().toISOString(), actor: ACTOR, action, target, ip: ACTOR_IP, category }, ...audit];
}

function findUser(id: string): AdminUser {
  const u = users.find((x) => x.id === id);
  if (!u) throw new ApiError("not_found", 404, "User not found");
  return u;
}

export const adminApi = {
  users: async (): Promise<AdminUser[]> => (await wait(250), users.map((u) => ({ ...u }))),
  audit: async (): Promise<AuditEntry[]> => (await wait(250), audit.map((a) => ({ ...a }))),
  scans: async (): Promise<AdminScan[]> => (await wait(250), scans.map((s) => ({ ...s }))),
  system: async (): Promise<SystemState> => (await wait(200), { ...system, services: system.services.map((s) => ({ ...s })), limits: { ...system.limits } }),

  userAction: async ({ id, action, reason, password }: { id: string; action: UserAction; reason?: string; password?: string }): Promise<void> => {
    await wait(350);
    const u = findUser(id);
    if (action === "suspend") {
      u.status = "Suspended";
      log("suspendedUser", text(u.name), "users");
    } else if (action === "reactivate") {
      u.status = "Active";
      log("reactivatedUser", text(u.name), "users");
    } else if (action === "reset") {
      log("sentReset", text(u.name), "users");
    } else {
      if (!password) throw new ApiError("validation", 422, "password");
      const to = u.role === "Admin" ? "User" : "Admin";
      if (to === "User" && users.filter((x) => x.role === "Admin").length < 2) throw new ApiError("validation", 422, "last_admin");
      u.role = to;
      log(to === "Admin" ? "changedRoleAdmin" : "changedRoleUser", text(u.name), "users");
    }
    void reason;
  },
  cancelScan: async (id: string): Promise<void> => {
    await wait(300);
    scans = scans.map((s) => (s.id === id ? { ...s, status: "Cancelled" } : s));
    log("cancelledScan", text(id), "scans");
  },
  setMaintenance: async (on: boolean): Promise<void> => {
    await wait(250);
    system = { ...system, maintenance: on };
    log(on ? "maintenanceOn" : "maintenanceOff", { kind: "label", key: "platform" }, "system");
  },
  saveLimits: async (limits: PlatformLimits): Promise<void> => {
    await wait(300);
    system = { ...system, limits };
    log("updatedLimits", { kind: "label", key: "platformLimits" }, "system");
  },
  checkRules: async (): Promise<void> => void (await wait(900)),
};
