import type { DashboardData } from "@/features/dashboard/types/dashboard.types";

import { MOCK_SCANS } from "./scans";

/** Demo data carried over from the prototype dashboard. Language-neutral: codes, numbers and ISO dates only. */
export const MOCK_DASHBOARD: DashboardData = {
  stats: [
    { id: "total", icon: "layers", value: 48, deltaPercent: 20 },
    { id: "vulns", icon: "shield", value: 127, deltaPercent: 27, deltaTone: "red" },
    { id: "completed", icon: "check", value: 38, deltaPercent: 12, tone: "ok" },
    { id: "running", icon: "pulse", value: 2 },
  ],
  severity: { Critical: 18, High: 32, Medium: 41, Low: 25, Informational: 11 },
  activity: [
    { date: "2025-01-14", value: 1 },
    { date: "2025-01-15", value: 3 },
    { date: "2025-01-16", value: 2 },
    { date: "2025-01-17", value: 5 },
    { date: "2025-01-18", value: 4 },
    { date: "2025-01-19", value: 5 },
    { date: "2025-01-20", value: 7 },
  ],
  recentScans: MOCK_SCANS.slice(0, 5),
  timeline: [
    { id: "t1", kind: "scanCompleted", tone: "ok", icon: "check", scanId: "SC-012", count: 28, at: "2025-01-20T10:24:00" },
    { id: "t2", kind: "scanStarted", tone: "run", icon: "pulse", scanId: "SC-011", at: "2025-01-20T09:47:00" },
    { id: "t3", kind: "scanCompleted", tone: "ok", icon: "check", scanId: "SC-010", count: 5, at: "2025-01-19T17:21:00" },
    { id: "t4", kind: "scanFailed", tone: "fail", icon: "x", scanId: "SC-009", reason: "TARGET_UNREACHABLE", at: "2025-01-19T14:10:00" },
  ],
  topVulnerabilities: [
    { type: "SQL_INJECTION", count: 24 },
    { type: "REFLECTED_XSS", count: 19 },
    { type: "SECURITY_HEADERS", count: 17 },
    { type: "SENSITIVE_FILE_EXPOSURE", count: 14 },
    { type: "AUTH_MISCONFIGURATION", count: 9 },
  ],
  risk: { score: 8.9 },
  supported: ["OWASP_TOP_10", "SENSITIVE_DATA_EXPOSURE", "SQL_INJECTION", "DIRECTORY_LISTING", "XSS", "PATH_TRAVERSAL", "SECURITY_MISCONFIGURATION", "AUTH_ISSUES"],
};
