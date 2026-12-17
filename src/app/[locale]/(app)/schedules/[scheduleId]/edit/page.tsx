import { EditScheduleView } from "@/features/schedules/components/edit-schedule-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.editSchedule");

export default async function EditSchedulePage({ params }: PageProps<"/[locale]/schedules/[scheduleId]/edit">) {
  const { scheduleId } = await params;
  return <EditScheduleView id={scheduleId} />;
}
