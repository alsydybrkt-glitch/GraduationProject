import type { SeverityCounts } from "@/components/shared/data-display/severity-donut";
import type { IconName } from "@/components/ui/icon";
import type { Scan } from "@/features/scans/types/scan.types";
import type { VulnerabilityType } from "@/features/vulnerabilities/types/vulnerability.types";

/** The API returns codes, numbers and ISO dates only. Copy and number/date formatting happen in the UI. */
export type DashboardStatId = "total" | "vulns" | "completed" | "running";

export interface DashboardStat {
  id: DashboardStatId;
  icon: IconName;
  value: number;
  /** Change versus the previous period, in percent (20 means +20%). */
  deltaPercent?: number;
  tone?: "default" | "ok";
  deltaTone?: "default" | "red";
}

export interface ActivityPoint {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  value: number;
}

export type TimelineTone = "ok" | "run" | "fail";
export type ScanFailureReason = "TARGET_UNREACHABLE";

interface TimelineBase {
  id: string;
  tone: TimelineTone;
  icon: IconName;
  /** ISO timestamp. */
  at: string;
  scanId: string;
}

export type TimelineEvent =
  (TimelineBase & { kind: "scanCompleted"; count: number }) | (TimelineBase & { kind: "scanStarted" }) | (TimelineBase & { kind: "scanFailed"; reason: ScanFailureReason });

export interface TopVulnerability {
  type: VulnerabilityType;
  count: number;
}

export interface RiskSummary {
  /** 0-10. The label and guidance are derived from the score in the UI. */
  score: number;
}

export type SupportedVulnerability =
  "OWASP_TOP_10" | "SENSITIVE_DATA_EXPOSURE" | "SQL_INJECTION" | "DIRECTORY_LISTING" | "XSS" | "PATH_TRAVERSAL" | "SECURITY_MISCONFIGURATION" | "AUTH_ISSUES";

export interface DashboardData {
  stats: DashboardStat[];
  severity: SeverityCounts;
  activity: ActivityPoint[];
  recentScans: Scan[];
  timeline: TimelineEvent[];
  topVulnerabilities: TopVulnerability[];
  risk: RiskSummary;
  supported: SupportedVulnerability[];
}
