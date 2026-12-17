"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/query-client";

import { vulnerabilitiesApi } from "../services/vulnerabilities-api";

export function useVulnerabilities() {
  return useQuery({ queryKey: queryKeys.vulnerabilities(), queryFn: vulnerabilitiesApi.list });
}

export function useVulnerability(id: string) {
  return useQuery({ queryKey: queryKeys.vulnerability(id), queryFn: () => vulnerabilitiesApi.get(id) });
}
