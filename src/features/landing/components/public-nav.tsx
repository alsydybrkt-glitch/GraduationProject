"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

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
  header: cn(
    "group/nav sticky top-[env(safe-area-inset-top,0px)] z-60 mb-4",
    "full-bleed-x",
    "bg-[linear-gradient(var(--sidebar)_62%,transparent)]",
    "px-0 pt-2 pb-2.5",
    "max-sm:pt-1.5 max-sm:pb-2",
  ),

  container: cn(
    "relative flex h-16.5 items-center gap-4",
    "bg-sidebar text-sidebar-foreground",
    "py-0 ps-3 pe-2.5",
    "shadow-[0_6px_18px_-10px_rgb(var(--shadow-rgb)/0.55),inset_0_1px_0_rgb(var(--overlay-rgb)/0.04)]",
    "backdrop-blur-[14px]",
    "max-sm:h-15 max-sm:ps-2.5 max-sm:pe-2",
  ),

  desktopNav: cn("plinks max-shell:hidden", "mx-auto flex h-full items-center gap-1"),

  desktopActions: cn("max-shell:hidden ms-auto", "flex shrink-0 items-center gap-2"),

  desktopLink: cn(
    "group/link relative flex h-10 items-center justify-center",
    "rounded-lg px-3.5",
    "text-base font-medium whitespace-nowrap",
    "transition-colors duration-200",
    "hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground",
    "focus-visible:ring-2 focus-visible:ring-primary/50",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
    "focus-visible:outline-none",
  ),

  burger: cn(
    "pburger max-shell:block relative ms-auto hidden size-11 shrink-0",
    "items-center justify-center",
    "rounded-xl border border-sidebar-muted-foreground/25",
    "bg-sidebar-deep text-sidebar-foreground",
    "transition-colors duration-200",
    "hover:bg-sidebar",
    "aria-expanded:border-primary-bright",
    "aria-expanded:bg-primary/14",
    "focus-visible:ring-2 focus-visible:ring-primary/50",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
    "focus-visible:outline-none",
  ),

  burgerLine: cn("absolute inset-x-3 h-0.5", "rounded-full bg-sidebar-foreground", "transition-all duration-200"),

  mobileMenu: cn(
    "absolute inset-x-0 top-[calc(100%+10px)] z-50",
    "flex max-h-[min(75dvh,36rem)] flex-col",
    "overflow-hidden",
    "rounded-dialog border border-sidebar-muted-foreground/25",
    "bg-sidebar-deep text-sidebar-foreground",
    "shadow-[0_12px_32px_-8px_rgb(var(--shadow-rgb)/0.45)]",
    "origin-top",
    "data-[open=false]:pointer-events-none",
    "data-[open=false]:invisible",
    "data-[open=false]:translate-y-[-6px]",
    "data-[open=false]:opacity-0",
    "data-[open=true]:visible",
    "data-[open=true]:translate-y-0",
    "data-[open=true]:opacity-100",
    "transition-[opacity,transform,visibility] duration-200 ease-out",
  ),

  mobileMenuHeader: cn("flex shrink-0 items-center justify-between", "border-b border-sidebar-muted-foreground/20", "px-4 py-3"),

  mobileMenuBody: cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", "p-2.5", "[scrollbar-width:thin]"),

  mobileLink: cn(
    "rounded-field flex min-h-12 items-center gap-3",
    "px-3 py-3",
    "text-base font-semibold",
    "transition-colors duration-150",
    "hover:bg-sidebar-foreground/10",
    "focus-visible:ring-2 focus-visible:ring-primary/50",
    "focus-visible:outline-none",
    "[&_.ico]:text-primary-bright",
    "[&_.ico:last-child]:ms-auto",
    "[&_.ico:last-child]:size-[1em]",
    "[&_.ico:last-child]:text-sidebar-muted-foreground",
  ),

  mobileFooter: cn("shrink-0", "border-t border-sidebar-muted-foreground/25", "bg-sidebar-deep", "p-3"),

  mobileActions: cn("grid grid-cols-2 gap-2.5"),

  mobilePreferences: cn("mt-3 flex flex-col gap-3", "border-t border-sidebar-muted-foreground/25", "px-1 pt-3"),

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
} as const;

export function PublicNav() {
  const t = useTranslations("navigation.public");
  const tTheme = useTranslations("common.theme");
  const tA11y = useTranslations("common.a11y");

  const [open, setOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const active = useScrollSpy(LANDING_SECTION_IDS);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setOpen((previous) => !previous);
  }, []);

  const closeAndRestoreFocus = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (!navRef.current?.contains(target)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAndRestoreFocus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu, closeAndRestoreFocus]);

  useEffect(() => {
    const handleResize = () => {
      const trigger = triggerRef.current;

      if (!trigger) return;

      if (window.getComputedStyle(trigger).display === "none") {
        closeMenu();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [closeMenu]);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [open]);

  const renderNavigationLinks = (mobile = false) => {
    return PUBLIC_LINKS.map((link, index) => {
      const isActive = active === link.id;

      return (
        <Link
          key={link.id}
          ref={mobile && index === 0 ? firstLinkRef : undefined}
          href={link.href}
          aria-current={isActive ? "location" : undefined}
          onClick={mobile ? closeMenu : undefined}
          className={cn(
            mobile ? NAV_STYLES.mobileLink : NAV_STYLES.desktopLink,
            isActive
              ? mobile
                ? "bg-primary/16 text-sidebar-foreground shadow-[inset_0_0_0_1px_rgb(var(--primary-rgb)/0.4)]"
                : "bg-primary/10 text-sidebar-foreground"
              : "text-sidebar-muted-foreground",
          )}
        >
          {mobile && <Icon name={link.icon} />}

          {t(`links.${link.id}`)}

          {mobile ? (
            <Icon name="chevR" />
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-3 -bottom-px h-0.5",
                "bg-primary origin-center rounded-full",
                "transition-transform duration-200",
                isActive ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-75",
              )}
            />
          )}
        </Link>
      );
    });
  };
  return (
    <header ref={navRef} id="pnav" data-open={open} className={NAV_STYLES.header}>
      <div className={NAV_STYLES.container}>
        {/* Brand */}
        <Logo />

        {/* Desktop Navigation */}
        <nav aria-label={t("primaryAria")} className={NAV_STYLES.desktopNav}>
          {renderNavigationLinks()}
        </nav>

        {/* Desktop Actions */}
        <div className={NAV_STYLES.desktopActions}>
          <ThemeSwitcher onThemeChange={closeMenu} className={cn(NAV_STYLES.switcher)} />

          <LanguageSwitcher onLocaleChange={closeMenu} className={cn(NAV_STYLES.switcher)} />

          <div aria-hidden="true" className="bg-sidebar-muted-foreground/25 mx-1 h-6 w-px" />

          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "default" }),
              "text-sidebar-foreground border-transparent",
              "hover:border-sidebar-muted-foreground/25",
              "hover:bg-sidebar-foreground/10",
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
              "focus-visible:ring-offset-background focus-visible:ring-offset-2",
              "focus-visible:outline-none",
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
          aria-label={open ? tA11y("closeMenu") : t("menu")}
          aria-expanded={open}
          aria-controls="pmenu"
          onClick={toggleMenu}
          className={NAV_STYLES.burger}
        >
          <span aria-hidden="true" className={cn(NAV_STYLES.burgerLine, "top-3.75", open && "top-5.25 rotate-45")} />

          <span aria-hidden="true" className={cn(NAV_STYLES.burgerLine, "top-5.25", open && "opacity-0")} />

          <span aria-hidden="true" className={cn(NAV_STYLES.burgerLine, "top-6.75", open && "top-5.25 -rotate-45")} />
        </button>

        {/* Mobile Navigation */}
        <div ref={menuRef} id="pmenu" data-open={open} aria-hidden={!open} inert={!open} className={NAV_STYLES.mobileMenu}>
          {/* Menu Header */}
          <div className={NAV_STYLES.mobileMenuHeader}>
            <span className="text-sm font-semibold">{t("primaryAria")}</span>

            <button
              type="button"
              onClick={closeMenu}
              aria-label={tA11y("closeMenu")}
              className={cn(
                "flex size-9 items-center justify-center",
                "text-sidebar-muted-foreground rounded-lg",
                "hover:bg-sidebar-foreground/10 transition-colors",
                "hover:text-sidebar-foreground",
                "focus-visible:ring-primary/50 focus-visible:ring-2",
                "focus-visible:outline-none",
              )}
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className={NAV_STYLES.mobileMenuBody}>
            <nav aria-label={t("primaryAria")}>
              <div className="flex flex-col gap-1">{renderNavigationLinks(true)}</div>
            </nav>
          </div>

          {/* Menu Footer */}
          <div className={NAV_STYLES.mobileFooter}>
            {/* Authentication Actions */}
            <div className={NAV_STYLES.mobileActions}>
              <Link
                href="/login"
                onClick={closeMenu}
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    block: true,
                  }),
                  "border-sidebar-muted-foreground/25",
                  "bg-sidebar text-sidebar-foreground",
                  "hover:bg-sidebar-foreground/10",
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

            {/* Preferences */}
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
            <p className="text-sidebar-muted-foreground mt-3 text-center text-xs">{t("note")}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
