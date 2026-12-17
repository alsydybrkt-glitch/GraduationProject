"use client";

import { useTranslations } from "next-intl";

import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

export type SettingsTabKey = "general" | "security" | "notifications" | "scanprefs" | "api" | "billing";

export const SETTINGS_TABS: {
  key: SettingsTabKey;
  icon: IconName;
}[] = [
  { key: "general", icon: "gear" },
  { key: "security", icon: "shield" },
  { key: "notifications", icon: "bell" },
  { key: "scanprefs", icon: "sliders" },
  { key: "api", icon: "layers" },
  { key: "billing", icon: "card" },
];

interface SettingsTabsProps {
  activeTab: SettingsTabKey;
  onTabChange: (tab: SettingsTabKey) => void;
}

export function SettingsTabs({ activeTab, onTabChange }: SettingsTabsProps) {
  const t = useTranslations("settings");

  return (
    <div
      className="border-border bg-card flex flex-col gap-1 self-start rounded-xl border p-3 max-sm:flex-row max-sm:overflow-x-auto max-sm:p-1.5"
      role="tablist"
      aria-label={t("tabsLabel")}
    >
      {SETTINGS_TABS.map(({ key, icon }) => {
        const isActive = activeTab === key;

        return (
          <button
            key={key}
            id={`settings-tab-${key}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`settings-panel-${key}`}
            tabIndex={isActive ? 0 : -1}
            className={cn(
              "flex w-full items-center gap-3 rounded-md border-0 px-3.5 py-3 text-start font-medium transition-colors max-sm:w-auto max-sm:flex-none max-sm:py-2.5 max-sm:whitespace-nowrap",
              isActive ? "from-primary-bright to-primary text-primary-foreground bg-linear-to-b" : "bg-transparent hover:bg-[rgb(var(--overlay-rgb)/0.05)]",
            )}
            onClick={() => onTabChange(key)}
          >
            <Icon name={icon} />
            {t(`tabs.${key}`)}
          </button>
        );
      })}
    </div>
  );
}
