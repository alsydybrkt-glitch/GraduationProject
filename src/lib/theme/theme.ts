export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "intelliscan-theme";
/** Dark is the brand default; users can switch to Light or follow their OS from Settings. */
export const DEFAULT_THEME: Theme = "dark";
export const THEME_COLORS: Record<ResolvedTheme, string> = { dark: "#0d090b", light: "#f4f4f6" };

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark" || value === "system";
}

