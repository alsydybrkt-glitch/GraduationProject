"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import { alertVariants } from "@/components/ui/alert";
import { cardHeaderVariants, cardVariants } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { pageButtonVariants, paginationClass } from "@/components/ui/pagination";
import { responsiveTableClass } from "@/components/ui/table";
import { tagClass } from "@/components/ui/badge";

import { FindingDetail } from "@/features/vulnerabilities/components/finding-detail";
import { FindingRow } from "@/features/vulnerabilities/components/finding-row";
import { useFixedVulnerabilities } from "@/features/vulnerabilities/hooks/use-fixed-vulnerabilities";
import { useVulnerabilityText } from "@/features/vulnerabilities/hooks/use-vulnerability-text";
import type { Vulnerability } from "@/features/vulnerabilities/types/vulnerability.types";

import type { Severity } from "@/features/scans/types/scan.types";

import { cn } from "@/lib/utils/cn";

const PAGES = [1, 2, 3, 4, 5] as const;

const ENDPOINTS: Endpoint[] = [
  { method: "GET", path: "/api/products?id=1", findings: 2, severity: "Critical" },
  { method: "POST", path: "/api/comments", findings: 1, severity: "Critical" },
  { method: "GET", path: "/server-status", findings: 1, severity: "High" },
  { method: "GET", path: "/login", findings: 2, severity: "High" },
  { method: "GET", path: "/uploads/", findings: 1, severity: "Medium" },
  { method: "GET", path: "/.env.bak", findings: 1, severity: "Medium" },
  { method: "GET", path: "/admin", findings: 1, severity: "Low" },
  { method: "GET", path: "/api/users", findings: 1, severity: "Low" },
];

const SURFACE = [
  { icon: "layers", value: 12, key: "endpoints" },
  { icon: "file", value: 4, key: "forms" },
  { icon: "code", value: 19, key: "parameters" },
  { icon: "cookie", value: 3, key: "cookies" },
] as const;

const TECH = ["Apache 2.4.29", "PHP 7.2", "MySQL", "jQuery 3.3.1", "Ubuntu"];

interface FindingsTabProps {
  findings: Vulnerability[];
}

interface Endpoint {
  method: string;
  path: string;
  findings: number;
  severity: Severity;
}

export function FindingsTab({ findings }: FindingsTabProps) {
  const t = useTranslations("scans.results.findings");
  const tHistory = useTranslations("scans.history");

  const textFor = useVulnerabilityText();
  const { isFixed } = useFixedVulnerabilities();

  const [selectedId, setSelectedId] = useState<string | undefined>(findings[0]?.id);
  const [query, setQuery] = useState("");

  const visibleFindings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return findings;

    return findings.filter((finding) => {
      const text = textFor(finding.type);

      return text.name.toLowerCase().includes(normalizedQuery) || text.summary.toLowerCase().includes(normalizedQuery);
    });
  }, [findings, query, textFor]);

  const selectedFinding = visibleFindings.find((finding) => finding.id === selectedId) ?? visibleFindings[0];

  const handleSearch = (value: string) => {
    setQuery(value);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  const handlePagination = (page: number) => {
    if (page !== 1) {
      toast(tHistory("onlyFirstPage"));
    }
  };

  return (
    <div className={cn("grid gap-3.5 max-sm:gap-2.5", "grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]", "max-wide:grid-cols-[minmax(0,1fr)]")}>
      <div className={cardVariants()}>
        <FindingsHeader count={findings.length} />

        <div className="mb-2.5 flex flex-wrap gap-2.5">
          <Input
            wrapperClassName="min-w-[160px] flex-1"
            leading={<Icon name="search" />}
            placeholder={t("search")}
            aria-label={t("searchLabel")}
            value={query}
            onChange={(event) => handleSearch(event.target.value)}
          />

          <Button className="h-10.5 flex-none" size="sm" onClick={() => toast(t("severityToast"))}>
            <Icon name="layers" />
            {t("allSeverities")}
            <Icon name="chevD" />
          </Button>
        </div>

        <div>
          {visibleFindings.map((finding) => (
            <FindingRow
              key={finding.id}
              vulnerability={finding}
              selected={finding.id === selectedFinding?.id}
              fixed={isFixed(finding.id)}
              onSelect={() => handleSelect(finding.id)}
            />
          ))}

          {visibleFindings.length === 0 && <p className="text-muted-foreground py-4 text-center">{t("noMatch")}</p>}
        </div>

        <FindingsFooter shown={visibleFindings.length} total={findings.length} onPageChange={handlePagination} />
      </div>

      <div className={cardVariants()}>{selectedFinding ? <FindingDetail vulnerability={selectedFinding} /> : null}</div>
    </div>
  );
}

function FindingsHeader({ count }: { count: number }) {
  const t = useTranslations("scans.results.findings");
  const format = useFormatter();

  return (
    <div className={cardHeaderVariants()}>
      <h3>
        <Icon name="file" />
        {t("title", {
          count: format.number(count, "integer"),
        })}
      </h3>
    </div>
  );
}

interface FindingsFooterProps {
  shown: number;
  total: number;
  onPageChange: (page: number) => void;
}

function FindingsFooter({ shown, total, onPageChange }: FindingsFooterProps) {
  const t = useTranslations("scans.results.findings");
  const tc = useTranslations("common");
  const format = useFormatter();

  return (
    <div className="foot2 text-muted-foreground mt-3.5 flex flex-wrap items-center justify-between gap-3 text-sm max-sm:mt-2.5">
      <span>
        {t("showing", {
          shown: format.number(shown, "integer"),
          total: format.number(total, "integer"),
        })}
      </span>

      <nav aria-label={tc("pagination.label")} className={paginationClass}>
        {PAGES.map((page) => (
          <button key={page} type="button" className={pageButtonVariants({ active: page === 1 })} aria-current={page === 1 ? "page" : undefined} onClick={() => onPageChange(page)}>
            {page}
          </button>
        ))}
      </nav>
    </div>
  );
}

export function EndpointsTab() {
  const t = useTranslations("scans.results.endpoints");
  const format = useFormatter();

  return (
    <div className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="layers" />
          {t("title", { count: 12 })}
        </h3>
      </div>

      <div className="tw -mx-1 overflow-x-auto px-1">
        <table className={responsiveTableClass}>
          <thead>
            <tr>
              <th>{t("method")}</th>
              <th>{t("endpoint")}</th>
              <th>{t("findings")}</th>
              <th>{t("highest")}</th>
            </tr>
          </thead>

          <tbody>
            {ENDPOINTS.map((endpoint) => (
              <EndpointRow
                key={`${endpoint.method}-${endpoint.path}`}
                endpoint={endpoint}
                labels={{
                  method: t("method"),
                  path: t("endpoint"),
                  findings: t("findings"),
                  severity: t("severity"),
                }}
                formatNumber={(value) => format.number(value, "integer")}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface EndpointRowProps {
  endpoint: Endpoint;
  labels: {
    method: string;
    path: string;
    findings: string;
    severity: string;
  };
  formatNumber: (value: number) => string;
}

function EndpointRow({ endpoint, labels, formatNumber }: EndpointRowProps) {
  return (
    <tr>
      <td data-label={labels.method}>
        <span className={cn(tagClass, "mono")}>{endpoint.method}</span>
      </td>

      <td className="mono" data-label={labels.path}>
        {endpoint.path}
      </td>

      <td className="tabular-nums" data-label={labels.findings}>
        {formatNumber(endpoint.findings)}
      </td>

      <td data-label={labels.severity}>
        <SeverityBadge severity={endpoint.severity} />
      </td>
    </tr>
  );
}

export function AttackSurfaceTab() {
  const t = useTranslations("scans.results.surface");

  return (
    <>
      <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }}>
        {SURFACE.map((item) => (
          <div className={cn(cardVariants(), "stat")} key={item.key}>
            <div className="ib">
              <Icon name={item.icon} />
            </div>

            <div>
              <div className="v">{item.value}</div>
              <div className="l">{t(item.key)}</div>
            </div>
          </div>
        ))}
      </ResponsiveGrid>

      <TechnologiesCard />
    </>
  );
}

function TechnologiesCard() {
  const t = useTranslations("scans.results.surface");

  return (
    <div className={cn(cardVariants(), "mt-3.5")}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="sitemap" />
          {t("technologies")}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {TECH.map((technology) => (
          <span className={tagClass} key={technology}>
            {technology}
          </span>
        ))}
      </div>

      <p className="text-muted-foreground mt-3">{t("note")}</p>
    </div>
  );
}

export function AiAnalysisTab() {
  const t = useTranslations("scans.results.ai");

  return (
    <div className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="sparkle" />
          {t("title")}
        </h3>

        <span className={tagClass}>{t("generated")}</span>
      </div>

      <p className="max-w-[75ch] text-[15.5px]">
        {t.rich("text", {
          path: (chunks) => <span className="mono">{chunks}</span>,
        })}
      </p>

      <div className={cn(alertVariants(), "mt-4")}>
        <Icon name="info" />
        <span>{t("disclaimer")}</span>
      </div>
    </div>
  );
}

export function RecommendationsTab() {
  const t = useTranslations("scans.results.recommendations");

  const items = t.raw("items") as string[];

  return (
    <div className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="bulb" />
          {t("title")}
        </h3>
      </div>

      <ol
        className={cn(
          "steps-n m-0 flex list-none flex-col gap-3 p-0",
          "max-sm:gap-2.5",
          "[counter-reset:s]",
          "[&_li]:flex [&_li]:items-start [&_li]:gap-3",
          "[&_li]:[counter-increment:s]",
          "[&_li]:before:mt-px",
          "[&_li]:before:grid [&_li]:before:size-[22px]",
          "[&_li]:before:flex-none [&_li]:before:place-items-center",
          "[&_li]:before:rounded-full",
          "[&_li]:before:bg-primary",
          "[&_li]:before:text-xs [&_li]:before:font-bold",
          "[&_li]:before:text-primary-foreground",
          "[&_li]:before:content-[counter(s)]",
        )}
      >
        {items.map((item, index) => (
          <li key={`${index}-${item}`}>{item}</li>
        ))}
      </ol>
    </div>
  );
}
