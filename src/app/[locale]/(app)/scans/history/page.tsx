import { HistoryView } from "@/features/scans/components/history/history-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.scanHistory.title");

export default function ScanHistoryPage() {
  return <HistoryView />;
}
