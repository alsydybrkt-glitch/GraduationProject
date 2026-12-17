"use client";

import { useId, useState } from "react";

import { useFormatter, useTranslations } from "next-intl";
import { toast } from "sonner";

import { SEVERITY_COLORS, SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";

import { Button } from "@/components/ui/button";

import { cardVariants, cardHeaderVariants } from "@/components/ui/card";

import { Icon, type IconName } from "@/components/ui/icon";

import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";

import { selectClass } from "@/components/ui/select";

import { SEVERITIES } from "@/features/scans/types/scan.types";

import { cn } from "@/lib/utils/cn";

import { useCompareOptions, useComparison } from "../hooks/use-compare";

import type { CompareFinding, CompareScan, Comparison } from "../types/compare.types";

import { DeltaChip } from "./delta-chip";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type FindingsTab = "new" | "resolved" | "unchanged";

type VerdictTone = "good" | "bad" | "flat";

type FindingsTabConfig = {
  key: FindingsTab;
  label: string;
  findings: CompareFinding[];
};

type StatTileProps = {
  icon: IconName;
  value: string | number;
  label: string;
  delta?: number;
  positive?: boolean;
};

type ComparisonResultProps = {
  data: Comparison;
  host: string;
  tab: FindingsTab;
  onTabChange: (tab: FindingsTab) => void;
};

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const INITIAL_HOST = "example.com";

const INITIAL_FROM = "SC-002";
const INITIAL_TO = "SC-012";

const VERDICT_STYLES = {
  good: {
    container: "border-success/45 bg-success/8",
    icon: "bg-success/18 text-success-text",
    iconName: "check",
  },

  bad: {
    container: "border-border-danger bg-primary/8",
    icon: "bg-primary/18 text-primary-bright",
    iconName: "alert",
  },

  flat: {
    container: "border-border bg-surface",
    icon: "bg-[rgb(var(--overlay-rgb)/0.08)] text-muted-foreground",
    iconName: "info",
  },
} as const satisfies Record<
  VerdictTone,
  {
    container: string;
    icon: string;
    iconName: IconName;
  }
>;

const FINDINGS_EMPTY_ICONS: Record<FindingsTab, IconName> = {
  new: "check",
  resolved: "info",
  unchanged: "check",
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function getVerdictTone(delta: number): VerdictTone {
  if (delta < 0) return "good";
  if (delta > 0) return "bad";

  return "flat";
}

function getRiskDelta(from: number, to: number) {
  return Math.round((to - from) * 10) / 10;
}

function getSeverityMaximum(data: Comparison) {
  return Math.max(1, ...SEVERITIES.map((severity) => Math.max(data.before[severity], data.after[severity])));
}

function escapeCsvValue(value: string | number) {
  const text = String(value);

  return `"${text.replace(/"/g, '""')}"`;
}

function downloadFindingsCsv(findings: CompareFinding[], host: string, fromId: string, toId: string) {
  const headers = ["Host", "From Scan", "To Scan", "Severity", "Finding", "Location"];

  const rows = findings.map((finding) => [host, fromId, toId, finding.severity, finding.key, finding.where]);

  const csv = [headers, ...rows].map((row) => row.map(escapeCsvValue).join(",")).join("\r\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `comparison-${host}-${fromId}-${toId}.csv`;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

/* -------------------------------------------------------------------------- */
/* Main View                                                                  */
/* -------------------------------------------------------------------------- */

export function CompareView() {
  const t = useTranslations("compare");
  const tc = useTranslations("common");
  const format = useFormatter();

  const [host, setHost] = useState(INITIAL_HOST);
  const [from, setFrom] = useState(INITIAL_FROM);
  const [to, setTo] = useState(INITIAL_TO);
  const [tab, setTab] = useState<FindingsTab>("new");

  const options = useCompareOptions();

  const hosts = options.data?.hosts ?? [];
  const scans = options.data?.scans ?? [];

  const selectedHost = hosts.some((item) => item.host === host) ? host : (hosts.find((item) => item.completedScans >= 2)?.host ?? hosts[0]?.host ?? "");

  const hostScans = scans.filter((scan) => scan.host === selectedHost);

  const selectedFrom = hostScans.some((scan) => scan.id === from) ? from : (hostScans[0]?.id ?? "");
  const selectedTo = hostScans.some((scan) => scan.id === to) ? to : (hostScans[1]?.id ?? hostScans[0]?.id ?? "");

  const comparison = useComparison(selectedFrom, selectedTo);

  if (options.isPending) {
    return <LoadingState variant="detail" />;
  }

  if (options.isError) {
    return (
      <ErrorState title={t("loadError.title")} description={t("loadError.description")} action={<Button onClick={() => void options.refetch()}>{tc("actions.tryAgain")}</Button>} />
    );
  }

  const scanLabel = (scan: CompareScan) =>
    t("controls.scanLabel", {
      id: scan.id,
      date: format.dateTime(new Date(scan.date), "date"),
      risk: format.number(scan.risk, "score"),
    });

  const handleHostChange = (value: string) => {
    setHost(value);
    setTab("new");
  };

  const handleSwap = () => {
    setFrom(selectedTo);
    setTo(selectedFrom);
  };

  return (
    <div className="space-y-4">
      <ComparisonControls
        scans={hostScans}
        hosts={hosts}
        host={selectedHost}
        from={selectedFrom}
        to={selectedTo}
        onHostChange={handleHostChange}
        onFromChange={setFrom}
        onToChange={setTo}
        onSwap={handleSwap}
        getScanLabel={scanLabel}
      />

      {hostScans.length < 2 ? (
        <div className={cardVariants()}>
          <EmptyState icon="alert" title={t("samePick.title")} description={t("samePick.description")} />
        </div>
      ) : (
        <ComparisonContent from={selectedFrom} to={selectedTo} host={selectedHost} comparison={comparison} tab={tab} onTabChange={setTab} />
      )}
    </div>
  );
}

function ComparisonControls({
  scans,
  hosts,
  host,
  from,
  to,
  onHostChange,
  onFromChange,
  onToChange,
  onSwap,
  getScanLabel,
}: {
  scans: CompareScan[];
  hosts: {
    host: string;
    completedScans: number;
  }[];
  host: string;
  from: string;
  to: string;
  onHostChange: (value: string) => void;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onSwap: () => void;
  getScanLabel: (scan: CompareScan) => string;
}) {
  const t = useTranslations("compare");

  return (
    <section className={cardVariants()}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-semibold">{t("controls.target")}</h2>

          <p className="text-muted-foreground mt-1 text-sm">{t("controls.hint")}</p>
        </div>

        <span className="text-muted-foreground text-xs">{scans.length} scans</span>
      </div>

      <div className={cn("grid items-end gap-3", "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]", "max-md:grid-cols-1", "[&_select]:w-full")}>
        <div className="col-span-full">
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="compare-host">
            {t("controls.target")}
          </label>

          <select id="compare-host" className={selectClass} value={host} onChange={(event) => onHostChange(event.target.value)}>
            {hosts.map((item) => (
              <option key={item.host} value={item.host} disabled={item.completedScans < 2}>
                {item.completedScans < 2
                  ? t("controls.hostOnlyOne", {
                      host: item.host,
                    })
                  : t("controls.hostMany", {
                      host: item.host,
                      count: item.completedScans,
                    })}
              </option>
            ))}
          </select>
        </div>

        <ScanSelect id="compare-from" label={t("controls.from")} value={from} scans={scans} getScanLabel={getScanLabel} onChange={onFromChange} />

        <Button size="sm" className="h-11 max-md:w-full" aria-label={t("controls.swapAria")} disabled={!from || !to || from === to} onClick={onSwap}>
          <Icon name="swap" />
          <span>{t("controls.swap")}</span>
        </Button>

        <ScanSelect id="compare-to" label={t("controls.to")} value={to} scans={scans} getScanLabel={getScanLabel} onChange={onToChange} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Scan Select                                                                */
/* -------------------------------------------------------------------------- */

function ScanSelect({
  id,
  label,
  value,
  scans,
  getScanLabel,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  scans: CompareScan[];
  getScanLabel: (scan: CompareScan) => string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>

      <select id={id} className={selectClass} value={value} disabled={scans.length === 0} onChange={(event) => onChange(event.target.value)}>
        {scans.map((scan) => (
          <option key={scan.id} value={scan.id}>
            {getScanLabel(scan)}
          </option>
        ))}
      </select>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Comparison Content                                                         */
/* -------------------------------------------------------------------------- */

function ComparisonContent({
  from,
  to,
  host,
  comparison,
  tab,
  onTabChange,
}: {
  from: string;
  to: string;
  host: string;
  comparison: ReturnType<typeof useComparison>;
  tab: FindingsTab;
  onTabChange: (tab: FindingsTab) => void;
}) {
  const t = useTranslations("compare");
  const tc = useTranslations("common");

  if (from === to) {
    return (
      <div className={cardVariants()}>
        <EmptyState icon="alert" title={t("samePick.title")} description={t("samePick.description")} />
      </div>
    );
  }

  if (comparison.isPending) {
    return <LoadingState variant="detail" />;
  }

  if (comparison.isError) {
    return (
      <ErrorState
        title={t("compareError.title")}
        description={t("compareError.description")}
        action={<Button onClick={() => void comparison.refetch()}>{tc("actions.tryAgain")}</Button>}
      />
    );
  }

  return <ComparisonResult data={comparison.data} host={host} tab={tab} onTabChange={onTabChange} />;
}

/* -------------------------------------------------------------------------- */
/* Comparison Result                                                          */
/* -------------------------------------------------------------------------- */

function ComparisonResult({ data, host, tab, onTabChange }: ComparisonResultProps & { host: string }) {
  const t = useTranslations("compare");
  const format = useFormatter();

  const riskDelta = getRiskDelta(data.from.risk, data.to.risk);

  const tone = getVerdictTone(riskDelta);

  const newCritical = data.added.filter((finding) => finding.severity === "Critical").length;

  const headline =
    riskDelta === 0
      ? t("headline.same")
      : t(riskDelta < 0 ? "headline.down" : "headline.up", {
          from: format.number(data.from.risk, "score"),
          to: format.number(data.to.risk, "score"),
        });

  const summary = [
    t("summary", {
      resolved: data.resolved.length,
      added: data.added.length,
      unchanged: data.unchanged.length,
    }),

    newCritical
      ? t("summaryCritical", {
          count: newCritical,
        })
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const tabs: FindingsTabConfig[] = [
    {
      key: "new",
      label: t("tabs.new"),
      findings: data.added,
    },
    {
      key: "resolved",
      label: t("tabs.resolved"),
      findings: data.resolved,
    },
    {
      key: "unchanged",
      label: t("tabs.unchanged"),
      findings: data.unchanged,
    },
  ];

  const currentTab = tabs.find((item) => item.key === tab) ?? tabs[0];

  return (
    <div className="space-y-4">
      {data.reversed && <ReversedNotice />}

      <VerdictBanner tone={tone} headline={headline} summary={summary} />

      <ComparisonStats data={data} />

      <div className={cn("grid grid-cols-2 gap-3.5", "max-wide:grid-cols-1", "max-sm:gap-2.5")}>
        <SeverityBreakdown data={data} />

        <FindingsPanel host={host} tabs={tabs} activeTab={currentTab.key} findings={currentTab.findings} fromId={data.from.id} toId={data.to.id} onTabChange={onTabChange} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Reversed Notice                                                            */
/* -------------------------------------------------------------------------- */

function ReversedNotice() {
  const t = useTranslations("compare");

  return (
    <div
      className={cn(
        "flex items-start gap-2.5",
        "rounded-field border-warning/40 border",
        "bg-warning/8 px-3.5 py-3",
        "text-sm",
        "[&_.ico]:mt-px",
        "[&_.ico]:flex-none",
        "[&_.ico]:text-warning",
      )}
      role="status"
    >
      <Icon name="info" />
      <span>{t("reversed")}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Verdict Banner                                                             */
/* -------------------------------------------------------------------------- */

function VerdictBanner({ tone, headline, summary }: { tone: VerdictTone; headline: string; summary: string }) {
  const styles = VERDICT_STYLES[tone];

  return (
    <div className={cn("flex items-center gap-3", "rounded-card border px-4 py-3.5", styles.container)} role="status">
      <span className={cn("grid size-10 flex-none place-items-center", "rounded-full", "[&_.ico]:size-5", styles.icon)}>
        <Icon name={styles.iconName} />
      </span>

      <div className="min-w-0">
        <h3 className="font-semibold">{headline}</h3>

        <p className="text-muted-foreground mt-0.5 text-sm">{summary}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Comparison Stats                                                           */
/* -------------------------------------------------------------------------- */

function ComparisonStats({ data }: { data: Comparison }) {
  const t = useTranslations("compare");
  const format = useFormatter();

  const riskDelta = getRiskDelta(data.from.risk, data.to.risk);

  return (
    <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }}>
      <StatTile icon="alert" value={format.number(data.to.risk, "score")} label={t("stats.risk")} delta={riskDelta} />

      <StatTile icon="bug" value={format.number(data.totalAfter, "integer")} label={t("stats.total")} delta={data.totalAfter - data.totalBefore} />

      <StatTile icon="alert" value={format.number(data.added.length, "integer")} label={t("stats.new")} />

      <StatTile icon="check" value={format.number(data.resolved.length, "integer")} label={t("stats.resolved")} positive />
    </ResponsiveGrid>
  );
}

/* -------------------------------------------------------------------------- */
/* Stat Tile                                                                  */
/* -------------------------------------------------------------------------- */

function StatTile({ icon, value, label, delta, positive = false }: StatTileProps) {
  return (
    <div className={cn(cardVariants(), "stat min-w-0")}>
      <div className={cn("ib", positive && "okc")}>
        <Icon name={icon} />
      </div>

      <div className="min-w-0">
        <div className="v tabular-nums">{value}</div>

        <div className="l">{label}</div>
      </div>

      {delta != null && (
        <span className="d">
          <DeltaChip delta={delta} />
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Severity Breakdown                                                         */
/* -------------------------------------------------------------------------- */

function SeverityBreakdown({ data }: { data: Comparison }) {
  const t = useTranslations("compare");
  const ts = useTranslations("common.severity");

  const max = getSeverityMaximum(data);

  return (
    <section className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="layers" />
          {t("breakdown")}
        </h3>
      </div>

      <div
        className={cn(
          "mb-1 flex flex-wrap gap-4",
          "text-muted-foreground text-xs",
          "[&_i]:block [&_i]:h-[7px] [&_i]:w-[18px]",
          "[&_i]:rounded-pill",
          "[&_i]:bg-primary-bright",
          "[&_i.a]:bg-[var(--control-edge)]",
          "[&_span]:flex [&_span]:items-center",
          "[&_span]:gap-1.5",
        )}
      >
        <span>
          <i className="a" />#{data.from.id}
        </span>

        <span>
          <i />#{data.to.id}
        </span>
      </div>

      {SEVERITIES.map((severity) => (
        <SeverityRow key={severity} severity={severity} label={ts(severity)} before={data.before[severity]} after={data.after[severity]} max={max} />
      ))}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Severity Row                                                               */
/* -------------------------------------------------------------------------- */

function SeverityRow({ severity, label, before, after, max }: { severity: (typeof SEVERITIES)[number]; label: string; before: number; after: number; max: number }) {
  const beforeWidth = (before / max) * 100;
  const afterWidth = (after / max) * 100;

  const severityColor = SEVERITY_COLORS[severity];

  return (
    <div
      className={cn(
        "grid items-center gap-3",
        "grid-cols-[minmax(100px,128px)_minmax(0,1fr)_74px_62px]",
        "border-border border-b py-3",
        "last:border-b-0",
        "max-sm:grid-cols-[minmax(0,1fr)_auto_auto]",
      )}
    >
      <span className="flex min-w-0 items-center gap-2 font-semibold">
        <span className="size-2.5 flex-none rounded-[3px]" style={{ background: severityColor }} />

        <span className="truncate">{label}</span>
      </span>

      <div className={cn("flex flex-col gap-1", "[direction:ltr]", "max-sm:order-5 max-sm:col-span-full", "[&_i]:block [&_i]:h-[7px]", "[&_i]:rounded-pill")} aria-hidden="true">
        <i className="bg-[var(--control-edge)]" style={{ width: `${beforeWidth}%` }} />

        <i
          style={{
            width: `${afterWidth}%`,
            background: severityColor,
          }}
        />
      </div>

      <span className="text-muted-foreground text-end whitespace-nowrap tabular-nums" aria-label={`${before} before, ${after} after`}>
        {before} → <b className="text-foreground">{after}</b>
      </span>

      <span className="text-end">
        <DeltaChip delta={after - before} />
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Findings Panel                                                             */
/* -------------------------------------------------------------------------- */

function FindingsPanel({
  host,
  tabs,
  activeTab,
  findings,
  fromId,
  toId,
  onTabChange,
}: {
  host: string;
  tabs: FindingsTabConfig[];
  activeTab: FindingsTab;
  findings: CompareFinding[];
  fromId: string;
  toId: string;
  onTabChange: (tab: FindingsTab) => void;
}) {
  const t = useTranslations("compare");
  const format = useFormatter();

  const id = useId();

  const panelId = `${id}-findings-panel`;

  const getTabId = (key: FindingsTab) => `${id}-findings-tab-${key}`;

  const handleExport = () => {
    try {
      downloadFindingsCsv(findings, host, fromId, toId);

      toast.success(t("exported"));
    } catch {
      toast.error(t("compareError.description"));
    }
  };

  return (
    <section className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="bug" />
          {t("findingsTitle")}
        </h3>

        <Button size="sm" disabled={findings.length === 0} onClick={handleExport}>
          <Icon name="download" />
          {t("export")}
        </Button>
      </div>

      <div className={cn(pillTabsClass, "mt-0 mb-1.5")} role="tablist" aria-label={t("findingsTitle")}>
        {tabs.map((item) => {
          const active = item.key === activeTab;

          return (
            <button
              key={item.key}
              id={getTabId(item.key)}
              type="button"
              role="tab"
              data-tab-key={item.key}
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              className={pillTabVariants({ active })}
              onClick={() => onTabChange(item.key)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
                  return;
                }

                event.preventDefault();

                const currentIndex = tabs.findIndex((item) => item.key === activeTab);

                const direction = event.key === "ArrowRight" ? 1 : -1;

                const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;

                const nextTab = tabs[nextIndex];

                onTabChange(nextTab.key);

                event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-tab-key="${nextTab.key}"]`)?.focus();
              }}
            >
              {item.label} ({format.number(item.findings.length, "integer")})
            </button>
          );
        })}
      </div>

      <FindingsList panelId={panelId} activeTabId={getTabId(activeTab)} findings={findings} activeTab={activeTab} fromId={fromId} toId={toId} />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Findings List                                                              */
/* -------------------------------------------------------------------------- */

function FindingsList({
  panelId,
  activeTabId,
  findings,
  activeTab,
  fromId,
  toId,
}: {
  panelId: string;
  activeTabId: string;
  findings: CompareFinding[];
  activeTab: FindingsTab;
  fromId: string;
  toId: string;
}) {
  const t = useTranslations("compare");
  const tf = useTranslations("compare.findings");

  return (
    <div id={panelId} role="tabpanel" aria-labelledby={activeTabId} tabIndex={0} className="min-w-0 outline-none">
      {!findings.length ? (
        <EmptyState
          icon={FINDINGS_EMPTY_ICONS[activeTab]}
          title={t(`empty.${activeTab}.title`)}
          description={t(`empty.${activeTab}.description`, {
            from: fromId,
            to: toId,
          })}
        />
      ) : (
        findings.map((finding, index) => <FindingRow key={`${finding.severity}-${finding.key}-${finding.where}-${index}`} finding={finding} label={tf(finding.key)} />)
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Finding Row                                                                */
/* -------------------------------------------------------------------------- */

function FindingRow({ finding, label }: { finding: CompareFinding; label: string }) {
  return (
    <div className={cn("flex min-w-0 items-start gap-3", "border-border border-b py-3", "last:border-b-0", "max-sm:flex-wrap", "max-sm:gap-x-2.5 max-sm:gap-y-1.5")}>
      <SeverityBadge severity={finding.severity} />

      <div className="min-w-0">
        <b className="text-sm">{label}</b>

        <code dir="ltr" className={cn("mt-1 block", "text-muted-foreground text-xs", "break-all")}>
          {finding.where}
        </code>
      </div>
    </div>
  );
}
