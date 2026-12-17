"use client";

import { useFormatter, useTranslations } from "next-intl";

import { SeverityBadge } from "@/components/shared/data-display/severity-badge";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cardHeaderVariants, cardVariants } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { responsiveTableClass } from "@/components/ui/table";
import { Link } from "@/i18n/navigation";

import { useFixedVulnerabilities } from "../hooks/use-fixed-vulnerabilities";
import { useVulnerabilities } from "../hooks/use-vulnerabilities";
import { useVulnerabilityText } from "../hooks/use-vulnerability-text";

export function VulnerabilitiesView() {
  const t = useTranslations("vulnerabilities");
  const tc = useTranslations("common");
  const format = useFormatter();

  const textFor = useVulnerabilityText();
  const { isFixed } = useFixedVulnerabilities();

  const { data, isPending, isError, refetch } = useVulnerabilities();

  if (isPending) {
    return <LoadingState variant="list" />;
  }

  if (isError) {
    return (
      <ErrorState
        title={t("list.loadError.title")}
        description={t("list.loadError.description")}
        action={<Button onClick={() => void refetch()}>{tc("actions.tryAgain")}</Button>}
      />
    );
  }

  return (
    <section className={cardVariants()}>
      <header className={cardHeaderVariants()}>
        <h3 className="flex items-center gap-2">
          <Icon name="shieldcheck" />
          {t("list.title")}
        </h3>

        <p className="text-muted-foreground text-sm">
          {t("list.subtitle", {
            id: "SC-012",
            count: data.length,
            total: 28,
          })}
        </p>
      </header>

      <div className="-mx-1 overflow-x-auto px-1">
        <table className={responsiveTableClass}>
          <thead>
            <tr>
              <th scope="col">{t("list.columns.id")}</th>
              <th scope="col">{t("list.columns.name")}</th>
              <th scope="col">{t("list.columns.severity")}</th>
              <th scope="col">{t("list.columns.cvss")}</th>
              <th scope="col">{t("list.columns.cwe")}</th>
              <th scope="col">{t("list.columns.endpoint")}</th>
              <th scope="col">{t("list.columns.status")}</th>
            </tr>
          </thead>

          <tbody>
            {data.map((vulnerability) => {
              const fixed = isFixed(vulnerability.id);
              const href = `/vulnerabilities/${vulnerability.id}`;

              return (
                <tr key={vulnerability.id} className="row hover:[&>td]:bg-overlay/2.5 transition-colors">
                  <td data-label={t("list.columns.id")}>
                    <Link href={href} className="text-primary-bright hover:text-primary font-semibold transition-colors">
                      {vulnerability.id}
                    </Link>
                  </td>

                  <td data-label={t("list.columns.name")}>
                    <Link href={href} className="text-foreground hover:text-primary-bright font-medium transition-colors">
                      {textFor(vulnerability.type).name}
                    </Link>
                  </td>

                  <td data-label={t("list.columns.severity")}>
                    <SeverityBadge severity={vulnerability.severity} />
                  </td>

                  <td className="tabular-nums" data-label={t("list.columns.cvss")}>
                    {format.number(vulnerability.cvss, "score")}
                  </td>

                  <td data-label={t("list.columns.cwe")}>{vulnerability.cwe}</td>

                  <td className="mono" data-label={t("list.columns.endpoint")}>
                    {vulnerability.path}
                  </td>

                  <td data-label={t("list.columns.status")}>
                    <Badge variant={fixed ? "success" : "brand"}>{fixed ? t("status.fixed") : t("status.open")}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
