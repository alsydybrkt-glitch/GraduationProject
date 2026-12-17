import { cva } from "class-variance-authority";

/** Row of pill-shaped filter buttons. Use with role="group" + aria-pressed, or role="tablist" + role="tab". */
export const pillTabsClass = "vtabs my-3.5 flex flex-wrap gap-1.5";

export const pillTabVariants = cva("rounded-pill border px-4 py-2 text-sm font-semibold", {
  variants: {
    active: {
      true: "border-primary-bright bg-primary/18 text-foreground",
      false: "border-border bg-surface text-muted-foreground",
    },
  },
  defaultVariants: { active: false },
});
