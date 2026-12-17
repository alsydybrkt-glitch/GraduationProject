"use client";

import { useTranslations } from "next-intl";

import { Badge, type BadgeVariant } from "@/components/ui/badge";
import type { AdminRole, AdminScanStatus, AdminUserStatus, ServiceState } from "../types/admin.types";

const MAP: Record<string, BadgeVariant> = { ok: "success", run: "brand", bad: "danger", warn: "warning", gray: "neutral" };
const cls = {
  role: (v: AdminRole) => (v === "Admin" ? "bad" : "gray"),
  user: (v: AdminUserStatus) => (v === "Active" ? "ok" : v === "Suspended" ? "bad" : "warn"),
  scan: (v: AdminScanStatus) => (v === "Running" ? "run" : v === "Completed" ? "ok" : v === "Failed" ? "bad" : v === "Queued" ? "warn" : "gray"),
  service: (v: ServiceState) => (v === "Operational" ? "ok" : v === "Degraded" ? "warn" : "bad"),
};

export function RolePill({ value }: { value: AdminRole }) {
  const t = useTranslations("dashboard.admin.roles");
  return <Badge variant={MAP[cls.role(value)]}>{t(value)}</Badge>;
}
export function UserStatusPill({ value }: { value: AdminUserStatus }) {
  const t = useTranslations("dashboard.admin.userStatus");
  return <Badge variant={MAP[cls.user(value)]}>{t(value)}</Badge>;
}
export function ScanStatusPill({ value }: { value: AdminScanStatus }) {
  const t = useTranslations("dashboard.admin.scanStatus");
  return <Badge variant={MAP[cls.scan(value)]}>{t(value)}</Badge>;
}
export function ServicePill({ value }: { value: ServiceState }) {
  const t = useTranslations("dashboard.admin.serviceState");
  return <Badge variant={MAP[cls.service(value)]}>{t(value)}</Badge>;
}
