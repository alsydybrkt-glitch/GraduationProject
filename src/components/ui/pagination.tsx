import { cva } from "class-variance-authority";

export const paginationClass = "pager flex items-center gap-1.5";

export const pageButtonVariants = cva(
  "grid h-8 min-w-8 place-items-center rounded-sm border px-2 max-sm:h-9 max-sm:min-w-9 max-2xs:min-w-7.5",
  {
    variants: {
      active: {
        true: "border-primary-bright bg-primary text-primary-foreground",
        false: "border-border bg-transparent",
      },
    },
    defaultVariants: { active: false },
  },
);
