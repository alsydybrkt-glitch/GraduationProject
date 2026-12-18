import type { ReactNode } from "react";

import { responsiveTableClass } from "@/components/ui/table";
import { cn } from "@/lib/utils/cn";

export const adminTableClass = cn(
  responsiveTableClass,
  "w-full text-start [&_th]:px-4 [&_th]:py-4 [&_td]:px-4 [&_td]:py-3.5 [&_td]:align-middle",
  "max-sm:[&_tr]:mb-3 max-sm:[&_tr]:rounded-xl max-sm:[&_tr]:border-border max-sm:[&_tr]:bg-card max-sm:[&_tr]:p-3 max-sm:[&_tr]:shadow-sm",
  "max-sm:[&_td]:min-w-0 max-sm:[&_td]:px-0 max-sm:[&_td]:py-2 max-sm:[&_td]:text-start max-sm:[&_td]:leading-5",
  "max-sm:[&_td]:before:w-1/3 max-sm:[&_td]:before:shrink-0 max-sm:[&_td]:before:font-medium max-sm:[&_td]:before:leading-5",
  "max-sm:[&_td:first-child]:mb-2 max-sm:[&_td:first-child]:pb-3",
);

export const adminTableHeaderRowClass = "bg-muted/40 border-border border-b";
export const adminTableHeaderCellClass = "text-muted-foreground px-4 py-4 text-start text-xs font-semibold";
export const adminTableRowClass = "group hover:bg-muted/30 transition-colors";

export function AdminTableFrame({ children }: { children: ReactNode }) {
  return (
    <div className="border-border bg-card min-w-0 overflow-hidden rounded-xl border">
      <div className="overflow-x-auto overscroll-x-contain">{children}</div>
    </div>
  );
}
