import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** Inline notice. "banner" stays as a hook for any remaining contextual rules. */
export const alertVariants = cva("banner flex gap-3 rounded-field border px-3.5 py-3 text-sm max-sm:p-2.5 [&_.ico]:mt-px", {
  variants: {
    variant: {
      warning: "border-warning/40 bg-warning/8 text-warning-text [&_.ico]:text-warning-text",
      danger: "border-border-danger bg-primary/8 text-danger-text [&_.ico]:text-danger-text",
      info: "border-info/40 bg-info/8 text-info-text [&_.ico]:text-info-text",
      success: "border-success/40 bg-success/8 text-success-text [&_.ico]:text-success-text",
    },
  },
  defaultVariants: { variant: "warning" },
});

export interface AlertProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div className={cn(alertVariants({ variant }), className)} {...props} />;
}
