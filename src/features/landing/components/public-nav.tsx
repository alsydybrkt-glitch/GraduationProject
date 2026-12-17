"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { LANDING_SECTION_IDS, PUBLIC_LINKS } from "@/config/landing.config";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { Logo } from "@/components/shared/branding/logo";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

import { useScrollSpy } from "../hooks/use-scroll-spy";

const NAV_STYLES = {
  header: ["group/nav sticky top-[env(safe-area-inset-top,0px)] z-60", "bg-[linear-gradient(var(--sidebar)_62%,transparent)]", "pt-2 pb-2.5 max-sm:pt-1.5 max-sm:pb-2"],

  container: [
    "relative flex h-16.5 items-center gap-4",
    "rounded-dialog bg-sidebar text-sidebar-foreground",
    "py-0 ps-3 pe-2.5",
    "shadow-[0_6px_18px_-10px_rgb(var(--shadow-rgb)/0.55),inset_0_1px_0_rgb(var(--overlay-rgb)/0.04)]",
    "backdrop-blur-[14px]",
    "max-sm:h-15 max-sm:rounded-dialog max-sm:ps-2.5 max-sm:pe-2",
  ],

  desktopActions: "max-shell:hidden ms-auto flex shrink-0 items-center gap-2",

  switcher: [
    "border-sidebar-muted-foreground/25 bg-sidebar-deep",
    "text-sidebar-foreground",
    "hover:border-sidebar-muted-foreground/50 hover:bg-sidebar",
    "[&_.ico]:text-sidebar-muted-foreground",
  ],

  mobileSwitcher: [
    "border-sidebar-muted-foreground/25 bg-sidebar",
    "text-sidebar-foreground",
    "hover:border-sidebar-muted-foreground/50 hover:bg-sidebar-deep",
    "[&_.ico]:text-sidebar-muted-foreground",
  ],

  desktopLink: [
    "group/link relative flex h-10 items-center justify-center",
    "rounded-lg px-3.5",
    "text-base font-medium whitespace-nowrap",
    "transition-colors duration-200",
    "hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground",
    "focus-visible:ring-2 focus-visible:outline-none",
    "focus-visible:ring-primary/50 focus-visible:ring-offset-2",
    "focus-visible:ring-offset-sidebar",
  ],

  mobileMenu: [
    "absolute inset-x-0 top-[calc(100%+10px)] hidden",
    "max-h-[min(70dvh,32rem)] overflow-y-auto overscroll-contain",
    "border-sidebar-muted-foreground/25 rounded-dialog border",
    "bg-sidebar-deep p-2.5 text-sidebar-foreground",
    "shadow-[0_12px_32px_-8px_rgb(var(--shadow-rgb)/0.45)]",
    "group-data-[open=true]/nav:block",
    "group-data-[open=true]/nav:animate-[pdrop_180ms_ease-out]",
  ],

  mobileLink: [
    "rounded-field flex items-center gap-3",
    "px-3 py-3.25 text-base font-semibold",
    "hover:bg-sidebar-foreground/10",
    "[&_.ico]:text-primary-bright",
    "[&_.ico:last-child]:ms-auto",
    "[&_.ico:last-child]:size-[1em]",
    "[&_.ico:last-child]:text-sidebar-muted-foreground",
  ],

  mobilePreferences: "border-sidebar-muted-foreground/25 mt-3 flex flex-col gap-3 border-t px-2 pt-3",

  mobileActions: "ctas border-sidebar-muted-foreground/25 mt-2.5 grid grid-cols-2 gap-2.5 border-t pt-3",
} as const;

const MOBILE_BREAKPOINT_QUERY = "(min-width: 1024px)";

export function PublicNav() {
  const t = useTranslations("navigation.public");
  const tTheme = useTranslations("common.theme");

  const [open, setOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const active = useScrollSpy(LANDING_SECTION_IDS);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;

      if (!navRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY);

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header ref={navRef} id="pnav" data-open={open} className={cn(NAV_STYLES.header)}>
      <div className={cn(NAV_STYLES.container)}>
        <Logo />

        {/* Desktop Navigation */}
        <nav aria-label={t("primaryAria")} className="plinks max-shell:hidden mx-auto flex h-full items-center gap-1">
          {PUBLIC_LINKS.map((link) => {
            const isActive = active === link.id;

            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(NAV_STYLES.desktopLink, isActive ? "bg-primary/10 text-sidebar-foreground" : "text-sidebar-muted-foreground")}
              >
                {t(`links.${link.id}`)}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-px h-0.5",
                    "bg-primary origin-center rounded-full",
                    "transition-transform duration-200",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-75",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className={NAV_STYLES.desktopActions}>
          <ThemeSwitcher onThemeChange={closeMenu} className={cn(NAV_STYLES.switcher)} />

          <LanguageSwitcher onLocaleChange={closeMenu} className={cn(NAV_STYLES.switcher)} />

          <div aria-hidden="true" className="bg-sidebar-muted-foreground/25 mx-1 h-6 w-px" />

          <Link
            href="/login"
            className={cn(
              buttonVariants({
                variant: "ghost",
                size: "default",
              }),
              "text-sidebar-foreground hover:border-sidebar-muted-foreground/25 hover:bg-sidebar-foreground/10 border-transparent",
            )}
          >
            {t("login")}
          </Link>

          <Link
            href="/register"
            className={cn(
              "group/cta inline-flex h-10 items-center gap-2",
              "border-primary/30 rounded-md border px-4",
              "bg-primary text-primary-foreground text-sm font-semibold",
              "transition-all duration-200",
              "hover:border-primary/50 hover:bg-primary/90",
              "active:scale-[0.98]",
              "focus-visible:ring-primary/50 focus-visible:ring-2",
              "focus-visible:ring-offset-background focus-visible:ring-offset-2 focus-visible:outline-none",
            )}
          >
            {t("getStarted")}

            <Icon name="arrowR" className="transition-transform duration-200 group-hover/cta:translate-x-0.5 rtl:group-hover/cta:-translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          ref={triggerRef}
          type="button"
          aria-label={t("menu")}
          aria-expanded={open}
          aria-controls="pmenu"
          onClick={() => setOpen((previous) => !previous)}
          className={cn(
            "pburger max-shell:block relative ms-auto hidden size-11",
            "border-sidebar-muted-foreground/25 rounded-xl border",
            "bg-sidebar-deep text-sidebar-foreground",
            "hover:bg-sidebar aria-expanded:border-primary-bright aria-expanded:bg-primary/14",
            "[&_i]:absolute [&_i]:inset-x-3",
            "[&_i]:h-0.5 [&_i]:rounded-xs",
            "[&_i]:bg-sidebar-foreground",
            "[&_i]:transition-all [&_i]:duration-200",
            "[&_i:nth-child(1)]:top-3.75",
            "aria-expanded:[&_i:nth-child(1)]:top-5.25",
            "aria-expanded:[&_i:nth-child(1)]:rotate-45",
            "[&_i:nth-child(2)]:top-5.25",
            "aria-expanded:[&_i:nth-child(2)]:opacity-0",
            "[&_i:nth-child(3)]:top-6.75",
            "aria-expanded:[&_i:nth-child(3)]:top-5.25",
            "aria-expanded:[&_i:nth-child(3)]:-rotate-45",
          )}
        >
          <i />
          <i />
          <i />
        </button>

        {/* Mobile Navigation */}
        <div id="pmenu" aria-hidden={!open} inert={!open} className={cn(NAV_STYLES.mobileMenu)}>
          {/* Mobile Links */}
          <nav aria-label={t("primaryAria")}>
            {PUBLIC_LINKS.map((link) => {
              const isActive = active === link.id;

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={closeMenu}
                  className={cn(
                    NAV_STYLES.mobileLink,
                    isActive ? "on bg-primary/16 text-sidebar-foreground shadow-[inset_0_0_0_1px_rgb(var(--primary-rgb)/0.4)]" : "text-sidebar-muted-foreground",
                  )}
                >
                  <Icon name={link.icon} />

                  {t(`links.${link.id}`)}

                  <Icon name="chevR" />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className={NAV_STYLES.mobileActions}>
            <Link
              href="/login"
              onClick={closeMenu}
              className={cn(
                buttonVariants({
                  variant: "outline",
                  block: true,
                }),
                "border-sidebar-muted-foreground/25 bg-sidebar text-sidebar-foreground hover:bg-sidebar-foreground/10",
              )}
            >
              {t("login")}
            </Link>

            <Link
              href="/register"
              onClick={closeMenu}
              className={buttonVariants({
                variant: "primary",
                block: true,
              })}
            >
              {t("getStarted")}
              <Icon name="arrowR" />
            </Link>
          </div>

          {/* Mobile Preferences */}
          <div className={NAV_STYLES.mobilePreferences}>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sidebar-muted-foreground text-sm font-medium">{tTheme("label")}</span>

              <ThemeSwitcher onThemeChange={closeMenu} className={cn(NAV_STYLES.mobileSwitcher)} />
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sidebar-muted-foreground text-sm font-medium">{t("language")}</span>

              <LanguageSwitcher onLocaleChange={closeMenu} className={cn(NAV_STYLES.mobileSwitcher)} />
            </div>
          </div>

          {/* Footer Note */}
          <div className="note text-sidebar-muted-foreground mt-2.5 text-center text-xs">{t("note")}</div>
        </div>
      </div>
    </header>
  );
}

