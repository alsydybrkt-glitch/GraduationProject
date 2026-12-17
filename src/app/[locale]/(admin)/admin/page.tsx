import { OverviewView } from "@/features/admin/components/overview-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.adminOverview");

export default function AdminOverviewPage() {
  return <OverviewView />;
}
