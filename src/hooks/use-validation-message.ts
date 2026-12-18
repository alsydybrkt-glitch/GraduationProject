"use client";

import { useTranslations } from "next-intl";

import type { ValidationCode } from "@/lib/validation/codes";

export function useValidationMessage() {
  const t = useTranslations("validation.errors");
  return (message: string | null | undefined): string | undefined => {
    if (!message) return undefined;
    return t.has(message as ValidationCode) ? t(message as ValidationCode) : t("invalid");
  };
}
