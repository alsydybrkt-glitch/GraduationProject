import { SEVERITIES, type Severity } from "../types/scan.types";

const RATIOS = [0.18, 0.29, 0.25, 0.18, 0.1];

/** Splits a findings total across severities with the prototype's ratios (largest remainder keeps the sum exact). */
export function splitBySeverity(total: number): { severity: Severity; count: number }[] {
  const floors = RATIOS.map((r) => Math.floor(r * total));
  const left = total - floors.reduce((a, b) => a + b, 0);
  const order = RATIOS.map((r, i) => ({ rem: r * total - floors[i], i })).sort((a, b) => b.rem - a.rem);
  for (let k = 0; k < left; k++) floors[order[k].i]++;
  return SEVERITIES.map((severity, i) => ({ severity, count: floors[i] }));
}
