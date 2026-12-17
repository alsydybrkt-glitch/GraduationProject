import { ScheduleForm } from "@/features/schedules/components/schedule-form";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.newSchedule");

export default function NewSchedulePage() {
  return <ScheduleForm />;
}
