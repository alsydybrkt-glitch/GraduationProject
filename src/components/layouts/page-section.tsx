import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

interface PageSectionProps {
  children: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  "aria-label"?: string;
  className?: string;
}

/** Groups related page content with an optional responsive section heading. */
export function PageSection({ children, title, description, actions, "aria-label": ariaLabel, className }: PageSectionProps) {
  const hasHeader = title !== undefined || description !== undefined || actions !== undefined;

  return (
    <section aria-label={ariaLabel} className={cn("flex min-w-0 flex-col gap-(--page-gap)", className)}>
      {hasHeader ? (
        <header className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {title ? <h2 className="text-xl font-semibold">{title}</h2> : null}
            {description ? <p className="text-muted-foreground mt-1">{description}</p> : null}
          </div>
          {actions ? <div className="flex min-w-0 flex-wrap items-center gap-2">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}
