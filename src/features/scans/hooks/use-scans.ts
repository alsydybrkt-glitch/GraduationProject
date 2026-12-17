"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/query-client";

import { scansApi } from "../services/scans-api";

export function useScans() {
  return useQuery({ queryKey: queryKeys.scans(), queryFn: scansApi.list });
}
