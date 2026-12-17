"use client";

import * as RadioPrimitive from "@radix-ui/react-radio-group";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

export function RadioGroup({ className, ...props }: ComponentProps<typeof RadioPrimitive.Root>) {
  return <RadioPrimitive.Root className={cn("flex flex-col gap-2", className)} {...props} />;
}

export function RadioGroupItem({ className, ...props }: ComponentProps<typeof RadioPrimitive.Item>) {
  return <RadioPrimitive.Item className={cn("size-4.5 rounded-full border-2 border-border bg-transparent data-[state=checked]:border-primary data-[state=checked]:bg-[radial-gradient(circle,var(--primary)_45%,transparent_50%)]", className)} {...props} />;
}
