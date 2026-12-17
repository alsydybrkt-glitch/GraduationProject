"use client";

import { useTranslations } from "next-intl";
import { forwardRef, type InputHTMLAttributes } from "react";

import { Checkbox } from "@/components/ui/checkbox";

import { cn } from "@/lib/utils/cn";

export const RememberMe = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, "type">>(function RememberMe({ className, ...props }, ref) {
  const t = useTranslations("auth.login");

  return (
    <label
      className={cn(
        "group inline-flex w-fit cursor-pointer items-center gap-2.5 select-none",
        "text-muted-foreground text-sm transition-colors",
        "hover:text-foreground",
        "focus-within:text-foreground",
        className,
      )}
    >
      <Checkbox ref={ref} {...props} className="shrink-0" />

      <span className="leading-5">{t("remember")}</span>
    </label>
  );
});
