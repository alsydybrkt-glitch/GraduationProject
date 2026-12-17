"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/query-client";

import { authApi } from "../services/auth-api";

export function useCurrentUser() {
  return useQuery({ queryKey: queryKeys.currentUser, queryFn: authApi.me, staleTime: 5 * 60_000 });
}
