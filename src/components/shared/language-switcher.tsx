"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { Icon } from "@/components/ui/icon";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

const LOCALE_CONFIG: Record<Locale, { nativeName: string; englishName: string }> = {
  en: {
    nativeName: "English",
    englishName: "English",
  },
  ar: {
    nativeName: "العربية",
    englishName: "Arabic",
  },
};

interface LanguageSwitcherProps {
  className?: string;
  onLocaleChange?: () => void;
}

export function LanguageSwitcher({ className, onLocaleChange }: LanguageSwitcherProps) {
  const t = useTranslations("navigation.language");

  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const [pending, startTransition] = useTransition();

  const currentLanguage = LOCALE_CONFIG[locale];

  const switchTo = (next: Locale) => {
    if (next === locale || pending) return;

    const { search, hash } = window.location;

    onLocaleChange?.();

    startTransition(() => {
      router.replace(`${pathname}${search}${hash}`, {
        locale: next,
      });
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={pending}
        aria-label={`${t("label")}: ${currentLanguage.nativeName}`}
        aria-busy={pending}
        className={cn(
          "group inline-flex h-9 items-center gap-1.5 max-xs:size-9 max-xs:justify-center max-xs:px-0",
          "border-border rounded-lg border",
          "bg-surface px-2.5",
          "text-foreground text-xs font-medium",
          "transition-colors duration-150",
          "hover:bg-surface-raised hover:border-border-strong",
          "focus-visible:ring-ring focus-visible:ring-2",
          "focus-visible:outline-none",
          "disabled:cursor-progress disabled:opacity-60",
          className,
        )}
      >
        <Icon name="globe" className="text-muted-foreground group-hover:text-foreground size-3.5 shrink-0 transition-colors" />

        <span lang={locale} className="whitespace-nowrap uppercase max-xs:hidden">
          {locale}
        </span>

        <Icon name="chevD" className={cn("text-muted-foreground size-3 max-xs:hidden", "transition-transform duration-200", "group-data-[state=open]:rotate-180")} />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn("w-44 overflow-hidden rounded-xl p-1.5", "border-border bg-popover text-popover-foreground border", "shadow-lg", "animate-in fade-in-0 zoom-in-95")}
      >
        <div className="px-2.5 pt-1 pb-2">
          <p className="text-foreground text-xs font-semibold">{t("selectLanguage")}</p>
        </div>

        <DropdownMenuSeparator className="bg-border" />

        <div className="mt-1 flex flex-col gap-1">
          {routing.locales.map((code) => {
            const language = LOCALE_CONFIG[code];
            const isActive = code === locale;

            return (
              <DropdownMenuItem
                key={code}
                disabled={pending}
                onSelect={() => switchTo(code)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between",
                  "rounded-lg px-2.5 py-2 outline-none",
                  "transition-colors duration-150",
                  isActive ? "border-primary/20 bg-primary/10 text-primary border" : "text-foreground hover:bg-accent border border-transparent",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "grid size-7 place-items-center rounded-md",
                      "text-[10px] font-bold uppercase",
                      isActive ? "bg-primary/15 text-primary-bright" : "bg-surface-raised text-muted-foreground",
                    )}
                  >
                    {code}
                  </span>

                  <span lang={code} className="text-sm font-medium">
                    {language.nativeName}
                  </span>
                </span>

                {isActive && <Icon name="check" className="text-primary-bright size-4 shrink-0" />}
              </DropdownMenuItem>
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
