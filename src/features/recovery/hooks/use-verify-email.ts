"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { useErrorMessage } from "@/hooks/use-error-message";
import { useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/errors";

import { recoveryApi } from "../services/recovery-api";

const RESEND_SECONDS = 60;

export function useVerifyEmail() {
  const t = useTranslations("auth.verify");
  const tv = useTranslations("validation.errors");
  const errorMessage = useErrorMessage();
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const verify = useMutation({
    mutationFn: recoveryApi.verifyEmail,
    onSuccess: () => {
      toast(t("toastVerified"));
      router.push("/dashboard");
      router.refresh();
    },
  });

  const resend = useMutation({
    mutationFn: recoveryApi.resendCode,
    onSuccess: () => {
      toast(t("toastResent"));
      setSecondsLeft(RESEND_SECONDS);
    },
  });

  const verifyError = verify.error instanceof ApiError && verify.error.code === "validation" ? tv("codeInvalid") : verify.error ? errorMessage(verify.error) : null;
  const resendNow = useCallback(() => resend.mutate(), [resend]);

  return { verify, verifyError, resendNow, resendPending: resend.isPending, secondsLeft };
}
