import { apiClient, isApiConfigured } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { MOCK_DASHBOARD } from "@/lib/mocks/dashboard";

import type { DashboardData } from "../types/dashboard.types";

export const dashboardApi = {
  get: async (): Promise<DashboardData> => {
    if (!isApiConfigured) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      return MOCK_DASHBOARD;
    }
    return apiClient.get<DashboardData>(endpoints.dashboard);
  },
};
