"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { StatCard } from "@/components/shared/data-display/stat-card";
import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { cardHeaderVariants, cardVariants } from "@/components/ui/card";
import { pageButtonVariants, paginationClass } from "@/components/ui/pagination";

import { cn } from "@/lib/utils/cn";

import { useScans } from "../../hooks/use-scans";
import { SCAN_STATUSES, SCAN_TYPES, type Scan } from "../../types/scan.types";

import { ScanCard } from "../scan-card";
import { ScansTable } from "../scans-table";
import { ScanOverview } from "./scan-overview";
import { PageSection } from "@/components/layouts/page-section";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

const ALL = "ALL";
const PAGE_SIZE = 5;
const DAYS_30 = 30 * 24 * 60 * 60 * 1000;

const EMPTY_SCANS: Scan[] = [];

const CSV_HEADERS = ["id", "target", "type", "status", "findings", "riskScore", "startedAt", "duration"];

type ScanStats = {
  total: number;
  completed: number;
  failed: number;
  running: number;
};

type ScanFilters = {
  query: string;
  status: string;
  type: string;
  last30Days: boolean;
  dateReference: number | null;
};

function getScanStats(scans: Scan[]): ScanStats {
  return scans.reduce<ScanStats>(
    (stats, scan) => {
      stats.total += 1;

      switch (scan.status) {
        case "Completed":
          stats.completed += 1;
          break;

        case "Failed":
          stats.failed += 1;
          break;

        case "Running":
          stats.running += 1;
          break;
      }

      return stats;
    },
    {
      total: 0,
      completed: 0,
      failed: 0,
      running: 0,
    },
  );
}

function filterScans(scans: Scan[], filters: ScanFilters): Scan[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const cutoff = filters.last30Days && filters.dateReference !== null ? filters.dateReference - DAYS_30 : null;

  return scans.filter((scan) => {
    const matchesSearch = !normalizedQuery || scan.id.toLowerCase().includes(normalizedQuery) || scan.target.toLowerCase().includes(normalizedQuery);

    const matchesStatus = filters.status === ALL || scan.status === filters.status;

    const matchesType = filters.type === ALL || scan.type === filters.type;

    const startedAt = new Date(scan.startedAt).getTime();

    const matchesDate = cutoff === null || (Number.isFinite(startedAt) && filters.dateReference !== null && startedAt >= cutoff && startedAt <= filters.dateReference);

    return matchesSearch && matchesStatus && matchesType && matchesDate;
  });
}

function escapeCsvValue(value: string | number | null | undefined): string {
  const normalized = String(value ?? "");

  const safeValue = /^[\s]*[=+\-@]/.test(normalized) ? `'${normalized}` : normalized;

  return `"${safeValue.replaceAll('"', '""')}"`;
}

function downloadCsv(scans: Scan[]): void {
  const rows = [CSV_HEADERS, ...scans.map((scan) => [scan.id, scan.target, scan.type, scan.status, scan.findings, scan.riskScore, scan.startedAt, scan.duration])];

  const csv = rows.map((row) => row.map(escapeCsvValue).join(",")).join("\r\n");

  const blob = new Blob([`\uFEFF${csv}`], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "scan-history.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

export function HistoryView() {
  const t = useTranslations("scans.history");
  const ts = useTranslations("scans");
  const tc = useTranslations("common");

  const format = useFormatter();

  const { data, isPending, isError, refetch } = useScans();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(ALL);
  const [type, setType] = useState(ALL);

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [page, setPage] = useState(1);

  const [last30Days, setLast30Days] = useState(false);
  const [dateReference, setDateReference] = useState<number | null>(null);

  const scans = data ?? EMPTY_SCANS;

  // Statistics
  const stats = useMemo(() => getScanStats(scans), [scans]);

  // Filtering
  const rows = useMemo(
    () =>
      filterScans(scans, {
        query,
        status,
        type,
        last30Days,
        dateReference,
      }),
    [scans, query, status, type, last30Days, dateReference],
  );

  // Pagination
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

  const currentPage = Math.min(page, pageCount);

  const pageRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return rows.slice(start, start + PAGE_SIZE);
  }, [rows, currentPage]);

  const rangeStart = rows.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;

  const rangeEnd = Math.min(currentPage * PAGE_SIZE, rows.length);

  const range = `${rangeStart}–${rangeEnd}`;

  // Selected Scan
  const selected = useMemo(() => pageRows.find((scan) => scan.id === selectedId) ?? pageRows[0] ?? null, [pageRows, selectedId]);

  // Actions
  const resetPage = () => {
    setPage(1);
    setSelectedId(null);
  };

  const handleSearch = (value: string) => {
    setQuery(value);
    resetPage();
  };

  const handleStatusChange = (value: string) => {
    setStatus(value);
    resetPage();
  };

  const handleTypeChange = (value: string) => {
    setType(value);
    resetPage();
  };

  const handleDateFilter = () => {
    if (!last30Days) {
      setDateReference(Date.now());
    }

    setLast30Days((current) => !current);
    resetPage();
  };

  const handleExport = () => {
    if (!rows.length) return;

    downloadCsv(rows);
    toast.success(t("exported"));
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    setSelectedId(null);
  };

  const handlePreviousPage = () => {
    handlePageChange(Math.max(1, currentPage - 1));
  };

  const handleNextPage = () => {
    handlePageChange(Math.min(pageCount, currentPage + 1));
  };

  // API States
  if (isPending) {
    return <LoadingState variant="list" />;
  }

  if (isError) {
    return <ErrorState title={t("loadError.title")} description={t("loadError.description")} action={<Button onClick={() => void refetch()}>{tc("actions.tryAgain")}</Button>} />;
  }

  return (
    <>
      <StatisticsSection stats={stats} format={format} t={t} />

      <section className="grid min-w-0 grid-cols-1 items-start gap-5 max-sm:gap-3 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* History */}
        <div className={cn(cardVariants(), "flex min-w-0 flex-col gap-4 overflow-hidden")}>
          <HistoryHeader range={range} total={rows.length} hasRows={rows.length > 0} onExport={handleExport} t={t} />

          <HistoryFilters
            query={query}
            status={status}
            type={type}
            last30Days={last30Days}
            onSearch={handleSearch}
            onStatusChange={handleStatusChange}
            onTypeChange={handleTypeChange}
            onDateFilter={handleDateFilter}
            t={t}
            ts={ts}
            tc={tc}
          />

          <HistoryResults scans={scans} rows={pageRows} selectedId={selected?.id} onSelect={setSelectedId} t={t} />

          <HistoryPagination
            currentPage={currentPage}
            pageCount={pageCount}
            range={range}
            total={rows.length}
            format={format}
            onPrevious={handlePreviousPage}
            onNext={handleNextPage}
            onPageChange={handlePageChange}
            t={t}
          />
        </div>

        {/* Overview */}
        <aside className="min-w-0 xl:sticky xl:top-5">
          {selected ? (
            <ScanOverview scan={selected} />
          ) : (
            <div className={cardVariants()}>
              <EmptyState icon="file" title={t("overviewEmpty.title")} description={t("overviewEmpty.description")} />
            </div>
          )}
        </aside>
      </section>
    </>
  );
}

// Statistics

function StatisticsSection({ stats, format, t }: { stats: ScanStats; format: ReturnType<typeof useFormatter>; t: ReturnType<typeof useTranslations> }) {
  const percentage = (value: number) => `(${format.number(stats.total ? value / stats.total : 0, "percent")})`;

  return (
    <PageSection aria-label={t("title")}>
      <ResponsiveGrid columns={{ base: 2, wide: 4 }}>
        <StatCard icon="layers" value={stats.total} label={t("stats.total")} />

        <StatCard icon="check" value={stats.completed} label={t("stats.completed")} tone="ok" pct={percentage(stats.completed)} />

        <StatCard icon="pulse" value={stats.failed} label={t("stats.failed")} pct={percentage(stats.failed)} />

        <StatCard icon="hourglass" value={stats.running} label={t("stats.running")} pct={percentage(stats.running)} amber />
      </ResponsiveGrid>
    </PageSection>
  );
}

// Header

function HistoryHeader({ range, total, hasRows, onExport, t }: { range: string; total: number; hasRows: boolean; onExport: () => void; t: ReturnType<typeof useTranslations> }) {
  return (
    <div className={cn(cardHeaderVariants(), "flex flex-wrap items-center justify-between gap-3")}>
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="rounded-field bg-primary/10 text-primary-bright flex size-9 flex-none items-center justify-center">
          <Icon name="clock" />
        </span>

        <div className="min-w-0">
          <h3>{t("title")}</h3>

          <p className="text-muted-foreground mt-0.5 text-xs">{t("showing", { range, total })}</p>
        </div>
      </div>

      <Button size="sm" variant="outline" onClick={onExport} disabled={!hasRows}>
        <Icon name="download" />
        {t("export")}
      </Button>
    </div>
  );
}

// Filters

function HistoryFilters({
  query,
  status,
  type,
  last30Days,
  onSearch,
  onStatusChange,
  onTypeChange,
  onDateFilter,
  t,
  ts,
  tc,
}: {
  query: string;
  status: string;
  type: string;
  last30Days: boolean;
  onSearch: (value: string) => void;
  onStatusChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onDateFilter: () => void;
  t: ReturnType<typeof useTranslations>;
  ts: ReturnType<typeof useTranslations>;
  tc: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="rounded-field border-border bg-surface-inset border p-3.5 max-sm:p-3">
      <div className="max-wide:grid-cols-2 max-xs:grid-cols-1 grid grid-cols-[minmax(0,1fr)_repeat(2,minmax(130px,0.55fr))_auto] gap-2.5">
        <Input
          wrapperClassName="min-w-0"
          leading={<Icon name="search" />}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchLabel")}
          value={query}
          onChange={(event) => onSearch(event.target.value)}
        />

        <Select aria-label={t("statusLabel")} value={status} onChange={(event) => onStatusChange(event.target.value)}>
          <option value={ALL}>{t("allStatuses")}</option>

          {SCAN_STATUSES.map((scanStatus) => (
            <option key={scanStatus} value={scanStatus}>
              {tc(`status.${scanStatus}`)}
            </option>
          ))}
        </Select>

        <Select aria-label={t("typeLabel")} value={type} onChange={(event) => onTypeChange(event.target.value)}>
          <option value={ALL}>{t("allTypes")}</option>

          {SCAN_TYPES.map((scanType) => (
            <option key={scanType} value={scanType}>
              {ts(`types.${scanType}`)}
            </option>
          ))}
        </Select>

        <Button
          className="max-wide:col-span-2 max-xs:col-span-1 h-11 whitespace-nowrap"
          variant={last30Days ? "primary" : "outline"}
          aria-pressed={last30Days}
          onClick={onDateFilter}
        >
          <Icon name="calendar" />
          {last30Days ? t("allTime") : t("last30")}
        </Button>
      </div>
    </div>
  );
}

// Results

function HistoryResults({
  scans,
  rows,
  selectedId,
  onSelect,
  t,
}: {
  scans: Scan[];
  rows: Scan[];
  selectedId?: string;
  onSelect: (id: string) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  if (!rows.length) {
    const hasScans = scans.length > 0;

    return (
      <div className="rounded-card border-border bg-surface-inset flex min-h-64 items-center justify-center border border-dashed px-3">
        <EmptyState
          icon={hasScans ? "search" : "clock"}
          title={hasScans ? t("noResults.title") : t("empty.title")}
          description={hasScans ? t("noResults.description") : t("empty.description")}
        />
      </div>
    );
  }

  return (
    <>
      <div className="rounded-card border-border hidden min-w-0 overflow-hidden border md:block">
        <ScansTable scans={rows} showType selectedId={selectedId} onSelect={onSelect} />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 md:hidden">
        {rows.map((scan) => (
          <ScanCard key={scan.id} scan={scan} />
        ))}
      </div>
    </>
  );
}

// Pagination

function HistoryPagination({
  currentPage,
  pageCount,
  range,
  total,
  format,
  onPrevious,
  onNext,
  onPageChange,
  t,
}: {
  currentPage: number;
  pageCount: number;
  range: string;
  total: number;
  format: ReturnType<typeof useFormatter>;
  onPrevious: () => void;
  onNext: () => void;
  onPageChange: (page: number) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="border-border max-xs:justify-center flex flex-wrap items-center justify-between gap-3 border-t pt-4">
      <span className="text-muted-foreground text-sm" aria-live="polite">
        {t("showing", { range, total })}
      </span>

      <nav className={paginationClass} aria-label={t("title")}>
        <button type="button" className={pageButtonVariants()} aria-label={t("previous")} disabled={currentPage === 1} onClick={onPrevious}>
          <Icon name="chevL" />
        </button>

        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <button
            key={number}
            type="button"
            className={pageButtonVariants({
              active: number === currentPage,
            })}
            aria-current={number === currentPage ? "page" : undefined}
            onClick={() => onPageChange(number)}
          >
            {format.number(number, "integer")}
          </button>
        ))}

        <button type="button" className={pageButtonVariants()} aria-label={t("next")} disabled={currentPage === pageCount} onClick={onNext}>
          <Icon name="chevR" />
        </button>
      </nav>
    </div>
  );
}
