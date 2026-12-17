import type { IconName } from "@/components/ui/icon";

export const LANDING_SECTION_IDS = ["home", "features", "how", "use-cases", "pricing", "docs"] as const;

/** Labels live in `navigation.public.links.<id>`. */
export const PUBLIC_LINKS: readonly { id: (typeof LANDING_SECTION_IDS)[number]; href: string; icon: IconName }[] = [
  { id: "home", href: "/", icon: "home" },
  { id: "features", href: "/#features", icon: "bolt" },
  { id: "how", href: "/#how", icon: "play" },
  { id: "use-cases", href: "/#use-cases", icon: "shieldcheck" },
  { id: "pricing", href: "/#pricing", icon: "card" },
  { id: "docs", href: "/#docs", icon: "file" },
];

/** Copy lives in `common.landing.features.<key>`. */
export const FEATURES = [
  { key: "scanning", icon: "target" },
  { key: "ai", icon: "robot" },
  { key: "reports", icon: "file" },
  { key: "owasp", icon: "shieldcheck" },
] as const satisfies readonly { key: string; icon: IconName }[];

/** Copy lives in `common.landing.how.steps.<key>`. */
export const HOW_STEPS = [
  { key: "target", icon: "link" },
  { key: "scan", icon: "play" },
  { key: "results", icon: "chart" },
] as const satisfies readonly { key: string; icon: IconName }[];

/** Names live in `common.landing.supported.items.<key>`. */
export const SUPPORTED_VULNERABILITIES = ["sqli", "reflectedXss", "storedXss", "headers", "cookies", "files", "listing", "traversal", "auth"] as const;

export type FooterLinkKey =
  | "features"
  | "how"
  | "vulns"
  | "pricing"
  | "docs"
  | "owasp"
  | "cwe"
  | "api"
  | "about"
  | "contact"
  | "changelog"
  | "terms"
  | "privacy"
  | "aup";

/** Labels live in `navigation.public.footer.*`. `href: null` means the page is not part of the product yet; the link shows a notice. */
export const FOOTER_COLUMNS: readonly { key: "product" | "resources" | "company" | "legal"; links: readonly { key: FooterLinkKey; href: string | null }[] }[] = [
  {
    key: "product",
    links: [
      { key: "features", href: "/#features" },
      { key: "how", href: "/#how" },
      { key: "vulns", href: "/#use-cases" },
      { key: "pricing", href: "/#pricing" },
    ],
  },
  {
    key: "resources",
    links: [
      { key: "docs", href: null },
      { key: "owasp", href: "https://owasp.org/Top10/" },
      { key: "cwe", href: "https://cwe.mitre.org/" },
      { key: "api", href: null },
    ],
  },
  {
    key: "company",
    links: [
      { key: "about", href: null },
      { key: "contact", href: null },
      { key: "changelog", href: null },
    ],
  },
  {
    key: "legal",
    links: [
      { key: "terms", href: null },
      { key: "privacy", href: null },
      { key: "aup", href: null },
    ],
  },
];

export const SOCIAL_LINKS = [
  { icon: "github", key: "github" },
  { icon: "linkedin", key: "linkedin" },
  { icon: "xsoc", key: "x" },
  { icon: "mail", key: "email" },
] as const satisfies readonly { icon: IconName; key: string }[];
