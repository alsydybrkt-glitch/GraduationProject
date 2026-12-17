"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";
import { buttonVariants } from "@/components/ui/button";

import { useSchedule } from "../hooks/use-schedules";
import { ScheduleForm } from "./schedule-form";

export function EditScheduleView({ id }: { id: string }) {
  const t = useTranslations("schedules.edit");
  const { data, isPending, isError } = useSchedule(id);
  if (isPending) return <LoadingState variant="detail" />;
  if (isError)
    return (
      <ErrorState
        title={t("notFoundTitle")}
        description={t("notFoundDescription")}
        action={
          <Link className={buttonVariants({ variant: "primary" })} href="/schedules">
            {t("back")}
          </Link>
        }
      />
    );
  return <ScheduleForm schedule={data} />;
}
