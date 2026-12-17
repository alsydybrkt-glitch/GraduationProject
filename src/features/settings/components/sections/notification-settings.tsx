"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import { Switch } from "@/components/ui/switch";

import type { SettingsFormValues } from "../../schemas/settings.schema";
import { SettingsRow } from "../settings-row";

interface NotificationSettingsProps {
  register: UseFormRegister<SettingsFormValues>;
}

export function NotificationSettings({ register }: NotificationSettingsProps) {
  const t = useTranslations("settings");

  return (
    <>
      <SettingsRow icon="mail" title={t("notifications.completed.title")} description={t("notifications.completed.description")}>
        <Switch aria-label={t("notifications.completed.title")} {...register("notifyCompleted")} />
      </SettingsRow>

      <SettingsRow icon="alert" title={t("notifications.critical.title")} description={t("notifications.critical.description")}>
        <Switch aria-label={t("notifications.critical.title")} {...register("notifyCritical")} />
      </SettingsRow>

      <SettingsRow icon="file" title={t("notifications.weekly.title")} description={t("notifications.weekly.description")}>
        <Switch aria-label={t("notifications.weekly.title")} {...register("weeklySummary")} />
      </SettingsRow>
    </>
  );
}
