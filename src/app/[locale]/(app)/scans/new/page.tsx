import { NewScanWizard } from "@/features/scans/components/new-scan/new-scan-wizard";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.newScan.title");

export default function NewScanPage() {
  return <NewScanWizard />;
}
