"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { UseFormRegister } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import type { SettingsFormValues } from "../../schemas/settings.schema";
import { SettingsRow } from "../settings-row";

interface SecuritySettingsProps {
  register: UseFormRegister<SettingsFormValues>;
}

export function SecuritySettings({ register }: SecuritySettingsProps) {
  const t = useTranslations("settings");

  return (
    <>
      <SettingsRow icon="lock" title={t("security.password.title")} description={t("security.password.description")}>
        <Button type="button" size="sm" onClick={() => toast(t("security.password.toast"))}>
          {t("security.password.change")}
        </Button>
      </SettingsRow>

      <SettingsRow icon="shield" title={t("security.twoFactor.title")} description={t("security.twoFactor.description")}>
        <Switch aria-label={t("security.twoFactor.title")} {...register("twoFactor")} />
      </SettingsRow>

      <SettingsRow icon="monitor" title={t("security.sessions.title")} description={t("security.sessions.description", { count: 2 })}>
        <Button type="button" size="sm" onClick={() => toast.success(t("security.sessions.done"))}>
          {t("security.sessions.signOut")}
        </Button>
      </SettingsRow>
    </>
  );
}
