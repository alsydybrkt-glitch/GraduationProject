"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

import { AuthCard, FormError } from "@/features/auth/components/auth-card";

import { useValidationMessage } from "@/hooks/use-validation-message";

import { Link } from "@/i18n/navigation";

import { cn } from "@/lib/utils/cn";

import { useVerifyEmail } from "../hooks/use-verify-email";
import { verifyEmailSchema, type VerifyEmailValues } from "../schemas/recovery.schema";

import { VerificationCodeInput } from "./verification-code-input";

export function VerifyEmailForm() {
  const t = useTranslations("auth.verify");

  const validationMessage = useValidationMessage();

  const { verify, verifyError, resendNow, resendPending, secondsLeft } = useVerifyEmail();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyEmailValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      code: "",
    },
  });

  const codeError = validationMessage(errors.code?.message);

  const isVerifying = verify.isPending;
  const isResending = resendPending;

  const isResendDisabled = secondsLeft > 0 || isResending;

  const onSubmit = ({ code }: VerifyEmailValues) => {
    verify.mutate(code);
  };

  return (
    <AuthCard title={t("title")} subtitle={t("subtitle")}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={isVerifying} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <VerificationCodeInput aria-invalid={!!codeError} aria-describedby={codeError ? "verify-code-error" : undefined} disabled={isVerifying} {...register("code")} />

          {codeError && (
            <p id="verify-code-error" role="alert" className="text-danger-text text-sm">
              {codeError}
            </p>
          )}
        </div>

        <FormError message={verifyError} />

        <Button type="submit" variant="primary" block loading={isVerifying} disabled={isVerifying} className="h-12.5 text-base">
          {t("submit")}
          <Icon name="check" />
        </Button>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-sm">
        <span className="text-muted-foreground">{t("noCode")}</span>

        <button
          type="button"
          disabled={isResendDisabled}
          onClick={resendNow}
          className={cn(
            "text-primary-bright rounded-sm font-medium transition-colors",
            "hover:text-primary focus-visible:ring-2 focus-visible:outline-none",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
          )}
        >
          {secondsLeft > 0
            ? t("resendIn", {
                time: `0:${String(secondsLeft).padStart(2, "0")}`,
              })
            : isResending
              ? t("resending")
              : t("resend")}
        </button>
      </div>

      <p className="text-muted-foreground text-center text-xs">{t("prototype")}</p>

      <p className="mt-1.5 text-center text-sm">
        <Link href="/login" className="text-primary-bright hover:text-primary font-medium transition-colors">
          {t("differentAccount")}
        </Link>
      </p>
    </AuthCard>
  );
}
