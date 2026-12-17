import { z } from "zod";

import { code } from "@/lib/validation/codes";

export const loginSchema = z.object({
  email: z.string().trim().min(1, code("emailRequired")).email(code("emailInvalid")),
  password: z.string().min(1, code("passwordRequired")),
  remember: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
