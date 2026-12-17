"use client";

import { useFormatter, useTranslations } from "next-intl";
import { toast } from "sonner";

import { ErrorState } from "@/components/shared/feedback/error-state";
import { LoadingState } from "@/components/shared/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { iconButtonVariants } from "@/components/ui/icon-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { useVulnerabilities } from "@/features/vulnerabilities/hooks/use-vulnerabilities";

import { Link } from "@/i18n/navigation";

import { ResultsSummary } from "./results-summary";
import { AiAnalysisTab, AttackSurfaceTab, EndpointsTab, FindingsTab, RecommendationsTab } from "./results-tabs-content";


const TABS = [
  { value: "vulns", icon: "shieldcheck", countKey: "vulnerabilities" },
  { value: "eps", icon: "layers", countKey: "endpoints" },
  { value: "surface", icon: "sitemap" },
  { value: "ai", icon: "sparkle" },
  { value: "rec", icon: "bulb" },
] as const satisfies {
  value: string;
  icon: IconName;
  countKey?: string;
}[];

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface ResultsViewProps {
  scanId: string;
}

// -----------------------------------------------------------------------------
// Main Component
// -----------------------------------------------------------------------------

export function ResultsView({ scanId }: ResultsViewProps) {
  const t = useTranslations("scans.results");
  const tc = useTranslations("common");
  const tn = useTranslations("navigation.breadcrumbs");
  const ts = useTranslations("scans");
  const format = useFormatter();

  const { data, isPending, isError, refetch } = useVulnerabilities();

  if (isPending) {
    return <LoadingState variant="detail" />;
  }

  if (isError || !data) {
    return <ErrorState title={t("loadError.title")} description={t("loadError.description")} action={<Button onClick={() => void refetch()}>{tc("actions.tryAgain")}</Button>} />;
  }

  const counts = {
    vulnerabilities: data.length,
    endpoints: 8,
  };

  const handleRescan = () => {
    toast.success(t("rescanQueued"));
  };

  const handleDownload = () => {
    toast.success(ts("reportDownloaded"));
  };

  const handleShare = () => {
    toast(t("shareToast"));
  };

  return (
    <div className="flex flex-col gap-4">
      <ResultsToolbar scanId={scanId} onRescan={handleRescan} onDownload={handleDownload} onShare={handleShare} />

      <ResultsSummary scanId={scanId} />

      <ResultsTabs counts={counts} findings={data} />
    </div>
  );
}

// -----------------------------------------------------------------------------
// Toolbar
// -----------------------------------------------------------------------------

interface ResultsToolbarProps {
  scanId: string;
  onRescan: () => void;
  onDownload: () => void;
  onShare: () => void;
}

function ResultsToolbar({ scanId, onRescan, onDownload, onShare }: ResultsToolbarProps) {
  const t = useTranslations("scans.results");
  const ts = useTranslations("scans");
  const tn = useTranslations("navigation.breadcrumbs");

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav className="flex flex-wrap items-center gap-2.5" aria-label={tn("label")}>
        <Link className={iconButtonVariants({ tone: "danger" })} href="/scans/history" aria-label={ts("progress.backToHistory")}>
          <Icon name="arrowL" />
        </Link>

        <Link href="/scans/history" className="text-muted-foreground">
          {t("breadcrumb.history")}
        </Link>

        <Icon name="chevR" aria-hidden="true" />

        <span>#{scanId}</span>

        <Icon name="chevR" aria-hidden="true" />

        <b aria-current="page">{t("breadcrumb.results")}</b>
      </nav>

      <div className="flex flex-wrap gap-2.5">
        <Button size="sm" asChild>
          <Link href={`/compare?a=${encodeURIComponent(scanId)}`}>
            <Icon name="swap" />
            {t("compare")}
          </Link>
        </Button>

        <Button size="sm" onClick={onRescan}>
          <Icon name="refresh" />
          {t("rescan")}
        </Button>

        <Button size="sm" onClick={onDownload}>
          <Icon name="download" />
          {t("download")}
        </Button>

        <Button size="sm" onClick={onShare}>
          <Icon name="share" />
          {t("share")}
        </Button>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Tabs
// -----------------------------------------------------------------------------

interface ResultsTabsProps {
  counts: {
    vulnerabilities: number;
    endpoints: number;
  };
  findings: NonNullable<ReturnType<typeof useVulnerabilities>["data"]>;
}

function ResultsTabs({ counts, findings }: ResultsTabsProps) {
  const t = useTranslations("scans.results");
  const format = useFormatter();

  return (
    <Tabs defaultValue="vulns">
      <TabsList aria-label={t("sections")}>
        {TABS.map((tab) => {
          const count = "countKey" in tab ? counts[tab.countKey] : undefined;

          return (
            <TabsTrigger key={tab.value} value={tab.value}>
              <Icon name={tab.icon} />

              {count !== undefined
                ? t(`tabs.${tab.value}`, {
                    count: format.number(count, "integer"),
                  })
                : t(`tabs.${tab.value}`)}
            </TabsTrigger>
          );
        })}
      </TabsList>

      <TabsContent value="vulns">
        <FindingsTab findings={findings} />
      </TabsContent>

      <TabsContent value="eps">
        <EndpointsTab />
      </TabsContent>

      <TabsContent value="surface">
        <AttackSurfaceTab />
      </TabsContent>

      <TabsContent value="ai">
        <AiAnalysisTab />
      </TabsContent>

      <TabsContent value="rec">
        <RecommendationsTab />
      </TabsContent>
    </Tabs>
  );
}
