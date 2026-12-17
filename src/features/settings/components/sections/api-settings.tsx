"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { tagClass } from "@/components/ui/badge";

import { SettingsRow } from "../settings-row";

export function ApiSettings() {
  const t = useTranslations("settings");

  return (
    <>
      <SettingsRow icon="terminal" title={t("api.key.title")} description={t("api.key.description")}>
        <span className={`${tagClass} mono`} dir="ltr">
          isc_live_••••••••3f2a
        </span>

        <Button type="button" size="sm" onClick={() => toast.success(t("api.key.done"))}>
          {t("api.key.regenerate")}
        </Button>
      </SettingsRow>

      <SettingsRow icon="layers" title={t("api.github.title")} description={t("api.github.description")}>
        <Button type="button" size="sm" onClick={() => toast(t("api.github.toast"))}>
          {t("api.github.connect")}
        </Button>
      </SettingsRow>
    </>
  );
}
