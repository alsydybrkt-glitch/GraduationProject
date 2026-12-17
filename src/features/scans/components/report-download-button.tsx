"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Icon } from "@/components/ui/icon";

export function ReportDownloadButton({ scanId, onClick }: { scanId: string; onClick?: (e: React.MouseEvent) => void }) {
  const t = useTranslations("scans");
  return (
    <button
      type="button"
      className="act inline-grid size-[30px] place-items-center rounded-[8px] border border-primary/35 bg-primary/10 text-primary-bright hover:bg-primary/22 [&_.ico]:size-4 me-1"
      aria-label={t("downloadReport", { id: scanId })}
      onClick={(e) => {
        onClick?.(e);
        e.stopPropagation();
        toast.success(t("reportDownloaded"));
      }}
    >
      <Icon name="file" />
    </button>
  );
}
