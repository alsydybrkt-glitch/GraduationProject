import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

/** Field shell (icon + input/select + trailing control). "field" is kept as a hook for contextual rules in the markup that owns the context. */
export const fieldVariants = cva(
  [
    "field flex h-12.5 items-center gap-3 rounded-field border bg-surface-inset px-3.5 text-muted-foreground",
    "focus-within:border-primary-bright focus-within:ring-2 focus-within:ring-ring/20",
    "[&_input]:h-full [&_input]:min-w-0 [&_input]:flex-1 [&_input]:border-0 [&_input]:bg-transparent [&_input]:text-foreground [&_input]:outline-none [&_input]:[font:inherit]",
    "[&_select]:h-full [&_select]:min-w-0 [&_select]:flex-1 [&_select]:border-0 [&_select]:bg-transparent [&_select]:text-foreground [&_select]:outline-none [&_select]:[font:inherit] [&_select_option]:bg-surface",
    "max-sm:h-11.5 max-sm:gap-2.5 max-sm:px-3",
  ],
  {
    variants: { invalid: { true: "border-primary-bright", false: "border-border" } },
    defaultVariants: { invalid: false },
  },
);

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof fieldVariants> {
  /** Leading icon rendered inside the field. */
  leading?: ReactNode;
  /** Trailing control, e.g. the show-password button. */
  trailing?: ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ leading, trailing, className, wrapperClassName, invalid, ...props }, ref) {
  return (
    <label className={cn(fieldVariants({ invalid }), wrapperClassName)}>
      {leading}
      <input ref={ref} className={className} {...props} />
      {trailing}
    </label>
  );
});
