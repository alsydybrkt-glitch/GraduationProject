export type RiskLevel = "hi" | "mid" | "lo";

export function riskLevel(score: number): RiskLevel {
  return score >= 8 ? "hi" : score >= 6 ? "mid" : "lo";
}
