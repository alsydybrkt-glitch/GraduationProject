"use client";

import { useTranslations } from "next-intl";

import { SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

import { useVulnerabilityText } from "../hooks/use-vulnerability-text";
import type { Vulnerability } from "../types/vulnerability.types";

interface FindingRowProps {
  vulnerability: Vulnerability;
  selected: boolean;
  fixed: boolean;
  onSelect: () => void;
}

const findingRowClass = cn(
  "frow flex w-full min-w-0 items-center gap-3 rounded-md border border-transparent",
  "bg-transparent px-3 py-2.5 text-start transition-colors",
  "hover:bg-overlay/[0.03]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "max-sm:gap-2.5 max-sm:px-1 max-sm:py-2",
);

export function FindingRow({ vulnerability, selected, fixed, onSelect }: FindingRowProps) {
  const t = useTranslations("vulnerabilities.status");
  const getVulnerabilityText = useVulnerabilityText();

  const text = getVulnerabilityText(vulnerability.type);

  return (
    <button
      type="button"
      className={cn(findingRowClass, selected && "on border-primary-bright bg-primary/10", fixed && "[&_strong]:line-through [&_strong]:opacity-60")}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <Icon name={vulnerability.icon} className="text-primary-bright size-6 shrink-0" />

      <span className="flex min-w-0 flex-1 flex-col">
        <strong className="block font-semibold">{text.name}</strong>

        <span className="text-muted-foreground block overflow-hidden text-sm text-ellipsis whitespace-nowrap">{text.summary}</span>
      </span>

      <span className="shrink-0">{fixed ? <Badge variant="success">{t("fixed")}</Badge> : <SeverityBadge severity={vulnerability.severity} />}</span>

      <Icon name="chevR" className="text-muted-foreground shrink-0" aria-hidden="true" />
    </button>
  );
}
