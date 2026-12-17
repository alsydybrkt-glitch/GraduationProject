import { z } from "zod";

export const settingsSchema = z.object({
  theme: z.enum(["Dark", "Light", "System"]),
  timezone: z.enum(["Africa/Cairo", "Europe/London", "America/New_York"]),
  dateFormat: z.enum(["mdy", "dmy", "iso"]),
  twoFactor: z.boolean(),
  notifyCompleted: z.boolean(),
  notifyCritical: z.boolean(),
  weeklySummary: z.boolean(),
  defaultScanType: z.enum(["Quick", "Standard", "Deep"]),
  aiByDefault: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const SETTINGS_DEFAULTS: SettingsFormValues = {
  theme: "Dark",
  timezone: "Africa/Cairo",
  dateFormat: "mdy",
  twoFactor: false,
  notifyCompleted: true,
  notifyCritical: true,
  weeklySummary: false,
  defaultScanType: "Quick",
  aiByDefault: true,
};
