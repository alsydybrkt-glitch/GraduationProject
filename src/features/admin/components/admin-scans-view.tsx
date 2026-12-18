"use client";

import { useMemo, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { fieldVariants } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

import { useAdminScans, useCancelScan } from "../hooks/use-admin";
import type { AdminScan, AdminScanStatus } from "../types/admin.types";

import { ScanStatusPill } from "./admin-pills";
import { AdminQuery } from "./admin-states";
import { AdminStatCard, type AdminStatCardProps } from "./admin-stat-card";
import { AdminTableFrame, adminTableClass, adminTableHeaderCellClass, adminTableHeaderRowClass, adminTableRowClass } from "./admin-table";

type ScanFilter = "All" | AdminScanStatus;

const FILTERS: ScanFilter[] = ["All", "Running", "Queued", "Failed", "Completed", "Cancelled"];
const PAGE_SIZE = 10;

function ScanStatistics({ scans }: { scans: AdminScan[] }) {
  const t = useTranslations("dashboard.admin");
  const ta = useTranslations("dashboard.admin.scans");
  const ts = useTranslations("dashboard.admin.scanStatus");

  const statistics: AdminStatCardProps[] = [
    {
      label: t("filterAll"),
      value: scans.length,
      icon: "layers",
      variant: "primary",
    },
    {
      label: ts("Running"),
      value: scans.filter((scan) => scan.status === "Running").length,
      icon: "pulse",
      variant: "success",
    },
    {
      label: ts("Queued"),
      value: scans.filter((scan) => scan.status === "Queued").length,
      icon: "clock",
      variant: "warning",
    },
    {
      label: ts("Failed"),
      value: scans.filter((scan) => scan.status === "Failed").length,
      icon: "alert",
      variant: "danger",
    },
  ];

  return (
    <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }} role="region" aria-label={ta("columns.scan")}>
      {statistics.map((stat) => (
        <AdminStatCard key={stat.label} {...stat} />
      ))}
    </ResponsiveGrid>
  );
}

type ScansToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filter: ScanFilter;
  onFilterChange: (value: ScanFilter) => void;
  onReset: () => void;
};

function ScansToolbar({ search, onSearchChange, filter, onFilterChange, onReset }: ScansToolbarProps) {
  const t = useTranslations("dashboard.admin");
  const ta = useTranslations("dashboard.admin.scans");
  const ts = useTranslations("dashboard.admin.scanStatus");

  const hasFilters = search.trim().length > 0 || filter !== "All";

  return (
    <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center">
      <label className={cn(fieldVariants(), "h-11 w-full rounded-xl lg:flex-1", "focus-within:border-primary focus-within:ring-primary/10 focus-within:ring-2")}>
        <Icon name="search" className="text-muted-foreground size-4 shrink-0" />

        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={ta("columns.scan")}
          aria-label={ta("columns.scan")}
          autoComplete="off"
          className="min-w-0"
        />

        {search && (
          <button type="button" onClick={() => onSearchChange("")} className="text-muted-foreground hover:text-foreground text-lg" aria-label="Clear search">
            ×
          </button>
        )}
      </label>

      <select
        value={filter}
        onChange={(event) => onFilterChange(event.target.value as ScanFilter)}
        aria-label={ta("statusFilter")}
        className={cn(fieldVariants(), "h-11 w-full rounded-xl px-3 text-sm lg:w-48")}
      >
        {FILTERS.map((item) => (
          <option key={item} value={item}>
            {item === "All" ? t("filterAll") : ts(item)}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        className={cn(
          "flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-4",
          "border-border bg-card text-muted-foreground text-sm font-medium",
          "hover:border-primary/30 hover:text-primary transition-colors",
          "disabled:pointer-events-none disabled:opacity-40",
        )}
      >
        <Icon name="refresh" className="size-4" />
        <span>{ta("resetFilters")}</span>
      </button>
    </div>
  );
}

type ScansTableProps = {
  scans: AdminScan[];
  onCancel: (id: string) => void;
};

function ScansTable({ scans, onCancel }: ScansTableProps) {
  const ta = useTranslations("dashboard.admin.scans");
  const ty = useTranslations("scans.types");
  const format = useFormatter();

  const columns = [ta("columns.scan"), ta("columns.user"), ta("columns.target"), ta("columns.type"), ta("columns.status"), ta("columns.started"), ta("columns.actions")];

  return (
    <AdminTableFrame>
      {scans.length > 0 ? (
        <table className={cn(adminTableClass, "sm:min-w-[980px]")}>
          <thead>
            <tr className={adminTableHeaderRowClass}>
              {columns.map((column, index) => (
                <th key={column} className={cn(adminTableHeaderCellClass, index === 6 && "text-end")}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {scans.map((scan) => (
              <tr key={scan.id} className={adminTableRowClass}>
                <td data-label={columns[0]}>
                  <span className="text-foreground font-mono text-xs font-semibold">{scan.id}</span>
                </td>

                <td data-label={columns[1]}>
                  <span className="text-foreground font-medium">{scan.user}</span>
                </td>

                <td data-label={columns[2]} className="wrap-anywhere">
                  <span className="text-muted-foreground">{scan.target}</span>
                </td>

                <td data-label={columns[3]}>
                  <span className="text-muted-foreground">{ty(scan.type)}</span>
                </td>

                <td data-label={columns[4]}>
                  <ScanStatusPill value={scan.status} />
                </td>

                <td data-label={columns[5]}>
                  <time dateTime={scan.started} className="text-label text-muted-foreground whitespace-nowrap">
                    {format.dateTime(new Date(scan.started), "runDate")}
                  </time>
                </td>

                <td data-label={columns[6]}>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <Button size="sm" variant="outline" onClick={() => toast(ta("logsToast"))}>
                      {ta("logs")}
                    </Button>

                    {(scan.status === "Running" || scan.status === "Queued") && (
                      <Button size="sm" variant="danger" onClick={() => onCancel(scan.id)}>
                        {ta("cancel")}
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="py-12">
          <EmptyState icon="shieldcheck" title={ta("empty.title")} description={ta("empty.description")} />
        </div>
      )}
    </AdminTableFrame>
  );
}

type ScansPaginationProps = {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function ScansPagination({ total, page, pageSize, onPageChange }: ScansPaginationProps) {
  const ta = useTranslations("dashboard.admin.scans");
  const format = useFormatter();

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter((number) => number === 1 || number === totalPages || Math.abs(number - page) <= 1);

  return (
    <footer className="border-border flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted-foreground text-xs font-medium">
        {format.number(start)}–{format.number(end)} / {format.number(total)}
      </p>

      <nav aria-label={ta("columns.actions")} className="flex items-center justify-between gap-1.5 sm:justify-end">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          aria-label={ta("pagination.previous")}
          className={cn(
            "border-border flex size-9 items-center justify-center rounded-lg border",
            "text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <Icon name="chevL" className="size-4" />
        </button>

        {pages.map((number, index) => (
          <div key={number} className="flex items-center gap-1.5">
            {index > 0 && pages[index - 1] !== number - 1 && <span className="text-muted-foreground px-1 text-xs">...</span>}

            <button
              type="button"
              aria-current={page === number ? "page" : undefined}
              onClick={() => onPageChange(number)}
              className={cn(
                "size-9 rounded-lg text-xs font-semibold transition-colors",
                page === number ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {format.number(number)}
            </button>
          </div>
        ))}

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label={ta("pagination.next")}
          className={cn(
            "border-border flex size-9 items-center justify-center rounded-lg border",
            "text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <Icon name="chevR" className="size-4" />
        </button>
      </nav>
    </footer>
  );
}

type CancelScanDialogProps = {
  scanId: string | null;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

function CancelScanDialog({ scanId, loading, onClose, onConfirm }: CancelScanDialogProps) {
  const ta = useTranslations("dashboard.admin.scans");

  return (
    <Dialog
      open={scanId !== null}
      onOpenChange={(open) => {
        if (!open && !loading) onClose();
      }}
    >
      <DialogContent>
        <DialogTitle>{ta("dialog.title", { id: scanId ?? "" })}</DialogTitle>

        <DialogDescription>{ta("dialog.description")}</DialogDescription>

        <div className="flex flex-wrap justify-end gap-2.5 pt-2">
          <DialogClose asChild>
            <Button size="sm" variant="outline" disabled={loading}>
              {ta("dialog.keep")}
            </Button>
          </DialogClose>

          <Button variant="danger" size="sm" loading={loading} disabled={loading || scanId === null} onClick={onConfirm}>
            {ta("dialog.confirm")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function AdminScansView() {
  const ta = useTranslations("dashboard.admin.scans");

  const query = useAdminScans();
  const cancel = useCancelScan();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ScanFilter>("All");
  const [page, setPage] = useState(1);
  const [toCancel, setToCancel] = useState<string | null>(null);

  const filteredScans = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();

    return (query.data ?? []).filter((scan) => {
      const matchesStatus = filter === "All" || scan.status === filter;

      const matchesSearch = !term || `${scan.id} ${scan.user} ${scan.target}`.toLocaleLowerCase().includes(term);

      return matchesStatus && matchesSearch;
    });
  }, [query.data, filter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredScans.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const paginatedScans = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return filteredScans.slice(start, start + PAGE_SIZE);
  }, [filteredScans, currentPage]);

  const resetFilters = () => {
    setSearch("");
    setFilter("All");
    setPage(1);
  };

  const handleCancel = () => {
    if (!toCancel || cancel.isPending) return;

    cancel.mutate(toCancel, {
      onSuccess: () => {
        toast.success(ta("dialog.done"));
        setToCancel(null);
      },
    });
  };

  return (
    <AdminQuery query={query}>
      {(scans) => (
        <section className="min-w-0 space-y-5">
          <ScanStatistics scans={scans} />

          <div className="border-border bg-card min-w-0 rounded-xl border p-3 sm:p-4">
            <ScansToolbar
              search={search}
              onSearchChange={(value) => {
                setSearch(value);
                setPage(1);
              }}
              filter={filter}
              onFilterChange={(value) => {
                setFilter(value);
                setPage(1);
              }}
              onReset={resetFilters}
            />
          </div>

          <div className="min-w-0 space-y-4">
            <ScansTable scans={paginatedScans} onCancel={setToCancel} />

            {filteredScans.length > 0 && <ScansPagination total={filteredScans.length} page={currentPage} pageSize={PAGE_SIZE} onPageChange={setPage} />}

            <p className="text-muted-foreground border-border border-t pt-3 text-xs leading-relaxed">{ta("note")}</p>
          </div>

          <CancelScanDialog scanId={toCancel} loading={cancel.isPending} onClose={() => setToCancel(null)} onConfirm={handleCancel} />
        </section>
      )}
    </AdminQuery>
  );
}
