"use client";

import { useId, useMemo } from "react";
import { useFormatter, useTranslations } from "next-intl";

import type { ActivityPoint } from "../types/dashboard.types";

// --------------------------------------------------
// Chart Configuration
// --------------------------------------------------

const CHART = {
  width: 440,
  height: 198,

  padding: {
    left: 34,
    right: 16,
    top: 14,
    bottom: 30,
  },

  maxValue: 8,
  ticks: [0, 2, 4, 6, 8],
} as const;

// --------------------------------------------------
// Types
// --------------------------------------------------

interface ChartPoint extends ActivityPoint {
  x: number;
  y: number;
}

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getChartCoordinates(points: ActivityPoint[]): ChartPoint[] {
  const { width, padding, height, maxValue } = CHART;

  const chartWidth = width - padding.left - padding.right;

  const chartHeight = height - padding.top - padding.bottom;

  const lastIndex = points.length - 1;

  return points.map((point, index) => {
    const x = points.length === 1 ? padding.left + chartWidth / 2 : padding.left + (chartWidth * index) / lastIndex;

    const y = padding.top + chartHeight - (clamp(point.value, 0, maxValue) / maxValue) * chartHeight;

    return {
      ...point,
      x,
      y,
    };
  });
}

// --------------------------------------------------
// Empty State
// --------------------------------------------------

function ChartEmptyState() {
  const t = useTranslations("dashboard");

  return (
    <div className="border-border bg-surface-inset/50 flex min-h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center" role="status">
      <span className="bg-surface text-muted-foreground grid size-10 place-items-center rounded-full">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M3 3v18h18" />
          <path d="m7 14 4-4 3 3 6-7" />
        </svg>
      </span>

      <p className="text-muted-foreground text-sm">{t("activityEmpty")}</p>
    </div>
  );
}

// --------------------------------------------------
// Scan Activity Chart
// --------------------------------------------------

export function ScanActivityChart({ points }: { points: ActivityPoint[] }) {
  const t = useTranslations("dashboard");
  const format = useFormatter();
  const gradientId = useId();

  const chartPoints = useMemo(() => getChartCoordinates(points), [points]);

  const { line, area, peak, ticks } = useMemo(() => {
    const first = chartPoints[0];
    const last = chartPoints.at(-1);

    const line = chartPoints.map((point) => `${point.x},${point.y}`).join(" ");

    const area =
      first && last
        ? [`${first.x},${CHART.height - CHART.padding.bottom}`, ...chartPoints.map((point) => `${point.x},${point.y}`), `${last.x},${CHART.height - CHART.padding.bottom}`].join(
            " ",
          )
        : "";

    return {
      line,
      area,
      peak: last,
      ticks: CHART.ticks,
    };
  }, [chartPoints]);

  const label = (date: string) => {
    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
      return date;
    }

    return format.dateTime(parsed, "short");
  };

  if (chartPoints.length === 0) {
    return <ChartEmptyState />;
  }

  const ariaLabel = peak
    ? t("activityAria", {
        value: peak.value,
        date: label(peak.date),
      })
    : t("activityTitle");

  return (
    <div className="w-full min-w-0">
      <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} className="block h-auto w-full overflow-visible" role="img" aria-label={ariaLabel}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary-bright)" stopOpacity=".28" />

            <stop offset="100%" stopColor="var(--primary-bright)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid Lines */}

        {ticks.map((tick) => {
          const y = CHART.height - CHART.padding.bottom - (tick / CHART.maxValue) * (CHART.height - CHART.padding.top - CHART.padding.bottom);

          return (
            <g key={tick}>
              <line x1={CHART.padding.left} x2={CHART.width - CHART.padding.right} y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />

              <text x={CHART.padding.left - 9} y={y + 4} textAnchor="end" fill="var(--muted-foreground)" fontSize="11" className="select-none">
                {tick}
              </text>
            </g>
          );
        })}

        {/* Area */}

        <polygon points={area} fill={`url(#${gradientId})`} />

        {/* Activity Line */}

        {chartPoints.length > 1 && (
          <polyline points={line} fill="none" stroke="var(--primary-bright)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        )}

        {/* Data Points */}

        {chartPoints.map((point, index) => {
          const isLatest = index === chartPoints.length - 1;

          return (
            <g key={point.date}>
              {isLatest && <circle cx={point.x} cy={point.y} r="8" fill="var(--primary-bright)" opacity=".15" />}

              <circle cx={point.x} cy={point.y} r={isLatest ? 4.5 : 3} fill="var(--primary-bright)" stroke="var(--surface)" strokeWidth={isLatest ? 2 : 1} />
            </g>
          );
        })}

        {/* Date Labels */}

        {chartPoints.map((point) => (
          <text key={point.date} x={point.x} y={CHART.height - 7} textAnchor="middle" fill="var(--muted-foreground)" fontSize="11" className="select-none">
            {label(point.date)}
          </text>
        ))}
      </svg>
    </div>
  );
}
