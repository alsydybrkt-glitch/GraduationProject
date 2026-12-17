import { apiClient, isApiConfigured } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiError } from "@/lib/api/errors";
import { MOCK_VULNERABILITIES } from "@/lib/mocks/vulnerabilities";

import type { Vulnerability } from "../types/vulnerability.types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const vulnerabilitiesApi = {
  list: async (): Promise<Vulnerability[]> => {
    if (!isApiConfigured) {
      await wait(300);
      return MOCK_VULNERABILITIES;
    }
    return apiClient.get<Vulnerability[]>(endpoints.vulnerabilities.list);
  },
  get: async (id: string): Promise<Vulnerability> => {
    if (!isApiConfigured) {
      await wait(250);
      const found = MOCK_VULNERABILITIES.find((v) => v.id === id);
      if (!found) throw new ApiError("not_found", 404, "Vulnerability not found");
      return found;
    }
    return apiClient.get<Vulnerability>(endpoints.vulnerabilities.detail(id));
  },
};
