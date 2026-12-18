import { cva } from "class-variance-authority";

export const navItemVariants = cva(
  [
    "nav group relative flex items-center gap-3",
    "min-h-10 rounded-lg px-3 py-2",
    "cursor-pointer text-sm font-medium",
    "transition-colors duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    "[&_.ico]:size-[19px] [&_.ico]:shrink-0",
  ],
  {
    variants: {
      active: {
        true: ["bg-primary/10 text-primary", "shadow-[inset_0_0_0_1px_rgb(var(--primary-rgb)/0.12)]", "[&_.ico]:text-primary"],
        false: ["text-sidebar-foreground", "[&_.ico]:text-sidebar-muted-foreground"],
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

export const navLabelClass = ["navlbl px-3 pb-2 pt-5", "text-[10px] font-semibold uppercase", "tracking-[0.12em]", "text-sidebar-muted-foreground/75"].join(" ");
