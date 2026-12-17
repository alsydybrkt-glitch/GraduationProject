"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { AccountNav } from "@/components/layouts/navigation/account-nav";
import { AdminNav } from "@/components/layouts/navigation/admin-nav";
import { MainNav } from "@/components/layouts/navigation/main-nav";
import { navItemVariants } from "@/components/layouts/navigation/nav-styles";

import { BrandWordmark } from "@/components/shared/branding/logo";
import { LogoMark } from "@/components/shared/branding/logo-mark";

import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

interface AppSidebarProps {
  pathname: string;
  showAdmin: boolean;
  onClose: () => void;
}

const SIDEBAR_STYLES = {
  base: [
    "side relative sticky top-0 z-40",
    "flex h-dvh min-h-0 flex-col gap-1.5",
    "overflow-x-hidden overflow-y-auto overscroll-contain",
    "border-sidebar-muted-foreground/25 border-e text-sidebar-foreground",
    "bg-[linear-gradient(180deg,var(--sidebar),var(--sidebar-deep))]",
    "px-3.5 py-[18px]",
    "scrollbar-none",
  ],

  decoration: [
    "after:pointer-events-none after:absolute",
    "after:-inset-x-[40%] after:-bottom-[8%]",
    "after:h-[38%]",
    "after:bg-[length:9px_9px]",
    "after:bg-[radial-gradient(circle,rgb(var(--primary-rgb)/0.35)_1px,transparent_1.6px)]",
    "after:opacity-50 after:content-['']",
    "after:[mask-image:radial-gradient(ellipse_at_50%_100%,#000_10%,transparent_68%)]",
  ],

  mobile: [
    "max-shell:fixed max-shell:inset-y-0 max-shell:start-0",
    "max-shell:z-40 max-shell:h-dvh max-shell:w-[270px]",
    "max-shell:-translate-x-[105%]",
    "max-shell:rounded-none max-shell:rounded-e-xl",
    "max-shell:pt-[max(18px,env(safe-area-inset-top,0px))]",
    "max-shell:transition-transform max-shell:duration-300",
    "max-shell:ease-[cubic-bezier(0.22,1,0.36,1)]",
    "ltr:max-shell:pl-[max(14px,env(safe-area-inset-left,0px))]",
    "rtl:max-shell:translate-x-[105%]",
    "rtl:max-shell:pr-[max(14px,env(safe-area-inset-right,0px))]",
    "group-data-[open=true]/shell:max-shell:translate-x-0",
    "max-shell:will-change-transform",
  ],

  admin: ["compact gap-0.5 py-3.5", "[&_.brand]:pb-1.5", "[&_.nav]:py-[7px]", "[&_.navlbl]:pb-1 [&_.navlbl]:pt-2"],
};

export function AppSidebar({ pathname, showAdmin, onClose }: AppSidebarProps) {
  const t = useTranslations("navigation");

  return (
    <aside aria-label={t("sidebar.label")} className={cn(SIDEBAR_STYLES.base, SIDEBAR_STYLES.decoration, SIDEBAR_STYLES.mobile, showAdmin && SIDEBAR_STYLES.admin)}>
      {/* Brand Header */}
      <div className="flex shrink-0 items-center justify-between gap-2">
        <Link href="/dashboard" className="brand relative z-[1] flex min-w-0 items-center gap-2.5 px-2 py-1">
          <LogoMark size={40} />
          <BrandWordmark />
        </Link>

        <IconButton
          onClick={onClose}
          aria-label={t("sidebar.closeMenu")}
          className={cn(
            "hidden shrink-0",
            "border-sidebar-muted-foreground/25",
            "bg-sidebar-deep text-sidebar-foreground",
            "hover:bg-sidebar hover:border-sidebar-muted-foreground/50",
            "max-shell:grid",
          )}
        >
          <Icon name="x" className="size-5" />
        </IconButton>
      </div>

      {/* Navigation */}
      <div className="relative z-[1] flex flex-col gap-1">
        <MainNav pathname={pathname} />
        <AccountNav pathname={pathname} />

        {showAdmin && <AdminNav pathname={pathname} />}
      </div>

      {/* Help */}
      <button type="button" className={cn(navItemVariants(), "relative z-[1] shrink-0")} onClick={() => toast(t("sidebar.helpToast"))}>
        <Icon name="help" />
        {t("sidebar.helpDocs")}
      </button>

      {/* Upgrade Card */}
      <div
        className={cn("pro relative z-[1] mt-auto shrink-0", "rounded-field border-sidebar-muted-foreground/25 border", "bg-sidebar-deep/55 p-3.5", "max-2xs:px-2.5 max-sm:p-3")}
      >
        <h4 className="mb-1 flex items-center gap-2 text-base">
          <Icon name="crown" className="text-sidebar-foreground" />
          {t("sidebar.proTitle")}
        </h4>

        <p className="text-sidebar-muted-foreground mb-2.5 text-xs leading-relaxed">{t("sidebar.proText")}</p>

        <button type="button" className={cn(buttonVariants({ variant: "primary", block: true }))} onClick={() => toast(t("sidebar.upgradeToast"))}>
          {t("sidebar.upgrade")}
          <Icon name="arrowR" />
        </button>
      </div>
    </aside>
  );
}
