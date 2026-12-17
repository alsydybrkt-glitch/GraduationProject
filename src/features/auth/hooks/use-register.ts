"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useErrorMessage } from "@/hooks/use-error-message";
import { useRouter } from "@/i18n/navigation";
import { queryKeys } from "@/lib/query/query-client";

import { authApi } from "../services/auth-api";
import type { RegisterInput } from "../types/auth.types";

export function useRegister() {
  const t = useTranslations("auth.register");
  const errorMessage = useErrorMessage();
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: RegisterInput) => authApi.register(input),
    onSuccess: ({ user }) => {
      queryClient.setQueryData(queryKeys.currentUser, user);
      toast(t("toastCreated"));
      router.push("/verify-email");
    },
  });

  return { ...mutation, errorMessage: mutation.error ? errorMessage(mutation.error) : null };
}
