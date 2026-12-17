"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

import { DEMO_CREDENTIALS, IS_DEMO } from "@/config/demo.config";

import { useValidationMessage } from "@/hooks/use-validation-message";

import { Link } from "@/i18n/navigation";

import { useLogin } from "../hooks/use-login";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";

import { AuthCard, FormError } from "./auth-card";
import { PasswordInput } from "./password-input";
import { RememberMe } from "./remember-me";
import { SocialLogin } from "./social-login";

export function LoginForm() {
  const t = useTranslations("auth.login");

  const validationMessage = useValidationMessage();
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: IS_DEMO ? DEMO_CREDENTIALS.email : "",
      password: IS_DEMO ? DEMO_CREDENTIALS.password : "",
      remember: true,
    },
  });

  const emailError = validationMessage(errors.email?.message);
  const passwordError = validationMessage(errors.password?.message);

  const isPending = login.isPending || isSubmitting;

  const onSubmit = (values: LoginFormValues) => {
    login.mutate(values);
  };

  return (
    <AuthCard title={t("title")} subtitle={t("subtitle")}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={isPending} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="login-email" className="text-text-strong text-label font-medium">
            {t("email")}
          </label>

          <Input
            id="login-email"
            type="email"
            placeholder={t("email")}
            autoComplete="email"
            leading={<Icon name="mail" />}
            aria-invalid={!!emailError}
            aria-describedby={emailError ? "login-email-error" : undefined}
            {...register("email")}
          />

          {emailError && (
            <p id="login-email-error" role="alert" className="text-danger-text text-sm">
              {emailError}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="login-password" className="text-text-strong text-label font-medium">
            {t("password")}
          </label>

          <PasswordInput
            id="login-password"
            placeholder={t("password")}
            autoComplete="current-password"
            aria-invalid={!!passwordError}
            aria-describedby={passwordError ? "login-password-error" : undefined}
            {...register("password")}
          />

          {passwordError && (
            <p id="login-password-error" role="alert" className="text-danger-text text-sm">
              {passwordError}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <RememberMe {...register("remember")} />

          <Link
            href="/forgot-password"
            className="text-primary-bright hover:text-primary focus-visible:ring-primary rounded-sm text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {t("forgot")}
          </Link>
        </div>

        <FormError message={login.errorMessage} />

        <Button type="submit" variant="primary" block loading={isPending} disabled={isPending} className="h-12.5 text-base">
          {t("submit")}
          <Icon name="arrowR" />
        </Button>
      </form>

      <SocialLogin />

      <p className="text-text-soft mt-5 text-center text-sm">
        {t("noAccount")}{" "}
        <Link href="/register" className="text-primary-bright hover:text-primary font-medium transition-colors">
          {t("register")}
        </Link>
      </p>
    </AuthCard>
  );
}
