"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button, buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

import { AuthCard, FormError, authCardClass, authTitleClass } from "@/features/auth/components/auth-card";

import { useValidationMessage } from "@/hooks/use-validation-message";

import { Link } from "@/i18n/navigation";

import { cn } from "@/lib/utils/cn";

import { useForgotPassword } from "../hooks/use-forgot-password";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../schemas/recovery.schema";

export function ForgotPasswordForm() {
  const t = useTranslations("auth.forgot");

  const validationMessage = useValidationMessage();
  const forgot = useForgotPassword();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const emailError = validationMessage(errors.email?.message);
  const isPending = forgot.isPending;

  const onSubmit = ({ email }: ForgotPasswordValues) => {
    forgot.mutate(email);
  };

  if (forgot.isSuccess) {
    return (
      <div className={cn(authCardClass, "flex flex-col gap-6")}>
        <div className="flex flex-col items-center gap-3 py-2 text-center">
          <span className="border-success/35 bg-success/10 text-success-text grid size-16 place-items-center rounded-full border">
            <Icon name="mail" className="size-7" />
          </span>

          <div className="flex flex-col gap-2">
            <h2 className={authTitleClass}>{t("checkTitle")}</h2>

            <p className="text-muted-foreground text-sm leading-relaxed">
              {t.rich("checkText", {
                email: getValues("email"),
                emailTag: (chunks) => <strong className="text-foreground font-semibold">{chunks}</strong>,
              })}
            </p>
          </div>
        </div>

        <Link href="/reset-password" className={cn(buttonVariants({ variant: "primary", block: true }), "h-12.5")}>
          {t("openLink")}
        </Link>

        <p className="text-center text-sm">
          <Link href="/login" className="text-primary-bright hover:text-primary font-medium transition-colors">
            {t("back")}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <AuthCard title={t("title")} subtitle={t("subtitle")}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={isPending} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="forgot-email" className="text-text-strong text-sm font-medium">
            {t("email")}
          </label>

          <Input
            id="forgot-email"
            type="email"
            placeholder={t("email")}
            autoComplete="email"
            leading={<Icon name="mail" />}
            aria-invalid={!!emailError}
            aria-describedby={emailError ? "forgot-email-error" : undefined}
            {...register("email")}
          />

          {emailError && (
            <p id="forgot-email-error" role="alert" className="text-danger-text text-sm">
              {emailError}
            </p>
          )}
        </div>

        <FormError message={forgot.errorMessage} />

        <Button type="submit" variant="primary" block loading={isPending} disabled={isPending} className="h-12.5 text-base">
          {t("submit")}
          <Icon name="arrowR" />
        </Button>
      </form>

      <p className="mt-5 text-center text-sm">
        <Link href="/login" className="text-primary-bright hover:text-primary font-medium transition-colors">
          {t("back")}
        </Link>
      </p>
    </AuthCard>
  );
}
