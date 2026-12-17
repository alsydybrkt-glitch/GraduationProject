import { z } from "zod";

import { code } from "@/lib/validation/codes";

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(1, code("fullNameRequired")),
    username: z.string().trim().min(1, code("usernameRequired")),
    email: z.string().trim().min(1, code("emailRequired")).email(code("emailInvalid")),
    password: z.string().min(8, code("passwordMin")),
    confirmPassword: z.string().min(1, code("confirmPasswordRequired")),
    terms: z.boolean().refine((value) => value, { message: code("termsRequired") }),
  })
  .refine((data) => data.password === data.confirmPassword, { message: code("passwordsMismatch"), path: ["confirmPassword"] });

export type RegisterFormValues = z.infer<typeof registerSchema>;
