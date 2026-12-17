import { ReportsView } from "@/features/reports/components/reports-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.reports.title");

export default function ReportsPage() {
  return <ReportsView />;
}
