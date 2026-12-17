import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

export const checkboxClass = [
  "m-0 inline-grid size-4.5 shrink-0 cursor-pointer appearance-none place-items-center rounded-xs",
  "border border-border-strong bg-surface-inset",
  "checked:border-primary-bright checked:bg-primary",
  "checked:after:block checked:after:h-1.25 checked:after:w-2.25",
  "checked:after:-translate-y-px checked:after:translate-x-px checked:after:-rotate-45",
  "checked:after:border-b-2 checked:after:border-l-2 checked:after:border-primary-foreground checked:after:content-['']",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

export const Checkbox = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, "type">>(function Checkbox({ className, ...props }, ref) {
  return <input ref={ref} type="checkbox" className={cn(checkboxClass, className)} {...props} />;
});
