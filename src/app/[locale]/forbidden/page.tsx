import { ForbiddenState } from "@/components/shared/feedback/forbidden-state";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.forbidden");

export default function ForbiddenPage() {
  return <ForbiddenState />;
}
