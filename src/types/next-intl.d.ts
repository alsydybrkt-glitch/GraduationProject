import type { formats } from "@/i18n/formats";
import type { Locale } from "@/i18n/routing";

import type auth from "../messages/en/auth.json";
import type common from "../messages/en/common.json";
import type compare from "../messages/en/compare.json";
import type dashboard from "../messages/en/dashboard.json";
import type errors from "../messages/en/errors.json";
import type navigation from "../messages/en/navigation.json";
import type profile from "../messages/en/profile.json";
import type reports from "../messages/en/reports.json";
import type scans from "../messages/en/scans.json";
import type schedules from "../messages/en/schedules.json";
import type settings from "../messages/en/settings.json";
import type validation from "../messages/en/validation.json";
import type vulnerabilities from "../messages/en/vulnerabilities.json";

/** English is the reference shape: invalid keys become TypeScript errors. */
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Formats: typeof formats;
    Messages: {
      common: typeof common;
      auth: typeof auth;
      dashboard: typeof dashboard;
      scans: typeof scans;
      vulnerabilities: typeof vulnerabilities;
      reports: typeof reports;
      schedules: typeof schedules;
      compare: typeof compare;
      profile: typeof profile;
      settings: typeof settings;
      navigation: typeof navigation;
      validation: typeof validation;
      errors: typeof errors;
    };
  }
}
