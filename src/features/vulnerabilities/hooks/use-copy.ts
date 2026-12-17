"use client";

import { useTranslations } from "next-intl";
import { useCallback } from "react";
import { toast } from "sonner";

export function useCopy() {
  const t = useTranslations("vulnerabilities.copy");
  return useCallback(
    async (value: string, message = t("copied")) => {
      try {
        await navigator.clipboard.writeText(value);
        toast.success(message);
      } catch {
        toast.error(t("unavailable"));
      }
    },
    [t],
  );
}
