import { useTranslations } from "next-intl";

import type { Severity } from "@/features/scans/types/scan.types";

import { SEVERITY_COLORS } from "./severity-badge";

export type SeverityCounts = Record<Severity, number>;

export const SAMPLE_SEVERITY_COUNTS: SeverityCounts = {
  Critical: 4,
  High: 8,
  Medium: 11,
  Low: 7,
  Informational: 3,
};

interface SeverityDonutProps {
  counts: SeverityCounts;
  size: number;
  label?: string;
}

export function SeverityDonut({ counts, size, label }: SeverityDonutProps) {
  const t = useTranslations("common");
  const text = label ?? t("findings");

  const entries = (Object.keys(counts) as Severity[]).map((key) => ({
    key,
    value: Math.max(0, counts[key]),
  }));

  const total = entries.reduce((sum, entry) => sum + entry.value, 0);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${total} ${text}`}>
      {total > 0 &&
        entries
          .filter(({ value }) => value > 0)
          .map(({ key, value }) => {
            const length = (value / total) * circumference;

            const circle = (
              <circle
                key={key}
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={SEVERITY_COLORS[key]}
                strokeWidth="16"
                strokeDasharray={`${Math.max(0, length - 1.5)} ${circumference}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 50 50)"
              />
            );

            offset += length;

            return circle;
          })}

      {total === 0 && <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--border)" strokeWidth="16" />}

      <text x="50" y="50" textAnchor="middle" fill="var(--foreground)" fontSize="17" fontWeight="700" fontFamily="Inter, sans-serif">
        {total}
      </text>

      <text x="50" y="63" textAnchor="middle" fill="var(--muted-foreground)" fontSize="8" fontFamily="Inter, sans-serif">
        {text}
      </text>
    </svg>
  );
}

export function SeverityLegend({ counts }: { counts: SeverityCounts }) {
  const t = useTranslations("common.severity");
  const keys = Object.keys(counts) as Severity[];

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2.25 max-sm:gap-1.75 max-sm:text-sm">
      {keys.map((key) => (
        <div key={key} className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2.5 flex-none rounded-[3px]"
            style={{ backgroundColor: SEVERITY_COLORS[key] }}
          />

          <span className="min-w-0 truncate text-foreground">{t(key)}</span>

          <b className="ms-auto flex-none tabular-nums text-foreground">{counts[key]}</b>
        </div>
      ))}
    </div>
  );
}
