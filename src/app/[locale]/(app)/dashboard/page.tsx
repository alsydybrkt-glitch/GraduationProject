import { DashboardView } from "@/features/dashboard/components/dashboard-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.dashboard.title");

export default function DashboardPage() {
  return <DashboardView />;
}
