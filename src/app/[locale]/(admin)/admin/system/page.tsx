import { SystemView } from "@/features/admin/components/system-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.adminSystem.title");

export default function AdminSystemPage() {
  return <SystemView />;
}
