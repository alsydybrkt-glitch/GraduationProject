import type { AriaRole, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type ColumnCount = 1 | 2 | 3 | 4;
type GridBreakpoint = "xs" | "sm" | "md" | "shell" | "wide";
type ResponsiveColumns = Partial<Record<GridBreakpoint, ColumnCount>> & {
  base?: ColumnCount;
};

interface ResponsiveGridProps {
  children: ReactNode;
  columns?: ColumnCount | ResponsiveColumns;
  gap?: "page" | "card";
  className?: string;
  role?: AriaRole;
  "aria-label"?: string;
}

const columnClasses: Record<ColumnCount, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

const breakpointColumnClasses: Record<GridBreakpoint, Record<ColumnCount, string>> = {
  xs: {
    1: "xs:grid-cols-1",
    2: "xs:grid-cols-2",
    3: "xs:grid-cols-3",
    4: "xs:grid-cols-4",
  },
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  },
  shell: {
    1: "shell:grid-cols-1",
    2: "shell:grid-cols-2",
    3: "shell:grid-cols-3",
    4: "shell:grid-cols-4",
  },
  wide: {
    1: "wide:grid-cols-1",
    2: "wide:grid-cols-2",
    3: "wide:grid-cols-3",
    4: "wide:grid-cols-4",
  },
};

function isResponsiveColumns(columns: ColumnCount | ResponsiveColumns): columns is ResponsiveColumns {
  return typeof columns === "object";
}

function getColumnClasses(columns: ColumnCount | ResponsiveColumns): string[] {
  if (!isResponsiveColumns(columns)) {
    return [columnClasses[columns]];
  }

  const classes = [columnClasses[columns.base ?? 1]];

  for (const breakpoint of Object.keys(breakpointColumnClasses) as GridBreakpoint[]) {
    const count = columns[breakpoint];
    if (count !== undefined) {
      classes.push(breakpointColumnClasses[breakpoint][count]);
    }
  }

  return classes;
}

export function ResponsiveGrid({ children, columns = { base: 1, md: 2 }, gap = "card", className, role, "aria-label": ariaLabel }: ResponsiveGridProps) {
  return (
    <div role={role} aria-label={ariaLabel} className={cn("grid min-w-0", gap === "page" ? "gap-(--page-gap)" : "gap-(--card-gap)", ...getColumnClasses(columns), className)}>
      {children}
    </div>
  );
}
