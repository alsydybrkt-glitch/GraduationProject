"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

import { useAuditLog } from "../hooks/use-admin";
import { useAuditText } from "../hooks/use-admin-text";
import { AdminQuery } from "./admin-states";
import { cardVariants } from "@/components/ui/card";
import { fieldVariants } from "@/components/ui/input";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";
import { cn } from "@/lib/utils/cn";
import { responsiveTableClass } from "@/components/ui/table";

const CATEGORIES = ["all", "users", "scans", "system", "auth"] as const;

export function AuditView() {
  const t = useTranslations("dashboard.admin.audit");
  const format = useFormatter();
  const tc = useTranslations("common");
  const text = useAuditText();
  const query = useAuditLog();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("all");

  const rows = useMemo(() => {
    const term = q.toLowerCase();
    return (query.data ?? []).filter(
      (a) => (category === "all" || a.category === category) && (!term || `${text.actor(a)}${text.action(a)}${text.target(a) ?? ""}`.toLowerCase().includes(term)),
    );
    // `text` is rebuilt every render; its output only changes with the locale, which remounts this view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data, q, category]);

  return (
    <AdminQuery query={query}>
      {() => (
        <div className={cardVariants()}>
          <div className="tbar mb-3.5 flex flex-wrap items-center gap-2.5 [&_.field]:h-11 [&_.field]:min-w-[min(100%,240px)] [&_.field]:flex-1">
            <label className={fieldVariants()}>
              <Icon name="search" />
              <input placeholder={t("search")} aria-label={t("searchAria")} autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <Button size="sm" onClick={() => toast.success(t("exported"))}>
              <Icon name="download" /> {t("export")}
            </Button>
          </div>
          <div className={cn(pillTabsClass, "mt-0")} role="group" aria-label={t("category")}>
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className={pillTabVariants({ active: category === c })} aria-pressed={category === c} onClick={() => setCategory(c)}>
                {t(`categories.${c}`)}
              </button>
            ))}
          </div>
          {rows.length ? (
            <div className="tw -mx-1 overflow-x-auto px-1">
              <table className={responsiveTableClass}>
                <thead>
                  <tr>
                    <th>{t("columns.time")}</th>
                    <th>{t("columns.actor")}</th>
                    <th>{t("columns.action")}</th>
                    <th>{t("columns.target")}</th>
                    <th>{t("columns.ip")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((a) => (
                    <tr key={a.id}>
                      <td className="whitespace-nowrap" data-label={t("columns.time")}>
                        {format.dateTime(new Date(a.time), "runDate")}
                      </td>
                      <td data-label={t("columns.actor")}>
                        <b>{text.actor(a)}</b>
                      </td>
                      <td data-label={t("columns.action")}>{text.action(a)}</td>
                      <td data-label={t("columns.target")}>{text.target(a) ?? tc("noValue")}</td>
                      <td data-label={t("columns.ip")} className="mono text-[12.5px]" dir="ltr">
                        {a.ip ?? tc("noValue")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState icon="search" title={t("empty.title")} description={t("empty.description")} />
          )}
          <p className="text-muted-foreground text-[12.5px] mt-3">
            {t("note")}
          </p>
        </div>
      )}
    </AdminQuery>
  );
}
