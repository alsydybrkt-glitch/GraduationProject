"use client";

import { useTranslations } from "next-intl";

import type { ValidationCode } from "@/lib/validation/codes";

/** Translates a validation code coming out of a Zod schema into localized copy at the UI boundary. */
export function useValidationMessage() {
  const t = useTranslations("validation.errors");
  return (message: string | null | undefined): string | undefined => {
    if (!message) return undefined;
    // Schemas only emit ValidationCode values (see lib/validation/codes.ts); anything else gets the generic message.
    return t.has(message as ValidationCode) ? t(message as ValidationCode) : t("invalid");
  };
}
