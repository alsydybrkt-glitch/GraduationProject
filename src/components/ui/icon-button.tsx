import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";


export const iconButtonVariants = cva(
  "icobtn relative grid size-10.5 place-items-center rounded-field border bg-surface hover:border-border-strong max-sm:size-10",
  {
    variants: { tone: { default: "border-border", danger: "border-border-danger text-primary-bright" } },
    defaultVariants: { tone: "default" },
  },
);

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof iconButtonVariants> {
  /** Required: icon-only controls need an accessible name. */
  "aria-label": string;
}

export function IconButton({ className, tone, type = "button", ...props }: IconButtonProps) {
  return <button type={type} className={cn(iconButtonVariants({ tone }), className)} {...props} />;
}
