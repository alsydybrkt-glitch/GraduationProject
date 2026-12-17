"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className={cn("tabs flex gap-2.5 overflow-x-auto pb-0.5", className)} {...props} />;
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return <TabsPrimitive.Trigger className={cn("tab flex items-center gap-2.25 whitespace-nowrap rounded-field border border-border bg-surface px-5 py-2.75 font-medium max-sm:min-h-11 max-sm:px-3.5 max-sm:py-2.25 data-[state=active]:border-primary-edge data-[state=active]:bg-linear-to-b data-[state=active]:from-primary-bright data-[state=active]:to-primary data-[state=active]:font-semibold data-[state=active]:text-primary-foreground data-[state=active]:shadow-brand", className)} {...props} />;
}

export const TabsContent = TabsPrimitive.Content;
