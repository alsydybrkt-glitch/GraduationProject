"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

/** Radix supplies focus trap, Escape and aria; this file supplies the look. "modal" stays as a hook for `.modal select.sel` in the context sheet. */
export function DialogContent({ className, children, ...props }: ComponentProps<typeof DialogPrimitive.Content> & { children: ReactNode }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-[rgb(var(--shadow-rgb)/0.62)] animate-[fade_var(--duration-fast)_ease]" />
      <DialogPrimitive.Content className={cn(
          "modal fixed left-1/2 top-1/2 z-[var(--z-modal)] flex max-h-[calc(100dvh-32px)] w-[min(460px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-auto rounded-dialog border border-border-danger bg-surface p-5 shadow-lg [&_h3]:text-lg [&_select]:w-full",
          className,
        )} {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogTitle(props: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-muted-foreground", className)} {...props} />;
}
