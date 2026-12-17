"use client";

import { useFormatter, useTranslations } from "next-intl";

import { RiskValue } from "@/components/shared/data-display/risk-score";
import { StatusBadge } from "@/components/shared/data-display/status-badge";
import { Icon, type IconName } from "@/components/ui/icon";
import { responsiveTableClass } from "@/components/ui/table";
import { Link, useRouter } from "@/i18n/navigation";

import type { Scan, ScanType } from "../types/scan.types";
import { scanHref } from "../utils/scan-links";
import { ReportDownloadButton } from "./report-download-button";

const TYPE_ICON: Record<ScanType, IconName> = {
  Quick: "bolt",
  Standard: "layers",
  Deep: "shield",
};

interface ScansTableProps {
  scans: Scan[];
  showType?: boolean;
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export function ScansTable({ scans, showType = false, selectedId, onSelect }: ScansTableProps) {
  const t = useTranslations("scans");
  const format = useFormatter();
  const router = useRouter();

  return (
    <div className="tw min-w-0 overflow-x-auto">
      <table
        className={[
          responsiveTableClass,
          "w-full min-w-[760px] border-collapse text-sm",
          "[&_th]:bg-surface-inset [&_th]:whitespace-nowrap",
          "[&_th]:px-3 [&_th]:py-3",
          "[&_th]:text-muted-foreground [&_th]:text-start [&_th]:text-xs [&_th]:font-semibold",
          "[&_td]:px-3 [&_td]:py-3",
          "[&_td]:text-foreground [&_td]:align-middle",
          "[&_tbody_tr]:border-border [&_tbody_tr]:border-b",
          "[&_tbody_tr:last-child]:border-b-0",
          "[&_tbody_tr]:transition-colors",
          "[&_tbody_tr:hover]:bg-surface-inset",
          "[&_tr.sel]:bg-primary/5",
        ].join(" ")}
      >
        <thead>
          <tr>
            <th scope="col" className="w-[90px]">
              #
            </th>

            <th scope="col">{t("table.target")}</th>

            {showType && (
              <th scope="col" className="w-[115px]">
                {t("table.type")}
              </th>
            )}

            <th scope="col" className="w-[120px]">
              {t("table.status")}
            </th>

            <th scope="col" className="w-[95px]">
              {t("table.findings")}
            </th>

            <th scope="col" className="w-[100px]">
              {t("table.risk")}
            </th>

            <th scope="col" className="w-[155px]">
              {t("table.startedAt")}
            </th>

            <th scope="col" className="w-[100px]">
              {t("table.actions")}
            </th>
          </tr>
        </thead>

        <tbody>
          {scans.map((scan) => {
            const startedAt = new Date(scan.startedAt);
            const hasValidDate = !Number.isNaN(startedAt.getTime());

            const formattedDate = hasValidDate ? format.dateTime(startedAt, "dateTime") : "—";

            return (
              <tr
                key={scan.id}
                className={selectedId === scan.id ? "row sel" : "row"}
                aria-selected={onSelect ? selectedId === scan.id : undefined}
                onClick={() => (onSelect ? onSelect(scan.id) : router.push(scanHref(scan)))}
              >
                <td className="font-semibold tabular-nums">#{scan.id}</td>

                <td className="max-w-[260px]">
                  <bdi dir="auto" className="block truncate" title={scan.target}>
                    {scan.target}
                  </bdi>
                </td>

                {showType && (
                  <td>
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <span className="text-primary-bright">
                        <Icon name={TYPE_ICON[scan.type]} />
                      </span>

                      {t(`types.${scan.type}`)}
                    </span>
                  </td>
                )}

                <td>
                  <StatusBadge status={scan.status} />
                </td>

                <td className="tabular-nums">{scan.findings === null ? "—" : format.number(scan.findings, "integer")}</td>

                <td>
                  <RiskValue score={scan.riskScore} />
                </td>

                <td className="text-muted-foreground text-xs whitespace-nowrap">{formattedDate}</td>

                <td>
                  <div className="flex items-center gap-2">
                    <Link
                      className="act border-primary/35 bg-primary/10 text-primary-bright duration-fast hover:bg-primary/20 focus-visible:ring-ring inline-grid size-8 flex-none place-items-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none"
                      href={scanHref(scan)}
                      aria-label={t("viewScan", { id: scan.id })}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Icon name="eye" />
                    </Link>

                    {scan.status === "Completed" && <ReportDownloadButton scanId={scan.id} />}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
