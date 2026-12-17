export type UserRole = "user" | "admin";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  /** Permission keys granted by the backend. Used for fine-grained checks later. */
  permissions: string[];
}

export interface LoginInput {
  email: string;
  password: string;
  remember: boolean;
}

export interface RegisterInput {
  fullName: string;
  username: string;
  email: string;
  password: string;
}

/** What the backend returns after sign-in. Tokens travel in httpOnly cookies, never in JS. */
export interface AuthResponse {
  user: CurrentUser;
  /** ISO timestamp when the access token expires. */
  expiresAt: string;
}
