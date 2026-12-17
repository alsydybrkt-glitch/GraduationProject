"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { SettingsRow } from "../settings-row";

export function BillingSettings() {
  const t = useTranslations("settings");
  const tc = useTranslations("common");

  return (
    <>
      <SettingsRow icon="crown" title={t("billing.plan.title")} description={t("billing.plan.description")}>
        <Button type="button" variant="primary" size="sm" onClick={() => toast(t("billing.plan.toast"))}>
          {t("billing.plan.upgrade")}
        </Button>
      </SettingsRow>

      <SettingsRow icon="card" title={t("billing.payment.title")} description={t("billing.payment.description")}>
        <span className="text-muted-foreground">{tc("noValue")}</span>
      </SettingsRow>
    </>
  );
}
