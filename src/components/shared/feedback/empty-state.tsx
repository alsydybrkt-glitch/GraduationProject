import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

interface StateBoxProps {
  icon: IconName;
  title: string;
  description: string;
  actions?: ReactNode;
  className?: string;
}

/** Centered state box shared by empty, error and system states (prototype `.stt`). */
export function EmptyState({ icon, title, description, actions, className }: StateBoxProps) {
  return (
    <div className={cn("stt flex min-w-0 flex-col items-center gap-2 rounded-field border border-dashed border-border px-4 py-6 text-center text-muted-foreground [&_.ico]:size-[38px] [&_.ico]:text-primary-bright", className)}>
      <Icon name={icon} />
      <b className="text-base text-foreground">{title}</b>
      <p className="max-w-80 text-sm">{description}</p>
      {actions ? <div className="btnrow mt-1.5 flex flex-wrap justify-center gap-2 max-sm:[&>.btn]:flex-[1_1_100%] max-sm:[&>div]:flex-[1_1_100%] max-sm:[&_.btn]:min-w-0!">{actions}</div> : null}
    </div>
  );
}
