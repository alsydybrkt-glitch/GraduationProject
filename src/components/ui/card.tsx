import { cva } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** "card" / "card-head" stay as hooks for contextual rules in the markup that owns the context and the `.card h3` heading style. */
export const cardVariants = cva(
  [
    "card min-w-0 rounded-card border border-border bg-surface p-4.5",
    "bg-[linear-gradient(180deg,var(--card-tint),transparent_55%)]",
    "max-sm:rounded-card-compact max-sm:px-2.5 max-sm:py-3",
    "[&_h3]:flex [&_h3]:items-center [&_h3]:gap-2.5 [&_h3]:text-md [&_h3]:font-semibold [&_h3_.ico]:text-primary-bright max-sm:[&_h3]:gap-2",
  ],
);

export const cardHeaderVariants = cva("card-head mb-3.5 flex flex-wrap items-center justify-between gap-3 max-sm:mb-2.5 max-sm:gap-2 max-sm:[&_.btn.btn-sm]:px-2.5 max-sm:[&_.btn.btn-sm]:py-1.5");

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(cardVariants(), className)} {...props} />;
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(cardHeaderVariants(), className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={className} {...props} />;
}
