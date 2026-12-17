import { apiClient, isApiConfigured } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";

import type { AuthResponse, CurrentUser, LoginInput, RegisterInput } from "../types/auth.types";

/** Real NestJS path when configured, otherwise the development stand-in under /api/dev-auth. */
const path = (real: string, dev: string) => (isApiConfigured ? real : `/api/dev-auth/${dev}`);

export type OAuthProvider = "google" | "github";

export const authApi = {
  login: (input: LoginInput) => apiClient.post<AuthResponse>(path(endpoints.auth.login, "login"), input),
  register: (input: RegisterInput) => apiClient.post<AuthResponse>(path(endpoints.auth.register, "register"), input),
  logout: () => apiClient.post<void>(path(endpoints.auth.logout, "logout")),
  me: () => apiClient.get<CurrentUser>(path(endpoints.auth.me, "me")),
  /** Dev only: lets the prototype's "Switch to admin" control keep working. */
  switchRole: (role: "user" | "admin") => apiClient.post<{ user: CurrentUser }>("/api/dev-auth/role", { role }),

  /**
   * OAuth integration boundary. With a real backend this navigates to the provider redirect.
   * Without one it signs in the demo user so the flow stays testable.
   */
  async startOAuth(provider: OAuthProvider): Promise<{ redirected: boolean }> {
    if (isApiConfigured) {
      // External provider URL, so a full-page navigation is intended.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/oauth/${provider}`;
      return { redirected: true };
    }
    await apiClient.post<AuthResponse>("/api/dev-auth/login", { remember: false });
    return { redirected: false };
  },
};
