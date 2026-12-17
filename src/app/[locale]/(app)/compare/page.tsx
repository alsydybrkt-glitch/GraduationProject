import { CompareView } from "@/features/compare/components/compare-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.compare");

export default function ComparePage() {
  return <CompareView />;
}
