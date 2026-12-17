import { z } from "zod";

import { code } from "@/lib/validation/codes";

export const suspendSchema = z.object({ value: z.string().trim().min(5, code("reasonRequired")) });
export const passwordSchema = z.object({ value: z.string().min(1, code("passwordConfirm")) });
export const noFieldSchema = z.object({ value: z.string() });

export const limitsSchema = z.object({
  concurrentScans: z.number().int().min(1, code("range1to20")).max(20, code("range1to20")),
  requestsPerSecond: z.number().int().min(1, code("range1to100")).max(100, code("range1to100")),
  retentionDays: z.number().int().min(7, code("range7to365")).max(365, code("range7to365")),
  resetExpiryMinutes: z.number().int().min(5, code("range5to120")).max(120, code("range5to120")),
});

export type LimitsFormValues = z.infer<typeof limitsSchema>;
