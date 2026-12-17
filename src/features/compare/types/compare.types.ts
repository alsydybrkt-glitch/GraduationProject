import type compare from "../../../messages/en/compare.json";
import type { Severity } from "@/features/scans/types/scan.types";

export type CompareFindingKey = keyof typeof compare.findings;

export interface CompareScan {
  id: string;
  host: string;
  date: string;
  type: string;
  risk: number;
}

export interface CompareFinding {
  host: string;
  severity: Severity;
  key: CompareFindingKey;
  where: string;

  /**
   * One flag per scan in COMPARE_SCANS order.
   * 1 = finding exists in the scan.
   * 0 = finding does not exist in the scan.
   */
  presence: string;
}

export interface CompareHost {
  host: string;
  completedScans: number;
}

export type SeverityTotals = Record<Severity, number>;

export interface Comparison {
  from: CompareScan;
  to: CompareScan;

  before: SeverityTotals;
  after: SeverityTotals;

  totalBefore: number;
  totalAfter: number;

  added: CompareFinding[];
  resolved: CompareFinding[];
  unchanged: CompareFinding[];

  reversed: boolean;
}
