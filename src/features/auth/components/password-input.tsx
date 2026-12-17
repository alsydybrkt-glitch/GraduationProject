"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { iconButtonVariants } from "@/components/ui/icon-button";

import { cn } from "@/lib/utils/cn";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput({ className, ...props }, ref) {
  const t = useTranslations("auth.passwordInput");
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      ref={ref}
      type={visible ? "text" : "password"}
      leading={<Icon name="lock" />}
      trailing={
        <button
          type="button"
          className={cn(
            iconButtonVariants(),
            "text-muted-foreground size-10 shrink-0 border-0 bg-transparent",
            "hover:bg-surface-raised hover:text-text-strong",
            "focus-visible:ring-2 focus-visible:outline-none",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
          )}
          aria-label={visible ? t("hide") : t("show")}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          <Icon name={visible ? "eyeOff" : "eye"} />
        </button>
      }
      className={className}
    />
  );
});

PasswordInput.displayName = "PasswordInput";
