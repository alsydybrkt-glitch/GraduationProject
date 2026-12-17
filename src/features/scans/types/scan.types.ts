export const SCAN_TYPES = ["Quick", "Standard", "Deep"] as const;
export type ScanType = (typeof SCAN_TYPES)[number];

export const SCAN_STATUSES = ["Completed", "Running", "Failed"] as const;
export type ScanStatus = (typeof SCAN_STATUSES)[number];

export const SEVERITIES = ["Critical", "High", "Medium", "Low", "Informational"] as const;
export type Severity = (typeof SEVERITIES)[number];

export interface Scan {
  id: string;
  target: string;
  type: ScanType;
  status: ScanStatus;
  /** null while running or failed */
  findings: number | null;
  /** 0-10, null while running or failed */
  riskScore: number | null;
  /** ISO timestamp. */
  startedAt: string;
  /** mm:ss, machine-readable. null while running or failed. */
  duration: string | null;
}

export type ScanTypeKey = "quick" | "standard" | "deep";

export type VerificationMethod = "dns" | "file" | "meta";
export type VerificationStatus = "unverified" | "pending" | "failed" | "verified";

export interface ScanOptions {
  owasp: boolean;
  sub: boolean;
  ai: boolean;
  auth: boolean;
}

export interface CreateScanInput {
  url: string;
  type: ScanTypeKey;
  options: ScanOptions;
  rate: string;
  depth: string;
}

export interface CreatedScan {
  id: string;
}
