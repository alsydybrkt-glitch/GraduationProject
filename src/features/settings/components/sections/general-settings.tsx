"use client";

import { useFormatter, useTranslations } from "next-intl";
import { type UseFormRegister } from "react-hook-form";

import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { useTheme } from "@/providers/theme-provider";

import type { SettingsFormValues } from "../../schemas/settings.schema";
import { SettingsRow } from "../settings-row";
import { SettingsSelect } from "../settings-select";

const TIMEZONES = ["Africa/Cairo", "Europe/London", "America/New_York"] as const;

const DATE_FORMATS = ["mdy", "dmy", "iso"] as const;

interface GeneralSettingsProps {
  register: UseFormRegister<SettingsFormValues>;
}

export function GeneralSettings({ register }: GeneralSettingsProps) {
  const t = useTranslations("settings");
  const format = useFormatter();
  const tz = useTranslations("settings.general.timezone.options");

  const { theme } = useTheme();

  const sampleDate = new Date("2025-01-20T00:00:00Z");

  const dateLabel = (value: (typeof DATE_FORMATS)[number]) => {
    switch (value) {
      case "mdy":
        return format.dateTime(sampleDate, "date");
      case "dmy":
        return "20/01/2025";
      case "iso":
        return "2025-01-20";
    }
  };

  return (
    <>
      <SettingsRow icon="moon" title={t("general.theme.title")} description={t("general.theme.description")}>
        <ThemeSwitcher />
      </SettingsRow>

      <SettingsRow icon="globe" title={t("general.language.title")} description={t("general.language.description")}>
        <LanguageSwitcher />
      </SettingsRow>

      <SettingsRow icon="clock" title={t("general.timezone.title")} description={t("general.timezone.description")}>
        <SettingsSelect
          name="timezone"
          label={t("general.timezone.label")}
          register={register}
          options={TIMEZONES.map((value) => ({
            value,
            label: tz(value),
          }))}
        />
      </SettingsRow>

      <SettingsRow icon="calendar" title={t("general.dateFormat.title")} description={t("general.dateFormat.description")}>
        <SettingsSelect
          name="dateFormat"
          label={t("general.dateFormat.label")}
          register={register}
          options={DATE_FORMATS.map((value) => ({
            value,
            label: dateLabel(value),
          }))}
        />
      </SettingsRow>
    </>
  );
}
