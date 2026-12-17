import { defineRouting } from "next-intl/routing";

/** Single source of truth for supported locales. Add a language here, then add src/messages/<locale>/. */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

const RTL_LOCALES: readonly Locale[] = ["ar"];

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
}
