"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

import { SETTINGS_DEFAULTS, settingsSchema, type SettingsFormValues } from "../schemas/settings.schema";

import { SETTINGS_TABS, type SettingsTabKey } from "../components/settings-tabs";

import { SettingsTabs } from "../components/settings-tabs";
import { SettingsSection } from "../components/settings-section";

export function SettingsView() {
  const t = useTranslations("settings");

  const [activeTab, setActiveTab] = useState<SettingsTabKey>("general");

  const { register, handleSubmit, reset } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: SETTINGS_DEFAULTS,
  });

  const currentTab = SETTINGS_TABS.find((item) => item.key === activeTab) ?? SETTINGS_TABS[0];

  const handleReset = () => {
    reset(SETTINGS_DEFAULTS);

    toast.success(t("actions.resetDone"));
  };

  const handleSave = () => {
    toast.success(t("actions.saved"));
  };

  return (
    <form onSubmit={handleSubmit(handleSave)} className="max-shell:grid-cols-[minmax(0,1fr)] grid grid-cols-[260px_minmax(0,1fr)] gap-3.5 max-sm:gap-2.5">
      <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <section id={`settings-panel-${activeTab}`} role="tabpanel" aria-labelledby={`settings-tab-${activeTab}`} tabIndex={0} className={cardVariants()}>
        <div className={cardHeaderVariants()}>
          <div>
            <h3>
              <Icon name={currentTab.icon} />
              {t("panelTitle", {
                section: t(`tabs.${activeTab}`),
              })}
            </h3>

            <p className="text-muted-foreground">{t(`panelDescription.${activeTab}`)}</p>
          </div>
        </div>

        <SettingsSection activeTab={activeTab} register={register} />

        <div className="mt-3.5 flex flex-wrap justify-end gap-3 max-sm:mt-3 max-sm:gap-2 max-sm:[&>button]:min-w-0 max-sm:[&>button]:flex-[1_1_100%]">
          <Button type="button" onClick={handleReset}>
            <Icon name="refresh" />
            {t("actions.reset")}
          </Button>

          <Button type="submit" variant="primary">
            <Icon name="file" />
            {t("actions.save")}
          </Button>
        </div>
      </section>
    </form>
  );
}
