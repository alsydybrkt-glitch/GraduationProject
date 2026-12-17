import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

export const textControlClass =
  "tf w-full rounded-md border border-border bg-surface-inset px-3 py-2.5 text-foreground [font:inherit] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring";

export const textareaClass = `${textControlClass} resize-y`;
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn(textareaClass, className)} {...props} />;
});
