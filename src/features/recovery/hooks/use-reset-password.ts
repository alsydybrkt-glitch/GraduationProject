"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { useErrorMessage } from "@/hooks/use-error-message";
import { useRouter } from "@/i18n/navigation";

import { recoveryApi } from "../services/recovery-api";

export function useResetPassword() {
  const t = useTranslations("auth.reset");
  const errorMessage = useErrorMessage();
  const router = useRouter();
  const token = useSearchParams().get("token");
  const mutation = useMutation({
    mutationFn: (password: string) => recoveryApi.resetPassword({ password, token }),
    onSuccess: () => {
      toast(t("toastUpdated"));
      router.push("/login");
    },
  });
  return { ...mutation, errorMessage: mutation.error ? errorMessage(mutation.error) : null };
}
