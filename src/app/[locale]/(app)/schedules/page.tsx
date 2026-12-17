import { SchedulesView } from "@/features/schedules/components/schedules-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.schedules.title");

export default function SchedulesPage() {
  return <SchedulesView />;
}
