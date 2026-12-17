import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";

/** Inline error block with an optional retry action (prototype `.errbox`). */
export function ErrorState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="errbox flex min-w-0 items-start gap-3 rounded-field border border-border-danger bg-primary/8 p-3.5 [&_.ico]:mt-0.5 [&_.ico]:text-primary-bright" role="alert">
      <Icon name="alert" />
      <div className="min-w-0 flex-1">
        <b className="block">{title}</b>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        {action ? <div className="mt-2.5">{action}</div> : null}
      </div>
    </div>
  );
}
