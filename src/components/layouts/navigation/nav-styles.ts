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

/** Bottom navigation item for phones. */
export const bottomNavItemVariants = cva(
  [
    "relative flex min-w-0 flex-1 flex-col",
    "items-center justify-center gap-1",
    "rounded-xl border-0 px-1 py-2",
    "text-[11px] font-medium leading-none",
    "transition-colors duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    "[&_.ico]:size-[21px] [&_.ico]:shrink-0",
    "max-2xs:text-[10px]",
    "max-2xs:[&_.ico]:size-5",
  ],
  {
    variants: {
      active: {
        true: ["text-primary", "before:absolute before:inset-x-3 before:top-0", "before:h-0.5 before:rounded-full", "before:bg-primary", "[&_.ico]:text-primary"],
        false: ["bg-transparent text-sidebar-muted-foreground", "hover:text-sidebar-foreground"],
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);
