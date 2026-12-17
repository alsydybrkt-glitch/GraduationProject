"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

import { useAdminScans, useCancelScan } from "../hooks/use-admin";
import type { AdminScanStatus } from "../types/admin.types";
import { ScanStatusPill } from "./admin-pills";
import { AdminQuery } from "./admin-states";
import { cardVariants } from "@/components/ui/card";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";
import { cn } from "@/lib/utils/cn";
import { responsiveTableClass } from "@/components/ui/table";

const FILTERS: ("All" | AdminScanStatus)[] = ["All", "Running", "Queued", "Failed", "Completed", "Cancelled"];

export function AdminScansView() {
  const t = useTranslations("dashboard.admin");
  const ta = useTranslations("dashboard.admin.scans");
  const tst = useTranslations("dashboard.admin.scanStatus");
  const ty = useTranslations("scans.types");
  const format = useFormatter();
  const query = useAdminScans();
  const cancel = useCancelScan();
  const [filter, setFilter] = useState<"All" | AdminScanStatus>("All");
  const [toCancel, setToCancel] = useState<string | null>(null);

  return (
    <AdminQuery query={query}>
      {(scans) => {
        const rows = scans.filter((s) => filter === "All" || s.status === filter);
        return (
          <div className={cardVariants()}>
            <div className="tbar mb-3.5 flex flex-wrap items-center gap-2.5 [&_.field]:h-11 [&_.field]:min-w-[min(100%,240px)] [&_.field]:flex-1">
              <div className={cn(pillTabsClass, "m-0")} role="group" aria-label={ta("statusFilter")}>
                {FILTERS.map((f) => (
                  <button key={f} type="button" className={pillTabVariants({ active: filter === f })} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                    {f === "All" ? t("filterAll") : tst(f)}
                  </button>
                ))}
              </div>
            </div>
            <div className="tw -mx-1 overflow-x-auto px-1">
              <table className={responsiveTableClass}>
                <thead>
                  <tr>
                    <th>{ta("columns.scan")}</th>
                    <th>{ta("columns.user")}</th>
                    <th>{ta("columns.target")}</th>
                    <th>{ta("columns.type")}</th>
                    <th>{ta("columns.status")}</th>
                    <th>{ta("columns.started")}</th>
                    <th className="text-end">{ta("columns.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length ? (
                    rows.map((s) => (
                      <tr key={s.id}>
                        <td data-label={ta("columns.scan")}>
                          <b>{s.id}</b>
                        </td>
                        <td data-label={ta("columns.user")}>{s.user}</td>
                        <td className="[overflow-wrap:anywhere]" data-label={ta("columns.target")}>
                          {s.target}
                        </td>
                        <td data-label={ta("columns.type")}>{ty(s.type)}</td>
                        <td data-label={ta("columns.status")}>
                          <ScanStatusPill value={s.status} />
                        </td>
                        <td data-label={ta("columns.started")}>{format.dateTime(new Date(s.started), "runDate")}</td>
                        <td data-label={ta("columns.actions")}>
                          <div className="acts flex flex-nowrap justify-end gap-1.5 max-sm:flex-wrap">
                            <Button size="sm" onClick={() => toast(ta("logsToast"))}>
                              {ta("logs")}
                            </Button>
                            {s.status === "Running" || s.status === "Queued" ? (
                              <Button size="sm" onClick={() => setToCancel(s.id)}>
                                {ta("cancel")}
                              </Button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7}>
                        <EmptyState icon="shieldcheck" title={ta("empty.title")} description={ta("empty.description")} />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground text-[12.5px] mt-3">
              {ta("note")}
            </p>
            <Dialog open={toCancel != null} onOpenChange={(open) => !open && setToCancel(null)}>
              <DialogContent>
                <DialogTitle>{ta("dialog.title", { id: toCancel ?? "" })}</DialogTitle>
                <DialogDescription>{ta("dialog.description")}</DialogDescription>
                <div className="flex gap-2.5 justify-end flex-wrap">
                  <DialogClose asChild>
                    <Button size="sm">{ta("dialog.keep")}</Button>
                  </DialogClose>
                  <Button
                    variant="danger"
                    size="sm"
                    loading={cancel.isPending}
                    onClick={() =>
                      toCancel &&
                      cancel.mutate(toCancel, {
                        onSuccess: () => {
                          toast.success(ta("dialog.done"));
                          setToCancel(null);
                        },
                      })
                    }
                  >
                    {ta("dialog.confirm")}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );
      }}
    </AdminQuery>
  );
}
