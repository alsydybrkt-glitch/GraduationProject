/** Errors raised by the API client. UI code never shows `detail`; it maps `code` to copy. */
export type ApiErrorCode = "network" | "unauthorized" | "forbidden" | "not_found" | "validation" | "rate_limited" | "server" | "unknown";

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  /** Raw server detail. Log it, do not render it. */
  readonly detail?: unknown;

  constructor(code: ApiErrorCode, status: number, message: string, detail?: unknown) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.detail = detail;
  }
}

export function codeFromStatus(status: number): ApiErrorCode {
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 422 || status === 400) return "validation";
  if (status === 429) return "rate_limited";
  if (status >= 500) return "server";
  return "unknown";
}

/** Keys in the `errors` message namespace. The API stays language-neutral; the UI translates these. */
export type ErrorMessageKey = "NETWORK_ERROR" | "SESSION_EXPIRED" | "FORBIDDEN" | "NOT_FOUND" | "RATE_LIMITED" | "SERVER_ERROR" | "UNKNOWN";

/** Maps an error to the translation key for its safe, user-facing copy. Never exposes backend messages. */
export function errorMessageKey(error: unknown): ErrorMessageKey {
  const code = error instanceof ApiError ? error.code : "unknown";
  switch (code) {
    case "network":
      return "NETWORK_ERROR";
    case "unauthorized":
      return "SESSION_EXPIRED";
    case "forbidden":
      return "FORBIDDEN";
    case "not_found":
      return "NOT_FOUND";
    case "rate_limited":
      return "RATE_LIMITED";
    case "server":
      return "SERVER_ERROR";
    default:
      return "UNKNOWN";
  }
}
