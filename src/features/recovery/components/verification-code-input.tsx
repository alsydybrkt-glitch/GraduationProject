"use client";

import { useTranslations } from "next-intl";
import { forwardRef, type InputHTMLAttributes } from "react";

import { fieldVariants } from "@/components/ui/input";

type VerificationCodeInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "maxLength" | "inputMode">;

export const VerificationCodeInput = forwardRef<HTMLInputElement, VerificationCodeInputProps>(function VerificationCodeInput(props, ref) {
  const t = useTranslations("auth.verify");

  return (
    <label className={fieldVariants()}>
      <input
        {...props}
        ref={ref}
        type="text"
        inputMode="numeric"
        maxLength={6}
        autoComplete="one-time-code"
        pattern="[0-9]*"
        placeholder="••••••"
        aria-label={t("codeLabel")}
        className={[" w-full bg-transparent ps-[0.5em] text-center font-mono text-[28px] font-semibold tracking-[0.5em]", "[direction:ltr]", props.className]
          .filter(Boolean)
          .join(" ")}
      />
    </label>
  );
});
