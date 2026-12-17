import { z } from "zod";

import { code } from "@/lib/validation/codes";

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, code("fullNameShort")),
  username: z
    .string()
    .trim()
    .min(3, code("usernameShort"))
    .regex(/^[a-z0-9_.]+$/i, code("usernameChars")),
  email: z.string().trim().email(code("emailInvalid")),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
