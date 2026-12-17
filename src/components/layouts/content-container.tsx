import type { ReactNode } from "react";

interface ContentContainerProps {
  children: ReactNode;
}

/** Centers app content within the shared page-width boundary. */
export function ContentContainer({ children }: ContentContainerProps) {
  return <div className="max-w-page mx-auto w-full min-w-0">{children}</div>;
}
