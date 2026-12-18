import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  breadcrumbs?: ReactNode;
  actions?: ReactNode;
  icon?: IconName;
  className?: string;
}

export function PageHeader({ title, description, breadcrumbs, actions, icon, className }: PageHeaderProps) {
  return (
    <div className={cn("ttl min-w-0 flex-1", className)}>
      {breadcrumbs ? <div className="mb-1 min-w-0">{breadcrumbs}</div> : null}
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="max-shell:text-xl max-xs:items-start max-xs:gap-2 max-xs:text-lg [&_.ico]:text-primary-bright flex min-w-0 flex-wrap items-center gap-2.5 text-2xl font-bold tracking-tight">
            {icon ? <Icon name={icon} className="shrink-0" /> : null}
            <span className="min-w-0 break-words">{title}</span>
          </h1>
          {description ? <p className="text-muted-foreground mt-1 text-sm">{description}</p> : null}
        </div>
        {actions ? <div className="flex min-w-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}
