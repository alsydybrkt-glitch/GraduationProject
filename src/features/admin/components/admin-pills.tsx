"use client";

import { useTranslations } from "next-intl";

import { Badge, type BadgeVariant } from "@/components/ui/badge";

import type { AdminRole, AdminScanStatus, AdminUserStatus, ServiceState } from "../types/admin.types";

type StatusConfig = {
  variant: BadgeVariant;
};

const ROLE_CONFIG: Record<AdminRole, StatusConfig> = {
  Admin: {
    variant: "danger",
  },
  User: {
    variant: "neutral",
  },
  Customer: {
    variant: "neutral",
  },
};

const USER_STATUS_CONFIG: Record<AdminUserStatus, StatusConfig> = {
  Active: {
    variant: "success",
  },
  Suspended: {
    variant: "danger",
  },
  Unverified: {
    variant: "warning",
  },
};

const SCAN_STATUS_CONFIG: Record<AdminScanStatus, StatusConfig> = {
  Running: {
    variant: "brand",
  },
  Completed: {
    variant: "success",
  },
  Failed: {
    variant: "danger",
  },
  Queued: {
    variant: "warning",
  },
  Cancelled: {
    variant: "neutral",
  },
};

const SERVICE_STATE_CONFIG: Record<ServiceState, StatusConfig> = {
  Operational: {
    variant: "success",
  },
  Degraded: {
    variant: "warning",
  },
  Down: {
    variant: "danger",
  },
};

function StatusPill({ variant, label }: { variant: BadgeVariant; label: string }) {
  return <Badge variant={variant}>{label}</Badge>;
}

export function RolePill({ value }: { value: AdminRole }) {
  const t = useTranslations("dashboard.admin.roles");
  return <StatusPill variant={ROLE_CONFIG[value].variant} label={t(value)} />;
}

export function UserStatusPill({ value }: { value: AdminUserStatus }) {
  const t = useTranslations("dashboard.admin.userStatus");
  return <StatusPill variant={USER_STATUS_CONFIG[value].variant} label={t(value)} />;
}

export function ScanStatusPill({ value }: { value: AdminScanStatus }) {
  const t = useTranslations("dashboard.admin.scanStatus");
  return <StatusPill variant={SCAN_STATUS_CONFIG[value].variant} label={t(value)} />;
}

export function ServicePill({ value }: { value: ServiceState }) {
  const t = useTranslations("dashboard.admin.serviceState");
  return <StatusPill variant={SERVICE_STATE_CONFIG[value].variant} label={t(value)} />;
}
