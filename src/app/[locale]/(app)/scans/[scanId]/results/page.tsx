import { ResultsView } from "@/features/scans/components/results/results-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.scanResults.title");

export default async function ScanResultsPage({ params }: PageProps<"/[locale]/scans/[scanId]/results">) {
  const { scanId } = await params;
  return <ResultsView scanId={scanId} />;
}
