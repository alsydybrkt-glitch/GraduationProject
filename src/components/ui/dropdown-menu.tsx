"use client";

import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

// Root
export function DropdownMenu({ modal = false, ...props }: ComponentProps<typeof DropdownPrimitive.Root>) {
  return <DropdownPrimitive.Root modal={modal} {...props} />;
}

// Trigger
export const DropdownMenuTrigger = DropdownPrimitive.Trigger;

// Group
export const DropdownMenuGroup = DropdownPrimitive.Group;

// Label
export const DropdownMenuLabel = DropdownPrimitive.Label;

// Separator
export const DropdownMenuSeparator = DropdownPrimitive.Separator;

// Content
export function DropdownMenuContent({ className, sideOffset = 8, align = "end", collisionPadding = 12, ...props }: ComponentProps<typeof DropdownPrimitive.Content>) {
  return (
    <DropdownPrimitive.Portal>
      <DropdownPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          [
            "pop",
            "z-[var(--z-popover)]",
            "w-72",
            "rounded-card",
            "border-border-strong border",
            "bg-surface-raised",
            "p-2",
            "shadow-lg",
            "[&_hr]:my-1.5",
            "[&_hr]:border-0",
            "[&_hr]:border-t",
            "[&_hr]:border-border",
            "[&_small]:block",
            "[&_small]:text-muted-foreground",
          ].join(" "),
          className,
        )}
        {...props}
      />
    </DropdownPrimitive.Portal>
  );
}

// Item
export function DropdownMenuItem({ className, ...props }: ComponentProps<typeof DropdownPrimitive.Item>) {
  return (
    <DropdownPrimitive.Item
      className={cn(
        [
          "flex w-full items-start gap-2.5",
          "rounded-md",
          "border-0 bg-transparent",
          "p-2.5",
          "text-start",
          "outline-none",
          "transition-colors duration-150",
          "hover:bg-[rgb(var(--overlay-rgb)/0.05)]",
          "data-[highlighted]:bg-[rgb(var(--overlay-rgb)/0.06)]",
          "data-[disabled]:pointer-events-none",
          "data-[disabled]:opacity-50",
        ].join(" "),
        className,
      )}
      {...props}
    />
  );
}

// Checkbox Item
export const DropdownMenuCheckboxItem = DropdownPrimitive.CheckboxItem;

// Radio Group
export const DropdownMenuRadioGroup = DropdownPrimitive.RadioGroup;

// Radio Item
export const DropdownMenuRadioItem = DropdownPrimitive.RadioItem;

// Item Indicator
export const DropdownMenuItemIndicator = DropdownPrimitive.ItemIndicator;
