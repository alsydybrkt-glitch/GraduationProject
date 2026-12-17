"use client";

import { useMutation } from "@tanstack/react-query";

import { useErrorMessage } from "@/hooks/use-error-message";

import { recoveryApi } from "../services/recovery-api";

export function useForgotPassword() {
  const errorMessage = useErrorMessage();
  const mutation = useMutation({ mutationFn: recoveryApi.forgotPassword });
  return { ...mutation, errorMessage: mutation.error ? errorMessage(mutation.error) : null };
}
