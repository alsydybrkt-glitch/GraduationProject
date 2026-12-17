"use client";

import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

import { useCopy } from "../hooks/use-copy";
import type { HttpMethod } from "../types/vulnerability.types";

export function EndpointChip({ method, path }: { method: HttpMethod; path: string }) {
  const t = useTranslations("vulnerabilities.finding");
  const copy = useCopy();
  return (
    <div className="ep flex min-w-0 items-center gap-2.5 rounded-md border border-border bg-surface-inset px-3 py-2">
      <span
        className={cn(
          "m flex-none rounded-sm px-2.25 py-0.75 font-mono text-xs font-semibold text-primary-foreground",
          method === "POST" ? "bg-[color-mix(in_srgb,var(--warning)_60%,var(--surface))]" : "bg-severity-critical",
        )}
      >
        {method}
      </span>
      <code className="min-w-0 flex-1 font-mono text-[13px] wrap:anywhere">{path}</code>
      <button type="button" className="border-0 bg-transparent p-0.5 text-muted-foreground" onClick={() => void copy(`${method} ${path}`)} aria-label={t("copyEndpoint")}>
        <Icon name="copy" />
      </button>
    </div>
  );
}
