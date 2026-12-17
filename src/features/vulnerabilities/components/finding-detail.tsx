"use client";

import { useTranslations } from "next-intl";

import { SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { useCopy } from "../hooks/use-copy";
import { useFixedVulnerabilities } from "../hooks/use-fixed-vulnerabilities";
import { useVulnerabilityText } from "../hooks/use-vulnerability-text";
import type { Vulnerability } from "../types/vulnerability.types";

import { EndpointChip } from "./endpoint-chip";
import { RequestCode } from "./request-code";
import { VulnerabilityMetrics } from "./vulnerability-metrics";

interface FindingDetailProps {
  vulnerability: Vulnerability;
}

const DETAIL_CARD_CLASS = "box min-w-0 rounded-field border border-border bg-surface-inset p-3.5 max-sm:p-2.5 max-2xs:px-2";

const DETAIL_CARD_TITLE_CLASS = "mb-2.5 flex items-center justify-between gap-2 text-[14.5px] font-semibold max-sm:mb-2";

const COPY_BUTTON_CLASS =
  "act inline-grid size-7 shrink-0 place-items-center rounded-[8px] border border-primary/35 bg-primary/10 text-primary-bright transition-colors hover:bg-primary/22 [&_.ico]:size-4";

export function FindingDetail({ vulnerability: v }: FindingDetailProps) {
  const t = useTranslations("vulnerabilities.finding");

  const copy = useCopy();
  const getVulnerabilityText = useVulnerabilityText();
  const { isFixed, toggle } = useFixedVulnerabilities();

  const text = getVulnerabilityText(v.type);
  const fixed = isFixed(v.id);

  const handleCopyEvidence = () => {
    void copy(v.injectedRequest);
  };

  return (
    <div className="min-w-0">
      {/* Finding Header */}
      <header className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="text-primary-bright flex shrink-0">
            <Icon name="shield" className="size-11" />
          </span>

          <div className="min-w-0">
            <h2 className="text-xl leading-snug font-semibold sm:text-2xl">{text.name}</h2>

            <p className="text-text-soft mt-1 text-sm leading-relaxed">{text.description}</p>
          </div>
        </div>

        <div className="shrink-0">
          <SeverityBadge severity={v.severity} />
        </div>
      </header>

      {/* Vulnerability Metrics */}
      <VulnerabilityMetrics v={v} />

      {/* Affected Endpoint */}
      <section className={cn(DETAIL_CARD_CLASS, "mb-3")}>
        <h3 className={DETAIL_CARD_TITLE_CLASS}>
          <span className="flex items-center gap-2">
            <Icon name="target" className="text-primary-bright" />
            {t("affectedEndpoint")}
          </span>
        </h3>

        <EndpointChip method={v.method} path={v.path} />
      </section>

      {/* Evidence & Remediation */}
      <div className="split-eq max-wide:grid-cols-1 grid grid-cols-2 gap-3.5 max-sm:gap-2.5">
        {/* Evidence */}
        <section className={DETAIL_CARD_CLASS}>
          <h3 className={DETAIL_CARD_TITLE_CLASS}>
            {t("evidence")}

            <button type="button" className={COPY_BUTTON_CLASS} onClick={handleCopyEvidence} aria-label={t("copyEvidence")}>
              <Icon name="copy" />
            </button>
          </h3>

          <pre
            className="code border-border bg-surface-inset text-text-soft focus-visible:ring-ring m-0 overflow-x-auto rounded-md border p-3 font-mono text-[12.5px] leading-[1.65] focus-visible:ring-2 focus-visible:outline-none max-sm:p-2.5 max-sm:text-xs"
            tabIndex={0}
            aria-label={t("requestLabel")}
          >
            <RequestCode request={v.injectedRequest} />
            {"\n"}
            <span className="text-success-text">{text.evidence}</span>
          </pre>
        </section>

        {/* Remediation */}
        <section className={DETAIL_CARD_CLASS}>
          <h3 className={DETAIL_CARD_TITLE_CLASS}>
            <span className="flex items-center gap-2">
              <Icon name="shieldcheck" className="text-success-text" />
              {t("fix")}
            </span>
          </h3>

          <ul className="m-0 flex list-none flex-col gap-2.75 p-0">
            {text.remediation.slice(0, 3).map((step, index) => (
              <li key={`${v.id}-remediation-${index}`} className="flex items-start gap-2.5">
                <span className="bg-primary text-primary-foreground mt-px flex size-5 shrink-0 items-center justify-center rounded-full">
                  <Icon name="check" className="size-3" />
                </span>

                <span className="text-text-soft text-sm leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Actions */}
      <div className="btnrow mt-3.5 flex flex-wrap gap-3 max-sm:mt-3 max-sm:gap-2">
        <Button variant="primary" onClick={() => toggle(v.id)} className="max-sm:flex-1">
          <Icon name="check" />
          {fixed ? t("markOpen") : t("markFixed")}
        </Button>

        <Link className={cn(buttonVariants(), "max-sm:flex-1")} href={`/vulnerabilities/${v.id}`}>
          <Icon name="file" />
          {t("viewDetails")}
        </Link>
      </div>
    </div>
  );
}
