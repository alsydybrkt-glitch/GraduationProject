import type { ComponentProps, HTMLAttributes } from "react";

import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export function Breadcrumb({ className, ...props }: HTMLAttributes<HTMLElement> & { "aria-label": string }) {
  return <nav className={cn("flex flex-wrap items-center gap-2.5 text-sm text-muted-foreground", className)} {...props} />;
}

export function BreadcrumbList({ className, ...props }: HTMLAttributes<HTMLOListElement>) {
  return <ol className={cn("flex flex-wrap items-center gap-2", className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) {
  return <li className={cn("inline-flex items-center gap-2", className)} {...props} />;
}

export function BreadcrumbLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={cn("hover:text-foreground hover:underline", className)} {...props} />;
}

export function BreadcrumbPage({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span aria-current="page" className={cn("font-semibold text-foreground", className)} {...props} />;
}

/** Decorative chevron; <Icon> already hides itself from assistive tech and mirrors in RTL. */
export function BreadcrumbSeparator() {
  return <Icon name="chevR" size="sm" />;
}
