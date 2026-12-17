import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** Utilities for the toggle track + knob. Exported so raw `<input type="checkbox">` bound to react-hook-form can reuse it. */
export const switchClass = [
  "relative m-0 h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-pill bg-control-off transition-all duration-200 [direction:ltr]",
  "checked:bg-primary",
  "after:absolute after:start-0.75 after:top-0.75 after:size-4.5 after:rounded-full after:bg-primary-foreground after:transition-all after:duration-200 after:content-['']",
  "checked:after:start-[23px]",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

/** Native checkbox with role="switch". Keeps native keyboard and form behavior. */
export const Switch = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role">>(function Switch({ className, ...props }, ref) {
  return <input ref={ref} type="checkbox" role="switch" className={cn(switchClass, className)} {...props} />;
});
