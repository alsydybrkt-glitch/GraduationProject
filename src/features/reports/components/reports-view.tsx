"use client";

import { useFormatter, useTranslations } from "next-intl";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";

import { RiskValue } from "@/components/shared/data-display/risk-score";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";

import { Button, buttonVariants } from "@/components/ui/button";
import { cardHeaderVariants, cardVariants } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

import { useScans } from "@/features/scans/hooks/use-scans";

import { cn } from "@/lib/utils/cn";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface ReportCardProps {
  id: string;
  target: string;
  riskScore: number | null;
  startedAt: string;
  findings: number;
}

// -----------------------------------------------------------------------------
// Main Component
// -----------------------------------------------------------------------------

export function ReportsView() {
  const t = useTranslations("reports");
  const tc = useTranslations("common");
  const format = useFormatter();

  const { data, isPending, isError, refetch } = useScans();

  if (isPending) {
    return <LoadingState variant="cards" />;
  }

  if (isError || !data) {
    return <ErrorState title={t("error.title")} description={t("error.description")} action={<Button onClick={() => void refetch()}>{tc("actions.tryAgain")}</Button>} />;
  }

  const completedScans = data.filter((scan) => scan.status === "Completed");

  return (
    <section className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="file" />
          {t("title", {
            count: format.number(completedScans.length, "integer"),
          })}
        </h3>
      </div>

      <ResponsiveGrid columns={{ base: 1, md: 2, wide: 3 }}>
        {completedScans.map((scan) => (
          <ReportCard key={scan.id} id={scan.id} target={scan.target} riskScore={scan.riskScore} startedAt={scan.startedAt} findings={scan.findings ?? 0} />
        ))}
      </ResponsiveGrid>
    </section>
  );
}

function ReportCard({ id, target, riskScore, startedAt, findings }: ReportCardProps) {
  const t = useTranslations("reports");
  const format = useFormatter();

  const handleDownload = () => {
    toast.success(t("downloaded"));
  };

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col gap-3",
        "rounded-field border-border bg-surface-inset border",
        "p-3.5 transition-colors duration-200",
        "hover:border-primary/30",
        "max-sm:gap-2.5 max-sm:p-2.5",
      )}
    >
      <ReportCardHeader id={id} riskScore={riskScore} />

      <div className="min-w-0">
        <p className={cn("text-sm leading-relaxed font-medium break-words", "text-foreground")}>{target}</p>
      </div>

      <ReportMetadata startedAt={startedAt} findings={findings} />

      <ReportActions id={id} onDownload={handleDownload} />
    </article>
  );
}

// -----------------------------------------------------------------------------
// Report Card Header
// -----------------------------------------------------------------------------

function ReportCardHeader({ id, riskScore }: { id: string; riskScore: number | null }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-foreground font-semibold tabular-nums">#{id}</span>

      <RiskValue score={riskScore} />
    </div>
  );
}

// -----------------------------------------------------------------------------
// Report Metadata
// -----------------------------------------------------------------------------

function ReportMetadata({ startedAt, findings }: { startedAt: string; findings: number }) {
  const t = useTranslations("reports");
  const format = useFormatter();

  return (
    <div className="border-border text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t pt-2.5 text-xs">
      <span className="inline-flex items-center gap-1.5">
        <Icon name="calendar" size="sm" />
        {format.dateTime(new Date(startedAt), "date")}
      </span>

      <span className="inline-flex items-center gap-1.5">
        <Icon name="shield" size="sm" />
        {t("meta", {
          date: "",
          findings: format.number(findings, "integer"),
        })}
      </span>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Report Actions
// -----------------------------------------------------------------------------

function ReportActions({ id, onDownload }: { id: string; onDownload: () => void }) {
  const t = useTranslations("reports");

  return (
    <div className="mt-auto flex gap-2 pt-1">
      <Link
        className={cn(
          buttonVariants({
            variant: "outline",
            size: "sm",
          }),
          "min-w-0 flex-1",
        )}
        href={`/scans/${encodeURIComponent(id)}/results`}
      >
        <Icon name="eye" />
        {t("open")}
      </Link>

      <Button className="min-w-0 flex-1" variant="primary" size="sm" onClick={onDownload}>
        <Icon name="download" />
        {t("pdf")}
      </Button>
    </div>
  );
}
