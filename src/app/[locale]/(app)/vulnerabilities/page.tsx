import { VulnerabilitiesView } from "@/features/vulnerabilities/components/vulnerabilities-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.vulnerabilities.title");

export default function VulnerabilitiesPage() {
  return <VulnerabilitiesView />;
}
