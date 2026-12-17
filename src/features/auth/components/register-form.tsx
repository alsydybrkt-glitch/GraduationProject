"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTranslations } from "next-intl";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

import { useValidationMessage } from "@/hooks/use-validation-message";
import { Link } from "@/i18n/navigation";

import { useRegister } from "../hooks/use-register";
import { registerSchema, type RegisterFormValues } from "../schemas/register.schema";

import { AuthCard, FormError } from "./auth-card";
import { PasswordInput } from "./password-input";
import { SocialLogin } from "./social-login";

export function RegisterForm() {
  const t = useTranslations("auth.register");
  const validationMessage = useValidationMessage();
  const registration = useRegister();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const firstFieldError = Object.values(errors).find((error) => error?.message)?.message;

  const errorMessage = validationMessage(firstFieldError) ?? registration.errorMessage;

  const onSubmit = handleSubmit(({ fullName, username, email, password }) => {
    registration.mutate({
      fullName,
      username,
      email,
      password,
    });
  });

  return (
    <AuthCard title={t("title")} subtitle={t("subtitle")}>
      <form noValidate onSubmit={onSubmit} aria-busy={registration.isPending} className="flex flex-col gap-4 max-sm:gap-3.5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            placeholder={t("fullName")}
            aria-label={t("fullName")}
            autoComplete="name"
            leading={<Icon name="user" />}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "register-error" : undefined}
            {...register("fullName")}
          />

          <Input
            placeholder={t("username")}
            aria-label={t("username")}
            autoComplete="username"
            leading={<Icon name="users" />}
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? "register-error" : undefined}
            {...register("username")}
          />
        </div>

        <Input
          type="email"
          placeholder={t("email")}
          aria-label={t("email")}
          autoComplete="email"
          leading={<Icon name="mail" />}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "register-error" : undefined}
          {...register("email")}
        />

        <PasswordInput
          placeholder={t("password")}
          aria-label={t("password")}
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "register-error" : undefined}
          {...register("password")}
        />

        <PasswordInput
          placeholder={t("confirmPassword")}
          aria-label={t("confirmPassword")}
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={errors.confirmPassword ? "register-error" : undefined}
          {...register("confirmPassword")}
        />

        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <div className="flex min-w-0 items-start gap-2.5">
              <Checkbox
                id="register-terms"
                checked={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
                className="mt-0.5 shrink-0"
                aria-invalid={!!errors.terms}
              />

              <label htmlFor="register-terms" className="text-text-soft min-w-0 cursor-pointer text-label leading-relaxed">
                {t.rich("terms", {
                  terms: (chunks) => (
                    <Link className="text-primary-bright font-medium underline-offset-4 hover:underline" href="/terms">
                      {chunks}
                    </Link>
                  ),
                  privacy: (chunks) => (
                    <Link className="text-primary-bright font-medium underline-offset-4 hover:underline" href="/privacy">
                      {chunks}
                    </Link>
                  ),
                })}
              </label>
            </div>
          )}
        />

        <FormError message={errorMessage} className="mt-0" />

        <Button type="submit" variant="primary" block loading={registration.isPending} disabled={registration.isPending} className="h-12.5 text-base">
          {t("submit")}
          <Icon name="arrowR" />
        </Button>
      </form>

      <SocialLogin />

      <p className="text-text-soft mt-4 text-center text-sm">
        {t("haveAccount")}{" "}
        <Link className="text-primary-bright font-medium underline-offset-4 hover:underline" href="/login">
          {t("login")}
        </Link>
      </p>
    </AuthCard>
  );
}
