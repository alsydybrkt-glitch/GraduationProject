import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { notFound } from "next/navigation";

import { getDirection, routing } from "@/i18n/routing";
import { THEME_COLORS, THEME_STORAGE_KEY } from "@/lib/theme/theme";
import { AppProviders } from "@/providers/app-providers";

import "../globals.css";



const inter = localFont({
  src: "../../assets/fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const cairo = localFont({
  src: "../../assets/fonts/cairo-arabic-variable.woff2",
  variable: "--font-arabic",
  weight: "200 1000",
  display: "swap",
  preload: false,
});

const jetbrains = localFont({
  src: "../../assets/fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
  preload: false,
});

const fontVariables = [inter.variable, cairo.variable, jetbrains.variable].join(" ");


const themeInitScript = `
  (function () {
    try {
      const storageKey = "${THEME_STORAGE_KEY}";
      const storedTheme = localStorage.getItem(storageKey);

      const isValidTheme = ["light", "dark", "system"].includes(storedTheme);
      const theme = isValidTheme ? storedTheme : "dark";

      const resolvedTheme =
        theme === "system"
          ? window.matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark"
          : theme;

      const root = document.documentElement;

      root.dataset.theme = resolvedTheme;
      root.style.colorScheme = resolvedTheme;

      const themeColor = document.querySelector('meta[name="theme-color"]');

      if (themeColor) {
        themeColor.setAttribute(
          "content",
          resolvedTheme === "light"
            ? "${THEME_COLORS.light}"
            : "${THEME_COLORS.dark}"
        );
      }
    } catch {
      // Keep the default dark theme if browser storage is unavailable.
    }
  })();
`;



export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({
    locale,
    namespace: "common.meta",
  });

  return {
    title: {
      default: "IntelliScan",
      template: "%s · IntelliScan",
    },
    description: t("description"),
  };
}



export const viewport: Viewport = {
  themeColor: THEME_COLORS.dark,
  colorScheme: "dark light",
  viewportFit: "cover",
};


export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}


export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const direction = getDirection(locale);

  return (
    <html lang={locale} dir={direction} data-scroll-behavior="smooth" data-theme="dark" suppressHydrationWarning className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>

      <body>
        <NextIntlClientProvider>
          <AppProviders>{children}</AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
