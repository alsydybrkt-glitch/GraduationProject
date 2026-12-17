"use client";

import type { UseQueryResult } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";
import { Button } from "@/components/ui/button";

/** Shared loading / error wrapper for admin pages. */
export function AdminQuery<T>({
  query,
  variant = "list",
  children,
}: {
  query: UseQueryResult<T>;
  variant?: "list" | "cards" | "dash" | "detail";
  children: (data: T) => ReactNode;
}) {
  const t = useTranslations("dashboard.admin.loadError");
  const tc = useTranslations("common.actions");
  if (query.isPending) return <LoadingState variant={variant} />;
  if (query.isError)
    return (
      <ErrorState
        title={t("title")}
        description={t("description")}
        action={<Button onClick={() => void query.refetch()}>{tc("tryAgain")}</Button>}
      />
    );
  return <>{children(query.data)}</>;
}
