"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

export function DemoButton() {
  const t = useTranslations("common.landing.hero");

  return (
    <button
      type="button"
      onClick={() => toast(t("demoToast"))}
      className={cn(
        "group inline-flex h-13.5 items-center gap-2.5",
        "rounded-field border-border-strong border",
        "bg-surface/50 px-4",
        "text-text-strong text-sm font-semibold",
        "transition-all duration-200",
        "hover:border-primary/50 hover:bg-primary/5",
        "focus-visible:outline-2 focus-visible:outline-offset-4",
        "focus-visible:outline-primary",
        "max-sm:h-12.5 max-sm:flex-none",
        "max-sm:gap-2 max-sm:px-3",
      )}
    >
      <span
        className={cn(
          "grid size-8.5 flex-none place-items-center",
          "border-primary/30 rounded-full border",
          "bg-primary/10 text-primary-bright",
          "transition-all duration-200",
          "group-hover:border-primary/50",
          "group-hover:bg-primary/15",
          "group-hover:scale-105",
          "[&_.ico]:size-4",
        )}
      >
        <Icon name="play" bare />
      </span>

      <span>{t("demo")}</span>

      <small className="text-muted-foreground text-xs font-medium max-sm:hidden">{t("demoLength")}</small>
    </button>
  );
}
