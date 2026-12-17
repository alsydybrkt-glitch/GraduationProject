"use client";

import { useFormatter } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

const DELTA_BASE = "dl inline-flex items-center justify-center gap-[3px] whitespace-nowrap rounded-pill px-[9px] py-0.5 text-xs font-bold [&_.ico]:size-3";

interface DeltaChipProps {
  delta: number;
  text?: string;
}

export function DeltaChip({ delta, text }: DeltaChipProps) {
  const format = useFormatter();

  const label = text ?? format.number(Math.abs(delta), "integer");

  if (delta === 0) {
    return <span className={cn(DELTA_BASE, "bg-overlay/[0.07] text-muted-foreground")}>{text ?? "0"}</span>;
  }

  const isIncrease = delta > 0;

  return (
    <span className={cn(DELTA_BASE, isIncrease ? "bg-primary/14 text-primary-bright" : "bg-success/14 text-success-text")}>
      <Icon name={isIncrease ? "arrowUp" : "arrowDown"} size="sm" />
      {label}
    </span>
  );
}
