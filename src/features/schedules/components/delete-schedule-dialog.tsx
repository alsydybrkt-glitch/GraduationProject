"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

import { useDeleteSchedule } from "../hooks/use-schedules";
import type { Schedule } from "../types/schedule.types";

export function DeleteScheduleDialog({ schedule, onClose }: { schedule: Schedule | null; onClose: () => void }) {
  const t = useTranslations("schedules");
  const tc = useTranslations("common");
  const remove = useDeleteSchedule();
  return (
    <Dialog open={schedule != null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogTitle>{t("delete.title")}</DialogTitle>
        <DialogDescription>
          {t.rich("delete.description", {
            host: schedule?.host ?? "",
            b: (chunks) => <b className="text-foreground">{chunks}</b>,
          })}
        </DialogDescription>
        <div className="flex gap-2.5 justify-end flex-wrap">
          <DialogClose asChild>
            <Button size="sm">{tc("actions.cancel")}</Button>
          </DialogClose>
          <Button
            variant="danger"
            size="sm"
            loading={remove.isPending}
            onClick={() =>
              schedule &&
              remove.mutate(schedule.id, {
                onSuccess: () => {
                  toast.success(t("toasts.deleted"));
                  onClose();
                },
              })
            }
          >
            {t("delete.confirm")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
