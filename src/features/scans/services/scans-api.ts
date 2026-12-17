import { apiClient, isApiConfigured } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { MOCK_SCANS } from "@/lib/mocks/scans";

import type { CreateScanInput, CreatedScan, Scan, VerificationMethod } from "../types/scan.types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Prototype behaviour: the first ownership check fails, the second succeeds. */
const verifyAttempts = new Map<string, number>();

export const scansApi = {
  list: async (): Promise<Scan[]> => {
    if (!isApiConfigured) {
      await wait(300);
      return MOCK_SCANS;
    }
    return apiClient.get<Scan[]>(endpoints.scans.list);
  },
  create: async (input: CreateScanInput): Promise<CreatedScan> => {
    if (!isApiConfigured) {
      await wait(400);
      return { id: "SC-012" };
    }
    return apiClient.post<CreatedScan>(endpoints.scans.list, input);
  },
  verifyOwnership: async (input: { hostname: string; method: VerificationMethod }): Promise<{ verified: boolean }> => {
    if (!isApiConfigured) {
      await wait(1200);
      const attempt = (verifyAttempts.get(input.hostname) ?? 0) + 1;
      verifyAttempts.set(input.hostname, attempt);
      return { verified: attempt >= 2 };
    }
    return apiClient.post<{ verified: boolean }>(endpoints.scans.verifyOwnership, input);
  },
};
