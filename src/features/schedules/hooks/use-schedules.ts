"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/query-client";

import { schedulesApi } from "../services/schedules-api";

export function useSchedules() {
  return useQuery({ queryKey: queryKeys.schedules, queryFn: schedulesApi.list });
}

export function useSchedule(id: string) {
  return useQuery({ queryKey: [...queryKeys.schedules, id], queryFn: () => schedulesApi.get(id) });
}

function useInvalidating<TVars, TData>(fn: (vars: TVars) => Promise<TData>) {
  const client = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.schedules }) });
}

export const useSaveSchedule = () => useInvalidating(schedulesApi.save);
export const useToggleSchedule = () => useInvalidating(schedulesApi.setActive);
export const useDeleteSchedule = () => useInvalidating(schedulesApi.remove);
export const useRunSchedule = () => useMutation({ mutationFn: schedulesApi.runNow });
