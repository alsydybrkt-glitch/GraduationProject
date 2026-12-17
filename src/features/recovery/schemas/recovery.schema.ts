import { z } from "zod";

import { code } from "@/lib/validation/codes";

export const forgotPasswordSchema = z.object({
  email: z.string().trim().min(1, code("emailRequired")).email(code("emailInvalid")),
});
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, code("passwordMin")),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, { message: code("passwordsMismatch"), path: ["confirmPassword"] });
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export const verifyEmailSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, code("codeInvalid"))
    .refine((value) => value !== "000000", code("codeInvalid")),
});
export type VerifyEmailValues = z.infer<typeof verifyEmailSchema>;

export function passwordScore(value: string): number {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value) && value.length >= 10) score++;
  return score;
}
