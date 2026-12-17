import { Fragment } from "react";
import { useTranslations } from "next-intl";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

export interface Crumb {
  label: string;
  href?: string;
}

/** Optional trail for deep resource pages. Not mounted by default so the migrated UX stays identical. */
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  const t = useTranslations("navigation.breadcrumbs");
  return (
    <Breadcrumb aria-label={t("label")}>
      <BreadcrumbList>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <Fragment key={item.label}>
              <BreadcrumbItem>{item.href && !last ? <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink> : <BreadcrumbPage>{item.label}</BreadcrumbPage>}</BreadcrumbItem>
              {last ? null : <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
