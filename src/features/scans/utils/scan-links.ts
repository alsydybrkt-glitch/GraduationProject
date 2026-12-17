import type { Scan } from "../types/scan.types";

/** Where a scan row leads: live progress, results, or the history list when it failed. */
export function scanHref(scan: Pick<Scan, "id" | "status">): string {
  if (scan.status === "Running") return `/scans/${scan.id}/progress`;
  if (scan.status === "Completed") return `/scans/${scan.id}/results`;
  return "/scans/history";
}
