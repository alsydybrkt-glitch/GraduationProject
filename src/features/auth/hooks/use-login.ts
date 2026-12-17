"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import { useRouter } from "@/i18n/navigation";

import { useErrorMessage } from "@/hooks/use-error-message";
import { queryKeys } from "@/lib/query/query-client";
import { safeNextPath } from "@/lib/utils/safe-redirect";

import { authApi } from "../services/auth-api";
import type { LoginInput } from "../types/auth.types";

export function useLogin() {
  const errorMessage = useErrorMessage();
  const router = useRouter();
  const params = useSearchParams();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: LoginInput) => authApi.login(input),
    onSuccess: async ({ user }) => {
      queryClient.setQueryData(queryKeys.currentUser, user);
      router.push(safeNextPath(params.get("next")));
      router.refresh();
    },
  });

  return { ...mutation, errorMessage: mutation.error ? errorMessage(mutation.error) : null };
}
