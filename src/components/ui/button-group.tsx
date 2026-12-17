import { cva } from "class-variance-authority";
import type { ButtonHTMLAttributes, HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** Segmented control: a row of mutually exclusive toggle buttons. Pass aria-label on the group. */
export function ButtonGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" className={cn("seg inline-flex overflow-hidden rounded-md border border-border", className)} {...props} />;
}

const buttonGroupItemVariants = cva("flex items-center gap-2 border-0 px-4 py-2 max-sm:px-3 max-2xs:gap-1.25 max-2xs:px-2.25", {
  variants: {
    active: {
      true: "bg-linear-to-b from-primary-bright to-primary text-primary-foreground",
      false: "bg-transparent",
    },
  },
  defaultVariants: { active: false },
});

export interface ButtonGroupItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function ButtonGroupItem({ className, active, type = "button", ...props }: ButtonGroupItemProps) {
  return <button type={type} aria-pressed={active ?? false} className={cn(buttonGroupItemVariants({ active }), className)} {...props} />;
}
