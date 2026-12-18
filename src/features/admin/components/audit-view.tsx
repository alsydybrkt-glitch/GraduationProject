"use client";

import { useMemo, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { fieldVariants } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

import { useAuditLog } from "../hooks/use-admin";
import { useAuditText } from "../hooks/use-admin-text";
import type { AuditEntry } from "../types/admin.types";
import { AdminTableFrame, adminTableClass, adminTableHeaderCellClass, adminTableHeaderRowClass, adminTableRowClass } from "./admin-table";
import { AdminQuery } from "./admin-states";

const CATEGORIES = ["all", "users", "scans", "system", "auth"] as const;

type AuditCategory = (typeof CATEGORIES)[number];

type AuditToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  category: AuditCategory;
  onCategoryChange: (value: AuditCategory) => void;
  onReset: () => void;
  onExport: () => void;
};

function AuditSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const t = useTranslations("dashboard.admin.audit");

  return (
    <label className={cn(fieldVariants(), "h-11 w-full rounded-xl lg:flex-1", "focus-within:border-primary focus-within:ring-primary/10 focus-within:ring-2")}>
      <Icon name="search" className="size-4 shrink-0" />

      <input
        type="search"
        placeholder={t("search")}
        aria-label={t("searchAria")}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1"
      />

      {value && (
        <button type="button" onClick={() => onChange("")} aria-label={t("searchAria")} className="text-muted-foreground hover:text-foreground shrink-0 transition-colors">
          <Icon name="x" className="size-4" />
        </button>
      )}
    </label>
  );
}

function AuditCategorySelect({ value, onChange }: { value: AuditCategory; onChange: (value: AuditCategory) => void }) {
  const t = useTranslations("dashboard.admin.audit");

  return (
    <select
      value={value}
      aria-label={t("category")}
      onChange={(event) => onChange(event.target.value as AuditCategory)}
      className={cn(fieldVariants(), "h-11 w-full rounded-xl px-3 text-sm lg:w-40")}
    >
      {CATEGORIES.map((category) => (
        <option key={category} value={category}>
          {t(`categories.${category}`)}
        </option>
      ))}
    </select>
  );
}

function AuditToolbar({ search, onSearchChange, category, onCategoryChange, onReset, onExport }: AuditToolbarProps) {
  const t = useTranslations("dashboard.admin.audit");
  const hasFilters = search.trim().length > 0 || category !== "all";

  return (
    <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center">
      <AuditSearch value={search} onChange={onSearchChange} />

      <AuditCategorySelect value={category} onChange={onCategoryChange} />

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
        <span>{t("reset")}</span>
      </button>

      <Button type="button" size="sm" className="h-11 w-full rounded-xl lg:w-auto" onClick={onExport}>
        <Icon name="download" className="size-4" />
        <span>{t("export")}</span>
      </Button>
    </div>
  );
}

type AuditTableProps = {
  rows: AuditEntry[];
};

function AuditTable({ rows }: AuditTableProps) {
  const t = useTranslations("dashboard.admin.audit");
  const tc = useTranslations("common");
  const format = useFormatter();
  const text = useAuditText();

  const columns = [t("columns.time"), t("columns.actor"), t("columns.action"), t("columns.target"), t("columns.ip")];

  return (
    <AdminTableFrame>
      {rows.length > 0 ? (
        <table className={cn(adminTableClass, "sm:min-w-[720px]")}>
          <thead>
            <tr className={adminTableHeaderRowClass}>
              {columns.map((column) => (
                <th key={column} className={adminTableHeaderCellClass}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((audit) => (
              <tr key={audit.id} className={adminTableRowClass}>
                <td data-label={columns[0]} className="whitespace-nowrap">
                  <time dateTime={audit.time} className="text-label text-muted-foreground">
                    {format.dateTime(new Date(audit.time), "runDate")}
                  </time>
                </td>

                <td data-label={columns[1]}>
                  <span className="text-foreground font-medium">{text.actor(audit)}</span>
                </td>

                <td data-label={columns[2]} className="wrap-anywhere">
                  <span className="text-foreground text-sm">{text.action(audit)}</span>
                </td>

                <td data-label={columns[3]} className="wrap-anywhere">
                  <span className="text-muted-foreground">{text.target(audit) ?? tc("noValue")}</span>
                </td>

                <td data-label={columns[4]} className="text-label font-mono" dir="ltr">
                  <span className="text-muted-foreground inline-block max-w-full break-all">{audit.ip ?? tc("noValue")}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <AuditEmptyState />
      )}
    </AdminTableFrame>
  );
}

function AuditEmptyState() {
  const t = useTranslations("dashboard.admin.audit");

  return (
    <div className="py-12">
      <EmptyState icon="search" title={t("empty.title")} description={t("empty.description")} />
    </div>
  );
}

export function AuditView() {
  const t = useTranslations("dashboard.admin.audit");

  const query = useAuditLog();
  const text = useAuditText();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AuditCategory>("all");

  const rows = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();

    return (query.data ?? []).filter((audit) => {
      const matchesCategory = category === "all" || audit.category === category;

      if (!matchesCategory) return false;
      if (!term) return true;

      const searchableText = [text.actor(audit), text.action(audit), text.target(audit) ?? "", audit.ip ?? ""].join(" ").toLocaleLowerCase();

      return searchableText.includes(term);
    });
  }, [query.data, search, category, text]);

  const handleReset = () => {
    setSearch("");
    setCategory("all");
  };

  const handleExport = () => {
    toast.success(t("exported"));
  };

  return (
    <AdminQuery query={query}>
      {() => (
        <section className="min-w-0 space-y-5">
          <div className="border-border bg-card rounded-xl border p-3 sm:p-4">
            <AuditToolbar search={search} onSearchChange={setSearch} category={category} onCategoryChange={setCategory} onReset={handleReset} onExport={handleExport} />
          </div>

          <AuditTable rows={rows} />

          <footer className="border-border flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground text-xs leading-relaxed">{t("note")}</p>

            <p className="text-muted-foreground shrink-0 text-xs font-medium">{rows.length}</p>
          </footer>
        </section>
      )}
    </AdminQuery>
  );
}
