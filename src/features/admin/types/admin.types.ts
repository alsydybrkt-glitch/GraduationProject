export type AdminRole = "Admin" | "User" | "Customer";
export type AdminUserStatus = "Active" | "Suspended" | "Unverified";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminUserStatus;
  scans: number;
  /** ISO 8601 instants. `lastActive` is null when the user never signed in. */
  joined: string;
  lastActive: string | null;
}

export type AuditCategory = "users" | "scans" | "system" | "auth";

export type AuditAction =
  | "suspendedUser"
  | "reactivatedUser"
  | "cancelledScan"
  | "updatedLimits"
  | "sentReset"
  | "signedIn"
  | "changedRoleAdmin"
  | "changedRoleUser"
  | "rulesUpdated"
  | "exportedAudit"
  | "maintenanceOn"
  | "maintenanceOff";

export type AuditTargetLabel = "maxConcurrent" | "rules" | "last7days" | "platform" | "platformLimits";

/** A person or scan id is data. A fixed platform label is a key the UI translates. */
export type AuditTarget = { kind: "text"; value: string } | { kind: "label"; key: AuditTargetLabel } | null;

export interface AuditEntry {
  id: string;
  /** ISO 8601 instant. */
  time: string;
  /** null means the platform itself ("System"). */
  actor: string | null;
  action: AuditAction;
  target: AuditTarget;
  /** Partly masked. null when there is none. */
  ip: string | null;
  category: AuditCategory;
}

export type AdminScanStatus = "Running" | "Queued" | "Completed" | "Failed" | "Cancelled";

export interface AdminScan {
  id: string;
  user: string;
  target: string;
  type: "Quick" | "Standard" | "Deep";
  status: AdminScanStatus;
  /** ISO 8601 instant. */
  started: string;
}

export type ServiceState = "Operational" | "Degraded" | "Down";

export type ServiceKey = "api" | "workers" | "queue" | "database" | "email" | "storage";

export interface ServiceHealth {
  key: ServiceKey;
  state: ServiceState;
  /** Numbers for the two status lines of `dashboard.admin.services.<key>`. */
  values: Record<string, number>;
}

export interface PlatformLimits {
  concurrentScans: number;
  requestsPerSecond: number;
  retentionDays: number;
  resetExpiryMinutes: number;
}

export interface SystemState {
  maintenance: boolean;
  services: ServiceHealth[];
  limits: PlatformLimits;
}

export type UserAction = "suspend" | "reactivate" | "reset" | "role";
