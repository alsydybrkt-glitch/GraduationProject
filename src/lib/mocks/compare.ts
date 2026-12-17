import type { CompareFinding, CompareFindingKey, CompareHost, CompareScan } from "@/features/compare/types/compare.types";

export const COMPARE_SCANS: CompareScan[] = [
  {
    id: "SC-001",
    host: "example.com",
    date: "2025-01-06T09:05:00Z",
    type: "Standard",
    risk: 6.8,
  },
  {
    id: "SC-002",
    host: "example.com",
    date: "2025-01-13T09:12:00Z",
    type: "Standard",
    risk: 9.3,
  },
  {
    id: "SC-012",
    host: "example.com",
    date: "2025-01-20T10:24:00Z",
    type: "Standard",
    risk: 8.9,
  },
  {
    id: "SC-013",
    host: "demo-app.com",
    date: "2025-01-21T10:00:00Z",
    type: "Standard",
    risk: 5.4,
  },
  {
    id: "SC-014",
    host: "shop-demo.com",
    date: "2025-01-22T11:30:00Z",
    type: "Standard",
    risk: 7.1,
  },
  {
    id: "SC-015",
    host: "staging.site",
    date: "2025-01-23T12:15:00Z",
    type: "Standard",
    risk: 4.2,
  },
];

export const COMPARE_HOSTS: CompareHost[] = [
  {
    host: "example.com",
    completedScans: 3,
  },
  {
    host: "demo-app.com",
    completedScans: 1,
  },
  {
    host: "shop-demo.com",
    completedScans: 1,
  },
  {
    host: "staging.site",
    completedScans: 1,
  },
];

const f = (severity: CompareFinding["severity"], key: CompareFindingKey, where: string, presence: string, host = "example.com"): CompareFinding => ({
  host,
  severity,
  key,
  where,

  // Keep one flag for every scan.
  presence: presence.padEnd(COMPARE_SCANS.length, "0"),
});

/**
 * Presence order:
 * SC-001, SC-002, SC-012, SC-013, SC-014, SC-015
 *
 * Existing findings belong to example.com.
 */
export const COMPARE_FINDINGS: CompareFinding[] = [
  f("Critical", "sqlInjection", "/api/products?id=1", "111"),
  f("Critical", "storedCrossSiteScripting", "/comments", "111"),
  f("Critical", "authenticationBypass", "/admin/login", "011"),
  f("Critical", "hardcodedCredentialsInJavascript", "/static/app.js", "111"),
  f("Critical", "osCommandInjection", "/api/ping", "001"),
  f("Critical", "unrestrictedFileUpload", "/upload", "110"),
  f("Critical", "serverSideRequestForgery", "/api/fetch?url=", "010"),
  f("Critical", "insecureDeserialization", "/api/session", "010"),

  f("High", "securityMisconfiguration", "/", "111"),
  f("High", "insecureCookieConfiguration", "/login", "111"),
  f("High", "missingCsrfProtection", "/account/update", "111"),
  f("High", "insecureDirectObjectReference", "/api/users/{id}", "011"),
  f("High", "weakJwtSigningSecret", "/api/token", "011"),
  f("High", "openRedirect", "/redirect?to=", "111"),
  f("High", "permissiveCorsPolicy", "/api/*", "011"),
  f("High", "outdatedJquery112", "/static/jquery.js", "111"),
  f("High", "verboseStackTraces", "/api/orders", "110"),

  f("Medium", "directoryListingEnabled", "/uploads/", "111"),
  f("Medium", "sensitiveFileExposure", "/backup.zip", "111"),
  f("Medium", "missingHstsHeader", "/", "111"),
  f("Medium", "clickjackingNoXFrameOptions", "/", "011"),
  f("Medium", "weakPasswordPolicy", "/register", "111"),
  f("Medium", "noRateLimitingOnLogin", "/login", "011"),
  f("Medium", "tls10Enabled", "tcp/443", "110"),
  f("Medium", "noRateLimitingOnApi", "/api/*", "001"),
  f("Medium", "mixedContent", "/shop", "010"),

  f("Low", "serverVersionDisclosure", "/", "111"),
  f("Low", "missingContentSecurityPolicy", "/", "111"),
  f("Low", "missingReferrerPolicy", "/", "011"),
  f("Low", "missingCacheControlOnAccountPages", "/account", "011"),
  f("Low", "passwordAutocompleteEnabled", "/login", "110"),
  f("Low", "missingPermissionsPolicy", "/", "001"),

  f("Informational", "robotsTxtRevealsPaths", "/robots.txt", "111"),
  f("Informational", "technologyFingerprinting", "/", "011"),
  f("Informational", "sitemapListsStagingUrl", "/sitemap.xml", "001"),
];
