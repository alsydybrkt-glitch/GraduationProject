import { StatesView } from "@/features/states/components/states-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.uxStates.title");

export default function StatesPage() {
  return <StatesView />;
}
