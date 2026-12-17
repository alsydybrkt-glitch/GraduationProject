import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

/**
 * "btn" is kept as a marker class: a few contexts (wizard CTA row, schedule/user row actions) still target `.btn`
 * from the markup that owns them (e.g. `max-sm:[&>.btn]:flex-[1_1_100%]` on button rows). Visual styling comes only from the utilities below.
 */
const buttonVariants = cva(
  [
    "btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border font-semibold",
    "transition duration-150 ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:cursor-not-allowed disabled:opacity-50 aria-busy:pointer-events-none aria-busy:opacity-85",
    "max-sm:min-h-11",
  ],
  {
    variants: {
      variant: {
        primary:
          "border-primary-edge bg-linear-to-b from-primary-bright via-primary via-70% to-primary-deep text-primary-foreground shadow-[var(--shadow-brand),inset_0_1px_0_rgb(var(--overlay-rgb)/0.25)] hover:brightness-110",
        outline: "border-border-strong bg-surface-inset text-foreground hover:bg-[rgb(var(--overlay-rgb)/0.04)]",
        ghost: "border-border bg-transparent text-foreground hover:border-border-strong hover:bg-[rgb(var(--overlay-rgb)/0.04)]",
        danger: "border-[var(--destructive-edge)] bg-[var(--destructive-solid)] text-primary-foreground hover:bg-[var(--destructive-solid-hover)]",
      },
      size: {
        default: "px-4.5 py-2.5",
        sm: "btn-sm rounded-md px-3 py-1.75 text-sm max-sm:min-h-10",
      },
      block: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "outline", size: "default", block: false },
  },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export function Button({ className, variant, size, block, asChild, loading, disabled, children, type = "button", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, block }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      type={asChild ? undefined : type}
      {...props}
    >
      {children}
    </Comp>
  );
}

export { buttonVariants };
