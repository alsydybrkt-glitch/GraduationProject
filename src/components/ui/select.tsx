import { forwardRef, type SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** Standalone select. For a select inside a `field` shell, use a bare <select> (the shell styles it). */
export const selectClass = "sel h-11 rounded-field border border-border bg-surface px-3 text-foreground [font:inherit] max-sm:min-w-0 max-sm:flex-[1_1_calc(50%-5px)]";

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select({ className, ...props }, ref) {
  return <select ref={ref} className={cn(selectClass, className)} {...props} />;
});
