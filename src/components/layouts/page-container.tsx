import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/** Provides the standard vertical rhythm and overflow boundary for app pages. */
export function PageContainer({ children, className, id = "page" }: PageContainerProps) {
  return (
    <div id={id} className={cn("flex min-w-0 flex-col gap-(--page-gap)", className)}>
      {children}
    </div>
  );
}
