"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "@/i18n/navigation";

import { authApi, type OAuthProvider } from "../services/auth-api";

export function useOAuthLogin() {
  const router = useRouter();
  return useMutation({
    mutationFn: (provider: OAuthProvider) => authApi.startOAuth(provider),
    onSuccess: ({ redirected }) => {
      if (!redirected) {
        router.push("/dashboard");
        router.refresh();
      }
    },
  });
}
