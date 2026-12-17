"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/query-client";

import { compareApi } from "../services/compare-api";

export function useCompareOptions() {
  return useQuery({ queryKey: ["compare", "options"], queryFn: compareApi.scans });
}

export function useComparison(from: string, to: string) {
  return useQuery({ queryKey: queryKeys.compare(from, to), queryFn: () => compareApi.compare(from, to), enabled: from !== to });
}
