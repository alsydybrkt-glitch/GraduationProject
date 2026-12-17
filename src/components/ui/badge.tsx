import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** Status chips. Colour roles follow the design system: success=green, brand=crimson (in-progress/open), warning=amber, danger=red, neutral=gray. */
export const badgeVariants = cva(
  "pill inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border px-2.5 py-0.75 text-xs font-semibold",
  {
    variants: {
      variant: {
        default: "border-transparent",
        success: "border-success/35 bg-success/14 text-success-text",
        brand: "border-primary/40 bg-primary/14 text-primary-bright",
        warning: "border-warning/35 bg-warning/12 text-warning-text",
        danger: "border-primary/40 bg-primary/14 text-danger-text",
        neutral: "border-border bg-[rgb(var(--overlay-rgb)/0.06)] text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/** Neutral chip for technical values (HTTP method, tech name, role). Kept as a class string so it can be used on any element. */
export const tagClass =
  "tag inline-flex items-center gap-1.5 rounded-sm border border-border bg-[rgb(var(--overlay-rgb)/0.06)] px-2.5 py-1 text-label max-sm:max-w-full max-sm:[overflow-wrap:anywhere]";
