import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/icon";

interface SettingsRowProps {
  icon: IconName;
  title: string;
  description: string;
  children: ReactNode;
}

export function SettingsRow({ icon, title, description, children }: SettingsRowProps) {
  return (
    <div className="border-border/60 flex flex-wrap items-center gap-3.5 border-b px-1 py-3.5 last:border-b-0 max-sm:gap-2.5 max-sm:px-0.5 max-sm:py-3">
      <Icon name={icon} className="text-primary-bright size-6 shrink-0" />

      <div className="min-w-45 flex-1 max-sm:min-w-0 max-sm:basis-35">
        <b className="block">{title}</b>
        <small className="text-muted-foreground">{description}</small>
      </div>

      <div className="flex flex-wrap items-center gap-2 max-sm:w-full">{children}</div>
    </div>
  );
}
