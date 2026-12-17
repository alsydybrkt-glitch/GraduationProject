import type { HTMLAttributes, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/** `tw` wraps the table so wide tables scroll inside their card, never the page. */
export function Table({ className, ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="tw -mx-1 overflow-x-auto px-1">
      <table className={cn("rt", className)} {...props} />
    </div>
  );
}
export const TableHeader = (props: HTMLAttributes<HTMLTableSectionElement>) => <thead {...props} />;
export const TableBody = (props: HTMLAttributes<HTMLTableSectionElement>) => <tbody {...props} />;
export const TableRow = (props: HTMLAttributes<HTMLTableRowElement>) => <tr {...props} />;
export const TableHead = (props: ThHTMLAttributes<HTMLTableCellElement>) => <th {...props} />;
export const TableCell = (props: TdHTMLAttributes<HTMLTableCellElement>) => <td {...props} />;

/**
 * Responsive data table. Above 640px it is a normal table; below, every row becomes a card and each cell shows its
 * `data-label` before the value (so every <td> needs data-label). Put the class on <table>. `tr.sel` marks a selected row.
 */
export const responsiveTableClass = [
  "rt [&_tr.sel_td]:bg-primary/8 [&_tr.sel_td:first-child]:shadow-[inset_2px_0_0_var(--primary-bright)]",
  "max-sm:block max-sm:min-w-0 max-sm:[&_tbody]:block max-sm:[&_thead]:hidden max-sm:[&_tr]:block",
  "max-sm:[&_tr]:mb-2 max-sm:[&_tr]:rounded-field max-sm:[&_tr]:border max-sm:[&_tr]:border-border max-sm:[&_tr]:bg-surface-inset max-sm:[&_tr]:px-2.5 max-sm:[&_tr]:py-1.5",
  "max-sm:[&_tr.sel]:border-primary-bright max-sm:[&_tr.sel]:bg-primary/10",
  "max-sm:[&_td]:flex max-sm:[&_td]:items-center max-sm:[&_td]:justify-between max-sm:[&_td]:gap-3.5 max-sm:[&_td]:border-0 max-sm:[&_td]:px-0 max-sm:[&_td]:py-1.25 max-sm:[&_td]:whitespace-normal max-sm:[&_td]:text-end",
  "max-sm:[&_tr.sel_td]:bg-transparent max-sm:[&_tr.sel_td]:shadow-none max-sm:[&_tr.sel_td:first-child]:shadow-none",
  "max-sm:[&_td]:before:flex-none max-sm:[&_td]:before:text-start max-sm:[&_td]:before:text-xs max-sm:[&_td]:before:text-muted-foreground max-sm:[&_td]:before:content-[attr(data-label)]",
  "max-sm:[&_td:first-child]:mb-1 max-sm:[&_td:first-child]:border-b max-sm:[&_td:first-child]:border-border max-sm:[&_td:first-child]:pb-2 max-sm:[&_td:first-child]:text-md",
].join(" ");

/** Users table: nowrap cells, 5th column hidden on mid-size screens, two-column cards on phones. */
export const usersTableClass = cn(
  responsiveTableClass,
  "[&_td]:whitespace-nowrap [&_td:first-child]:whitespace-normal [&_th]:whitespace-nowrap sm:max-[1380px]:[&_td:nth-child(5)]:hidden sm:max-[1380px]:[&_th:nth-child(5)]:hidden",
  "max-sm:[&_tr]:grid max-sm:[&_tr]:grid-cols-2 max-sm:[&_tr]:gap-x-3 max-sm:[&_td]:flex-col max-sm:[&_td]:items-start max-sm:[&_td]:gap-0.75 max-sm:[&_td]:py-1.5 max-sm:[&_td]:text-start max-sm:[&_td]:whitespace-nowrap",
  "max-sm:[&_td:first-child]:col-span-full max-sm:[&_td:first-child]:flex-row max-sm:[&_td:first-child]:items-center max-sm:[&_td:first-child]:before:hidden",
  "max-sm:[&_td:last-child]:col-span-full max-sm:[&_td:last-child]:mt-1 max-sm:[&_td:last-child]:flex-row max-sm:[&_td:last-child]:items-center max-sm:[&_td:last-child]:border-t max-sm:[&_td:last-child]:border-border max-sm:[&_td:last-child]:pt-2.5 max-sm:[&_td:last-child]:before:hidden",
);

/** Schedules table: vertically centred cells. */
export const schedulesTableClass = cn(responsiveTableClass, "[&_td]:align-middle [&_th]:align-middle");
