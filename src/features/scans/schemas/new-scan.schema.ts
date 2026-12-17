import { z } from "zod";

import { code, type ValidationCode } from "@/lib/validation/codes";

/** Same rules as the prototype `validateUrl`, including the SSRF-style private network block. Returns a validation code, or "" when valid. */
export function validateTargetUrl(raw: string): ValidationCode | "" {
  const value = raw.trim();
  if (!value) return code("urlRequired");
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return code("urlInvalid");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return code("urlProtocol");
  const h = url.hostname;
  const blocked =
    h === "localhost" ||
    /^127\./.test(h) ||
    /^10\./.test(h) ||
    /^192\.168\./.test(h) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(h) ||
    /^169\.254\./.test(h) ||
    h === "0.0.0.0" ||
    h === "[::1]" ||
    /\.(local|internal|localhost)$/.test(h) ||
    !h.includes(".");
  return blocked ? code("urlBlocked") : "";
}

export const newScanSchema = z.object({
  url: z.string().superRefine((value, ctx) => {
    const message = validateTargetUrl(value);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
  type: z.enum(["quick", "standard", "deep"]),
  options: z.object({ owasp: z.boolean(), sub: z.boolean(), ai: z.boolean(), auth: z.boolean() }),
  rate: z.enum(["5", "10", "25"]),
  depth: z.enum(["2", "3", "5"]),
  username: z.string().optional(),
  password: z.string().optional(),
  authorized: z.boolean().refine((v) => v, { message: code("authorizationRequired") }),
});

export type NewScanFormValues = z.infer<typeof newScanSchema>;

export const NEW_SCAN_DEFAULTS: NewScanFormValues = {
  url: "",
  type: "quick",
  options: { owasp: true, sub: false, ai: true, auth: false },
  rate: "10",
  depth: "3",
  username: "",
  password: "",
  authorized: false,
};
