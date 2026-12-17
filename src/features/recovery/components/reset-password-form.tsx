"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

import { AuthCard, FormError } from "@/features/auth/components/auth-card";
import { PasswordInput } from "@/features/auth/components/password-input";

import { useValidationMessage } from "@/hooks/use-validation-message";

import { useResetPassword } from "../hooks/use-reset-password";
import { resetPasswordSchema, type ResetPasswordValues } from "../schemas/recovery.schema";

import { PasswordStrength } from "./password-strength";

export function ResetPasswordForm() {
  const t = useTranslations("auth.reset");

  const validationMessage = useValidationMessage();
  const reset = useResetPassword();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const passwordError = validationMessage(errors.password?.message);
  const confirmPasswordError = validationMessage(errors.confirmPassword?.message);

  const isPending = reset.isPending;

  const onSubmit = ({ password }: ResetPasswordValues) => {
    reset.mutate(password);
  };

  return (
    <AuthCard title={t("title")} subtitle={t("subtitle")}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={isPending} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="reset-password" className="text-text-strong text-sm font-medium">
            {t("newPassword")}
          </label>

          <PasswordInput
            id="reset-password"
            placeholder={t("newPassword")}
            autoComplete="new-password"
            aria-invalid={!!passwordError}
            aria-describedby={passwordError ? "reset-password-error" : undefined}
            {...register("password")}
          />

          {passwordError && (
            <p id="reset-password-error" role="alert" className="text-danger-text text-sm">
              {passwordError}
            </p>
          )}
        </div>

        <PasswordStrength value={password} />

        <div className="flex flex-col gap-2">
          <label htmlFor="reset-confirm-password" className="text-text-strong text-sm font-medium">
            {t("confirmPassword")}
          </label>

          <PasswordInput
            id="reset-confirm-password"
            placeholder={t("confirmPassword")}
            autoComplete="new-password"
            aria-invalid={!!confirmPasswordError}
            aria-describedby={confirmPasswordError ? "reset-confirm-password-error" : undefined}
            {...register("confirmPassword")}
          />

          {confirmPasswordError && (
            <p id="reset-confirm-password-error" role="alert" className="text-danger-text text-sm">
              {confirmPasswordError}
            </p>
          )}
        </div>

        <FormError message={reset.errorMessage} />

        <Button type="submit" variant="primary" block loading={isPending} disabled={isPending} className="h-12.5 text-base">
          {t("submit")}
          <Icon name="arrowR" />
        </Button>
      </form>

      <p className="text-muted-foreground mt-5 text-center text-sm">{t("note")}</p>
    </AuthCard>
  );
}
