import { apiClient, isApiConfigured } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiError } from "@/lib/api/errors";

const localOk = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
};

export const recoveryApi = {
  forgotPassword: async (email: string): Promise<void> => {
    if (!isApiConfigured) return localOk();
    await apiClient.post<void>(endpoints.auth.forgotPassword, { email });
  },
  resetPassword: async (input: { password: string; token: string | null }): Promise<void> => {
    if (!isApiConfigured) return localOk();
    await apiClient.post<void>(endpoints.auth.resetPassword, input);
  },
  verifyEmail: async (code: string): Promise<void> => {
    if (!isApiConfigured) {
      await localOk();
      if (code === "000000") throw new ApiError("validation", 422, "Invalid code");
      return;
    }
    await apiClient.post<void>(endpoints.auth.verifyEmail, { code });
  },
  resendCode: async (): Promise<void> => {
    if (!isApiConfigured) return localOk();
    await apiClient.post<void>(endpoints.auth.resendCode);
  },
};
