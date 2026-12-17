"use client";

import { Toaster as SonnerToaster } from "sonner";

import { useTheme } from "@/providers/theme-provider";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  return (
    <SonnerToaster
      position="bottom-center"
      theme={resolvedTheme}
      toastOptions={{
        classNames: { toast: "!rounded-xl !border !border-border-strong !bg-popover !text-popover-foreground" },
      }}
    />
  );
}
