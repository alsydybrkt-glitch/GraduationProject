import type { CSSProperties } from "react";

import { cn } from "@/lib/utils/cn";

interface SkeletonProps {
  width?: string;
  height?: string;
  circle?: boolean;
  className?: string;
}

export function Skeleton({ width = "100%", height = "14px", circle, className }: SkeletonProps) {
  const style: CSSProperties = { width, height };
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block min-h-3 animate-[shim_1.5s_ease_infinite] bg-[length:400%_100%] bg-[linear-gradient(90deg,var(--surface-raised)_25%,var(--shimmer)_37%,var(--surface-raised)_63%)]",
        circle ? "rounded-full" : "rounded-sm",
        className,
      )}
      style={style}
    />
  );
}
