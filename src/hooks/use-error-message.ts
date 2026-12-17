"use client";

import { useTranslations } from "next-intl";

import { errorMessageKey } from "@/lib/api/errors";

/** Returns a function that turns any thrown error into safe, localized copy. */
export function useErrorMessage() {
  const t = useTranslations("errors");
  return (error: unknown) => t(errorMessageKey(error));
}
