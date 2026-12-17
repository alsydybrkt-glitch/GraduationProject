import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import type { PageKey } from "@/config/navigation.config";

import type navigation from "../messages/en/navigation.json";
import { routing } from "./routing";

/** Keys in the `navigation` namespace that hold a page title. */
export type PageTitleKey = `pageTitles.${keyof typeof navigation.pageTitles}` | `pages.${PageKey}.title`;

/**
 * Builds a localized `generateMetadata` for a page: `export const generateMetadata = pageTitle("pages.dashboard.title")`.
 * The root layout's title template appends "· IntelliScan".
 */
export function pageTitle(key: PageTitleKey) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) return {};
    const t = await getTranslations({ locale, namespace: "navigation" });
    return { title: t(key) };
  };
}
