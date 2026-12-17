import type { CSSProperties } from "react";

import { cn } from "@/lib/utils/cn";

interface ProgressBarProps {
  /** 0-100 */
  value: number;
  label: string;
  className?: string;
  height?: number;
}

export function ProgressBar({ value, label, className, height }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const style = { "--p": `${clamped}%`, height } as CSSProperties;
  return (
    <div className={cn("bar h-3.5 overflow-hidden rounded-pill bg-surface-raised max-sm:h-3", className)} style={style} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(clamped)}>
      <i className="block h-full w-[var(--p,0%)] rounded-pill bg-linear-to-r from-primary to-primary-bright shadow-[0_0_14px_var(--glow)] transition-[width] duration-500 ease-linear" />
    </div>
  );
}
