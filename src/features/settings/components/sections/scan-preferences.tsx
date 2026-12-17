"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import { Switch } from "@/components/ui/switch";

import type { SettingsFormValues } from "../../schemas/settings.schema";
import { SettingsRow } from "../settings-row";
import { SettingsSelect } from "../settings-select";

const SCAN_TYPES = ["Quick", "Standard", "Deep"] as const;

interface ScanPreferencesProps {
  register: UseFormRegister<SettingsFormValues>;
}

export function ScanPreferences({ register }: ScanPreferencesProps) {
  const t = useTranslations("settings");
  const ts = useTranslations("settings.scanprefs.defaultType.options");

  return (
    <>
      <SettingsRow icon="bolt" title={t("scanprefs.defaultType.title")} description={t("scanprefs.defaultType.description")}>
        <SettingsSelect
          name="defaultScanType"
          label={t("scanprefs.defaultType.label")}
          register={register}
          options={SCAN_TYPES.map((value) => ({
            value,
            label: ts(value),
          }))}
        />
      </SettingsRow>

      <SettingsRow icon="robot" title={t("scanprefs.ai.title")} description={t("scanprefs.ai.description")}>
        <Switch aria-label={t("scanprefs.ai.title")} {...register("aiByDefault")} />
      </SettingsRow>

      <SettingsRow icon="shield" title={t("scanprefs.destructive.title")} description={t("scanprefs.destructive.description")}>
        <Switch aria-label={t("scanprefs.destructive.title")} checked disabled readOnly />
      </SettingsRow>
    </>
  );
}
