import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "@/lib/api/errors";

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: (count, error) => !(error instanceof ApiError && ["unauthorized", "forbidden", "not_found", "validation"].includes(error.code)) && count < 2,
      },
    },
  });
}

/** Central query keys so invalidation stays consistent across features. */
export const queryKeys = {
  currentUser: ["current-user"] as const,
  dashboard: ["dashboard"] as const,
  scans: (filters?: object) => ["scans", filters ?? {}] as const,
  scan: (id: string) => ["scans", id] as const,
  scanProgress: (id: string) => ["scans", id, "progress"] as const,
  scanLogs: (id: string) => ["scans", id, "logs"] as const,
  vulnerabilities: (filters?: object) => ["vulnerabilities", filters ?? {}] as const,
  vulnerability: (id: string) => ["vulnerabilities", id] as const,
  reports: ["reports"] as const,
  schedules: ["schedules"] as const,
  compare: (a: string, b: string) => ["compare", a, b] as const,
  profile: ["profile"] as const,
  settings: ["settings"] as const,
  admin: {
    overview: ["admin", "overview"] as const,
    users: (filters?: object) => ["admin", "users", filters ?? {}] as const,
    scans: (filters?: object) => ["admin", "scans", filters ?? {}] as const,
    system: ["admin", "system"] as const,
    audit: (filters?: object) => ["admin", "audit", filters ?? {}] as const,
  },
};
