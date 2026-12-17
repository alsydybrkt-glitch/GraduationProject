"use client";

import { useQuery } from "@tanstack/react-query";

import { adminApi } from "../services/admin-api";
import { adminKeys } from "./use-admin";

/** True while maintenance mode is on. Users read it from the platform status, admins change it on the System page. */
export function useMaintenance(): boolean {
  const { data } = useQuery({ queryKey: adminKeys.system, queryFn: adminApi.system, staleTime: 30_000 });
  return data?.maintenance ?? false;
}
