import type { IconName } from "@/components/ui/icon";

import type navigation from "../messages/en/navigation.json";

export type NavItemKey = keyof typeof navigation.items;
export type MobileNavKey = keyof typeof navigation.mobile;
export type PageKey = keyof typeof navigation.pages;

/** The scan the "Scan Results" shortcut opens until the backend can tell us the latest completed scan. */
export const DEFAULT_RESULTS_SCAN_ID = "SC-012";

export interface NavItem {
  /** Key in navigation.items. */
  labelKey: NavItemKey;
  href: string;
  icon: IconName;
  /** Pathname pattern that marks this item active. */
  match: RegExp;
}

export const MAIN_NAV: readonly NavItem[] = [
  { labelKey: "dashboard", href: "/dashboard", icon: "home", match: /^\/dashboard$/ },
  { labelKey: "newScan", href: "/scans/new", icon: "scan", match: /^\/scans\/(new|[^/]+\/progress)$/ },
  { labelKey: "scanHistory", href: "/scans/history", icon: "clock", match: /^\/scans\/history$/ },
  { labelKey: "schedules", href: "/schedules", icon: "calendar", match: /^\/schedules(\/|$)/ },
  { labelKey: "compare", href: "/compare", icon: "swap", match: /^\/compare$/ },
  { labelKey: "scanResults", href: `/scans/${DEFAULT_RESULTS_SCAN_ID}/results`, icon: "file", match: /^\/scans\/(?!new$|history$)[^/]+(\/results)?$|^\/vulnerabilities\/[^/]+$/ },
  { labelKey: "reports", href: "/reports", icon: "file", match: /^\/reports$/ },
  { labelKey: "vulnerabilities", href: "/vulnerabilities", icon: "shieldcheck", match: /^\/vulnerabilities$/ },
];

export const ACCOUNT_NAV: readonly NavItem[] = [
  { labelKey: "profile", href: "/profile", icon: "user", match: /^\/profile$/ },
  { labelKey: "settings", href: "/settings", icon: "gear", match: /^\/settings$/ },
  { labelKey: "uxStates", href: "/states", icon: "layers", match: /^\/states$/ },
];

export const ADMIN_NAV: readonly NavItem[] = [
  { labelKey: "adminOverview", href: "/admin", icon: "chart", match: /^\/admin$/ },
  { labelKey: "users", href: "/admin/users", icon: "users", match: /^\/admin\/users$/ },
  { labelKey: "scanMonitor", href: "/admin/scans", icon: "scan", match: /^\/admin\/scans$/ },
  { labelKey: "system", href: "/admin/system", icon: "gear", match: /^\/admin\/system$/ },
  { labelKey: "auditLog", href: "/admin/audit", icon: "file", match: /^\/admin\/audit$/ },
];

export const MOBILE_NAV: readonly { labelKey: MobileNavKey; href: string; icon: IconName; match: RegExp }[] = [
  { labelKey: "home", href: "/dashboard", icon: "home", match: MAIN_NAV[0].match },
  { labelKey: "newScan", href: "/scans/new", icon: "scan", match: MAIN_NAV[1].match },
  { labelKey: "history", href: "/scans/history", icon: "clock", match: MAIN_NAV[2].match },
  { labelKey: "results", href: `/scans/${DEFAULT_RESULTS_SCAN_ID}/results`, icon: "file", match: MAIN_NAV[5].match },
];

export interface PageMeta {
  /** Key in navigation.pages, which holds the localized title and subtitle. */
  key: PageKey;
  icon?: IconName;
}

/** Title block shown in the top bar. First match wins. */
const PAGE_META: readonly { match: RegExp; meta: PageMeta }[] = [
  { match: /^\/dashboard$/, meta: { key: "dashboard" } },
  { match: /^\/scans\/new$/, meta: { key: "newScan" } },
  { match: /^\/scans\/history$/, meta: { key: "scanHistory", icon: "clock" } },
  { match: /^\/scans\/[^/]+\/progress$/, meta: { key: "scanProgress" } },
  { match: /^\/scans\/[^/]+(\/results)?$/, meta: { key: "scanResults" } },
  { match: /^\/vulnerabilities\/[^/]+$/, meta: { key: "vulnerabilityDetails" } },
  { match: /^\/vulnerabilities$/, meta: { key: "vulnerabilities" } },
  { match: /^\/reports$/, meta: { key: "reports" } },
  { match: /^\/schedules(\/|$)/, meta: { key: "schedules", icon: "calendar" } },
  { match: /^\/compare$/, meta: { key: "compare", icon: "swap" } },
  { match: /^\/profile$/, meta: { key: "profile", icon: "user" } },
  { match: /^\/settings$/, meta: { key: "settings", icon: "gear" } },
  { match: /^\/states$/, meta: { key: "uxStates", icon: "layers" } },
  { match: /^\/admin$/, meta: { key: "adminOverview", icon: "shield" } },
  { match: /^\/admin\/users$/, meta: { key: "adminUsers", icon: "users" } },
  { match: /^\/admin\/scans$/, meta: { key: "adminScans", icon: "scan" } },
  { match: /^\/admin\/system$/, meta: { key: "adminSystem", icon: "gear" } },
  { match: /^\/admin\/audit$/, meta: { key: "adminAudit", icon: "file" } },
];

export function resolvePageMeta(pathname: string): PageMeta {
  return PAGE_META.find((entry) => entry.match.test(pathname))?.meta ?? { key: "dashboard" };
}

export function isActive(pathname: string, item: { match: RegExp }): boolean {
  return item.match.test(pathname);
}

export type NotificationKey = "scanCompleted" | "criticalFindings" | "scanRunning";

export const NOTIFICATIONS: readonly { icon: IconName; key: NotificationKey; values: { id?: string; count?: number }; href: string }[] = [
  { icon: "check", key: "scanCompleted", values: { id: DEFAULT_RESULTS_SCAN_ID, count: 28 }, href: `/scans/${DEFAULT_RESULTS_SCAN_ID}/results` },
  { icon: "alert", key: "criticalFindings", values: { count: 5 }, href: `/scans/${DEFAULT_RESULTS_SCAN_ID}/results` },
  { icon: "pulse", key: "scanRunning", values: { id: "SC-011" }, href: "/scans/SC-011/progress" },
];
