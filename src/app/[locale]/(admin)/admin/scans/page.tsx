import { AdminScansView } from "@/features/admin/components/admin-scans-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.scanMonitor");

export default function AdminScansPage() {
  return <AdminScansView />;
}
