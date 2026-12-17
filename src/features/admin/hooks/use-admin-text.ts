"use client";

import { useTranslations } from "next-intl";

import type { AuditEntry } from "../types/admin.types";

/** Plain-text labels for audit entries, shared by the table and the search filter. */
export function useAuditText() {
  const t = useTranslations("dashboard.admin");
  return {
    actor: (a: AuditEntry) => a.actor ?? t("systemActor"),
    action: (a: AuditEntry) => t(`audit.actions.${a.action}`),
    target: (a: AuditEntry): string | null => (a.target ? (a.target.kind === "text" ? a.target.value : t(`audit.targets.${a.target.key}`)) : null),
  };
}
