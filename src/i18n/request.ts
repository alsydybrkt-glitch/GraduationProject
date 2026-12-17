import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { formats } from "./formats";
import { routing } from "./routing";

/** One JSON file per feature under src/messages/<locale>/. Each file becomes a top-level namespace. */
export const MESSAGE_NAMESPACES = [
  "common",
  "auth",
  "dashboard",
  "scans",
  "vulnerabilities",
  "reports",
  "schedules",
  "compare",
  "profile",
  "settings",
  "navigation",
  "validation",
  "errors",
] as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const entries = await Promise.all(
    MESSAGE_NAMESPACES.map(async (namespace) => {
      const messages = (await import(`../messages/${locale}/${namespace}.json`)) as { default: unknown };
      return [namespace, messages.default] as const;
    }),
  );

  return {
    locale,
    messages: Object.fromEntries(entries),
    formats,
    // A missing key must be obvious, never silently replaced by unrelated text.
    getMessageFallback: ({ namespace, key }) => `⚠ ${[namespace, key].filter(Boolean).join(".")}`,
  };
});
