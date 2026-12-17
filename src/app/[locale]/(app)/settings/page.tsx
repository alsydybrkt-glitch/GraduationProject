import { SettingsView } from "@/features/settings/components/settings-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.settings.title");

export default function SettingsPage() {
  return <SettingsView />;
}
