"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { adminApi } from "../services/admin-api";

export const adminKeys = {
  users: ["admin", "users"] as const,
  audit: ["admin", "audit"] as const,
  scans: ["admin", "scans"] as const,
  system: ["admin", "system"] as const,
};

export const useAdminUsers = () => useQuery({ queryKey: adminKeys.users, queryFn: adminApi.users });
export const useAuditLog = () => useQuery({ queryKey: adminKeys.audit, queryFn: adminApi.audit });
export const useAdminScans = () => useQuery({ queryKey: adminKeys.scans, queryFn: adminApi.scans });
export const useSystemState = () => useQuery({ queryKey: adminKeys.system, queryFn: adminApi.system });

function useAdminMutation<TVars, TData>(fn: (vars: TVars) => Promise<TData>) {
  const client = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => client.invalidateQueries({ queryKey: ["admin"] }) });
}

export const useUserAction = () => useAdminMutation(adminApi.userAction);
export const useCancelScan = () => useAdminMutation(adminApi.cancelScan);
export const useSetMaintenance = () => useAdminMutation(adminApi.setMaintenance);
export const useSaveLimits = () => useAdminMutation(adminApi.saveLimits);
export const useCheckRules = () => useMutation({ mutationFn: adminApi.checkRules });
