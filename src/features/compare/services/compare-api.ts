import { SEVERITIES, type Severity } from "@/features/scans/types/scan.types";

import { COMPARE_FINDINGS, COMPARE_HOSTS, COMPARE_SCANS } from "@/lib/mocks/compare";

import type { CompareScan, Comparison, SeverityTotals } from "../types/compare.types";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const emptyTotals = (): SeverityTotals => Object.fromEntries(SEVERITIES.map((severity) => [severity, 0])) as SeverityTotals;

const sum = (totals: SeverityTotals) => SEVERITIES.reduce((total, severity: Severity) => total + totals[severity], 0);

function getScanOrThrow(id: string): {
  scan: CompareScan;
  index: number;
} {
  const index = COMPARE_SCANS.findIndex((scan) => scan.id === id);

  if (index === -1) {
    throw new Error(`Scan not found: ${id}`);
  }

  return {
    scan: COMPARE_SCANS[index],
    index,
  };
}

export const compareApi = {
  scans: async () => {
    await wait(250);

    return {
      scans: COMPARE_SCANS,
      hosts: COMPARE_HOSTS,
    };
  },

  compare: async (fromId: string, toId: string): Promise<Comparison> => {
    await wait(200);

    if (!fromId || !toId) {
      throw new Error("Both scan IDs are required.");
    }

    if (fromId === toId) {
      throw new Error("Cannot compare a scan with itself.");
    }

    const fromResult = getScanOrThrow(fromId);
    const toResult = getScanOrThrow(toId);

    const from = fromResult.scan;
    const to = toResult.scan;

    if (from.host !== to.host) {
      throw new Error("Cannot compare scans from different hosts.");
    }

    const before = emptyTotals();
    const after = emptyTotals();

    const added: Comparison["added"] = [];
    const resolved: Comparison["resolved"] = [];
    const unchanged: Comparison["unchanged"] = [];

    const hostFindings = COMPARE_FINDINGS.filter((finding) => finding.host === from.host);

    for (const finding of hostFindings) {
      const existsBefore = finding.presence.charAt(fromResult.index) === "1";

      const existsAfter = finding.presence.charAt(toResult.index) === "1";

      if (existsBefore) {
        before[finding.severity]++;
      }

      if (existsAfter) {
        after[finding.severity]++;
      }

      if (existsBefore && existsAfter) {
        unchanged.push(finding);
      } else if (existsAfter) {
        added.push(finding);
      } else if (existsBefore) {
        resolved.push(finding);
      }
    }

    return {
      from,
      to,

      before,
      after,

      totalBefore: sum(before),
      totalAfter: sum(after),

      added,
      resolved,
      unchanged,

      reversed: fromResult.index > toResult.index,
    };
  },
};
