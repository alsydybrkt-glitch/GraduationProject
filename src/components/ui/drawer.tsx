"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerClose = DialogPrimitive.Close;
export const DrawerTitle = DialogPrimitive.Title;
export const DrawerDescription = DialogPrimitive.Description;

const drawerVariants = cva(
  "fixed inset-y-0 z-[var(--z-modal)] flex w-[min(360px,calc(100%-2rem))] flex-col gap-3 overflow-y-auto border-border-strong bg-surface p-5 shadow-lg",
  {
    variants: {
      /** Logical sides, so the drawer mirrors in RTL. */
      side: { start: "start-0 border-e rounded-e-xl", end: "end-0 border-s rounded-s-xl" },
    },
    defaultVariants: { side: "end" },
  },
);

/** Side sheet built on Radix Dialog (focus trap, Escape, aria come from Radix). */
export function DrawerContent({ className, side, children, ...props }: ComponentProps<typeof DialogPrimitive.Content> & VariantProps<typeof drawerVariants> & { children: ReactNode }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-[rgb(var(--shadow-rgb)/0.62)] animate-[fade_var(--duration-fast)_ease]" />
      <DialogPrimitive.Content className={cn(drawerVariants({ side }), className)} {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
