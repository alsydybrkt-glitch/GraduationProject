import type { UseFormRegister } from "react-hook-form";

import type { SettingsFormValues } from "../schemas/settings.schema";
import type { SettingsTabKey } from "./settings-tabs";

import { GeneralSettings } from "./sections/general-settings";
import { SecuritySettings } from "./sections/security-settings";
import { NotificationSettings } from "./sections/notification-settings";
import { ScanPreferences } from "./sections/scan-preferences";
import { ApiSettings } from "./sections/api-settings";
import { BillingSettings } from "./sections/billing-settings";

interface SettingsSectionProps {
  activeTab: SettingsTabKey;
  register: UseFormRegister<SettingsFormValues>;
}

export function SettingsSection({ activeTab, register }: SettingsSectionProps) {
  switch (activeTab) {
    case "general":
      return <GeneralSettings register={register} />;

    case "security":
      return <SecuritySettings register={register} />;

    case "notifications":
      return <NotificationSettings register={register} />;

    case "scanprefs":
      return <ScanPreferences register={register} />;

    case "api":
      return <ApiSettings />;

    case "billing":
      return <BillingSettings />;

    default:
      return null;
  }
}
