import { useFormatter, useTranslations } from "next-intl";
import type { CSSProperties } from "react";

import { Link } from "@/i18n/navigation";

import { SEVERITY_COLORS, SeverityBadge, severityBadgeVariants } from "@/components/shared/data-display/severity-badge";

import { SAMPLE_SEVERITY_COUNTS, SeverityDonut, SeverityLegend } from "@/components/shared/data-display/severity-donut";

import { StatusBadge } from "@/components/shared/data-display/status-badge";

import { Icon, type IconName } from "@/components/ui/icon";
import { buttonVariants } from "@/components/ui/button";

import type { Severity } from "@/features/scans/types/scan.types";

import { cn } from "@/lib/utils/cn";

import { DemoButton } from "./demo-button";

const TRUST_ITEMS = [
  { key: "owasp", icon: "shieldcheck" },
  { key: "ai", icon: "sparkle" },
  { key: "reports", icon: "file" },
] as const satisfies readonly {
  key: string;
  icon: IconName;
}[];

const SPARKLINE_VALUES = [22, 34, 28, 46, 40, 58, 50, 70] as const;

const SEVERITIES = Object.keys(SAMPLE_SEVERITY_COUNTS) as Severity[];

const RISK_SCORE = 8.9;

const SCAN_URL = "example.com";
const SCAN_ID = "#SC-012";
const VULNERABILITY_ENDPOINT = "GET /api/products?id=1";

const HERO_TILE_CLASS = cn(
  "flex min-w-0 items-center gap-3",
  "rounded-field border border-border",
  "bg-surface/70 px-3 py-2.5",
  "[&_.ico]:size-5",
  "[&_small]:block [&_small]:text-xs",
  "[&_small]:text-muted-foreground",
  "[&_b]:text-xl [&_b]:leading-none",
);

function HeroTrustIndicators() {
  const t = useTranslations("common.landing.hero");

  return (
    <ul
      aria-label={t("highlights")}
      className={cn(
        "mt-7 inline-flex max-w-full list-none overflow-hidden",
        "border-border rounded-xl border",
        "bg-surface/50 p-0",
        "max-sm:mt-5 max-sm:grid max-sm:w-full",
        "max-sm:grid-cols-3",
      )}
    >
      {TRUST_ITEMS.map((item) => (
        <li
          key={item.key}
          className={cn(
            "flex items-center gap-2.5",
            "border-border border-s",
            "py-2.5 ps-3.5 pe-4",
            "first:border-s-0",
            "max-sm:flex-col max-sm:gap-1.5",
            "max-sm:px-1.5 max-sm:text-center",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "grid size-8 flex-none place-items-center",
              "border-primary/25 rounded-lg border",
              "bg-primary/10 text-primary-bright",
              "max-sm:size-7",
              "[&_.ico]:size-4",
            )}
          >
            <Icon name={item.icon} />
          </span>

          <span
            className={cn(
              "[&_b]:block [&_b]:text-label",
              "[&_b]:leading-tight",
              "[&_small]:mt-0.5 [&_small]:block",
              "[&_small]:text-xs [&_small]:leading-tight",
              "[&_small]:text-muted-foreground",
              "max-sm:[&_b]:text-xs",
              "max-sm:[&_small]:text-[10px]",
            )}
          >
            <b>{t(`trust.${item.key}.title`)}</b>
            <small>{t(`trust.${item.key}.caption`)}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}

function HeroCopy() {
  const t = useTranslations("common.landing.hero");

  return (
    <div className="h2-copy relative z-10 min-w-0">
      <span
        className={cn(
          "inline-flex items-center gap-2",
          "rounded-pill border-border-strong border",
          "bg-primary/10",
          "py-1.5 ps-2.5 pe-3",
          "text-text-strong text-xs font-semibold",
          "max-sm:py-1 max-sm:ps-2 max-sm:pe-2.5",
        )}
      >
        <span aria-hidden="true" className={cn("size-2 rounded-full", "bg-primary-bright", "shadow-[0_0_0_3px_rgb(var(--primary-bright-rgb)/0.18)]")} />

        {t("badge")}
      </span>

      <h1
        className={cn(
          "mt-5 mb-4",
          "text-[clamp(40px,4vw,58px)]",
          "leading-[1.04] font-extrabold",
          "tracking-[-0.04em]",
          "max-shell:mb-3 max-shell:mt-4",
          "max-shell:text-[clamp(38px,6.4vw,54px)]",
          "max-sm:mt-3 max-sm:mb-3",
          "max-sm:text-[clamp(30px,8.4vw,39px)]",
          "max-sm:leading-[1.08]",
          "[&_em]:not-italic",
          "[&_em]:text-primary-bright",
        )}
      >
        {t.rich("title", {
          em: (chunks) => <em>{chunks}</em>,
        })}
      </h1>

      <p
        className={cn(
          "mb-7 max-w-[44ch]",
          "text-text-soft text-lg leading-relaxed",
          "max-shell:mb-5 max-shell:text-base",
          "max-sm:mb-5 max-sm:max-w-none",
          "max-sm:text-md max-sm:leading-relaxed",
        )}
      >
        {t("lead")}
      </p>

      <div className="flex flex-wrap items-center gap-3.5 max-sm:flex-nowrap">
        <Link
          href="/login"
          className={cn(
            buttonVariants({ variant: "primary" }),
            "group rounded-field h-13.5 px-7",
            "text-base font-semibold",
            "shadow-sm transition-all duration-200",
            "hover:shadow-brand hover:-translate-y-0.5",
            "max-sm:h-12.5 max-sm:min-w-0",
            "max-sm:flex-auto max-sm:px-4",
            "max-sm:text-md",
            "max-2xs:px-3",
          )}
        >
          {t("cta")}

          <Icon name="arrowR" className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        </Link>

        <DemoButton />
      </div>

      <HeroTrustIndicators />
    </div>
  );
}

function HeroRiskTile() {
  const t = useTranslations("common.landing.hero");
  const format = useFormatter();

  return (
    <div className={cn(HERO_TILE_CLASS, "justify-between")}>
      <div className="flex min-w-0 items-center gap-2.5">
        <span aria-hidden="true" className="bg-primary/10 text-primary-bright grid size-9 flex-none place-items-center rounded-lg">
          <Icon name="shieldcheck" />
        </span>

        <div className="min-w-0">
          <small>{t("riskScore")}</small>

          <div className="mt-1 flex items-baseline gap-1">
            <b className="text-primary-bright">{format.number(RISK_SCORE, "score")}</b>

            <small>{t("outOf")}</small>
          </div>
        </div>
      </div>

      <span className={severityBadgeVariants({ severity: "High" })}>{t("highRisk")}</span>
    </div>
  );
}

function HeroSparkline() {
  const t = useTranslations("common.landing.hero");

  return (
    <div className={cn("flex min-w-0 flex-col justify-between", "rounded-field border-border border", "bg-surface/70 px-3 py-2.5")}>
      <span className="text-muted-foreground text-xs">{t("riskScore")}</span>

      <div
        aria-hidden="true"
        className={cn("hv-spark flex h-8 items-end gap-1", "[&_i]:flex-1 [&_i]:rounded-t-[3px]", "[&_i]:bg-linear-to-t", "[&_i]:from-primary-deep [&_i]:to-primary-bright")}
      >
        {SPARKLINE_VALUES.map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}

function HeroDashboardHeader() {
  const t = useTranslations("common.landing.hero");

  return (
    <div className="border-border flex items-center gap-2.5 border-b pb-3">
      <span aria-hidden="true" className="[&_i]:bg-border-strong [&_i:first-child]:bg-primary-bright flex flex-none gap-1.5 [&_i]:size-2 [&_i]:rounded-full">
        <i />
        <i />
        <i />
      </span>

      <span
        dir="ltr"
        className={cn(
          "inline-flex min-w-0 flex-1 items-center gap-1.5",
          "border-border rounded-md border",
          "bg-surface-inset px-2.5 py-1.5",
          "text-text-soft font-mono text-xs",
          "[&_.ico]:size-3",
          "[&_.ico]:text-success",
        )}
      >
        <Icon name="lock" />
        {SCAN_URL}
      </span>

      <StatusBadge status="Completed" />
    </div>
  );
}

function HeroSeverityOverview() {
  return (
    <div className={cn("flex items-center justify-center gap-5", "px-1 py-5", "max-2xs:gap-3", "[&_.legend]:min-w-35", "max-2xs:[&_.legend]:min-w-0")}>
      <SeverityDonut counts={SAMPLE_SEVERITY_COUNTS} size={142} />

      <SeverityLegend counts={SAMPLE_SEVERITY_COUNTS} />
    </div>
  );
}

function HeroDashboardSummary() {
  return (
    <div className="grid grid-cols-[1.2fr_0.8fr] gap-2.5">
      <HeroRiskTile />
      <HeroSparkline />
    </div>
  );
}

function HeroFloatingVulnerability() {
  const tv = useTranslations("vulnerabilities.types");

  return (
    <div
      className={cn(
        "absolute -start-5 -bottom-8 z-20",
        "flex w-[min(82%,340px)] items-center gap-3",
        "border-primary-bright/40 rounded-xl border",
        "bg-surface-raised/95 px-3.5 py-3",
        "shadow-xl backdrop-blur-xl",
        "max-2xs:-start-1",
      )}
    >
      <span aria-hidden="true" className={cn("grid size-10 flex-none place-items-center", "bg-primary/15 rounded-lg", "text-primary-bright")}>
        <Icon name="shield" />
      </span>

      <div className="min-w-0 flex-1">
        <b className="block truncate text-sm font-semibold">{tv("SQL_INJECTION")}</b>

        <small dir="ltr" className="mono text-muted-foreground mt-1 block overflow-hidden text-caption text-ellipsis whitespace-nowrap">
          {VULNERABILITY_ENDPOINT}
        </small>
      </div>

      <SeverityBadge severity="Critical" />
    </div>
  );
}

function HeroAIFixIndicator() {
  const t = useTranslations("common.landing.hero");

  return (
    <div
      className={cn(
        "absolute -end-3 -top-4 z-20",
        "inline-flex items-center gap-2",
        "rounded-pill border-success/35 border",
        "bg-surface-raised px-3.5 py-2",
        "text-success-text text-xs font-semibold",
        "shadow-lg",
        "[&_.ico]:size-4",
      )}
    >
      <span aria-hidden="true" className="bg-success/15 grid size-6 place-items-center rounded-full">
        <Icon name="sparkle" />
      </span>

      {t("aiFix")}
    </div>
  );
}

function HeroDesktopVisualization() {
  return (
    <div className="hv-desk max-shell:hidden relative grid place-items-center px-3 pt-8 pb-12">
      <div
        className={cn(
          "hv-card relative w-full max-w-150",
          "rounded-2xl",
          "bg-[linear-gradient(155deg,var(--surface-raised),var(--surface-inset))]",
          "p-4",
          "shadow-xl",
        )}
      >
        <HeroDashboardHeader />

        <HeroSeverityOverview />

        <HeroDashboardSummary />
      </div>

      <HeroFloatingVulnerability />

      <HeroAIFixIndicator />
    </div>
  );
}

function HeroMobileVisualization() {
  const t = useTranslations("common.landing.hero");
  const ts = useTranslations("common.severity");
  const format = useFormatter();

  const ringStyle = {
    "--s": RISK_SCORE,
  } as CSSProperties;

  return (
    <div className="max-shell:block hidden">
      <div
        className={cn(
          "flex items-center gap-3.5",
          "rounded-xl",
          "bg-[linear-gradient(155deg,var(--surface-raised),var(--surface-inset))]",
          "p-3.5 shadow-lg",
          "max-2xs:gap-2.5 max-2xs:p-2.5",
        )}
      >
        <div
          role="img"
          aria-label={`${t("riskScore")}: ${format.number(RISK_SCORE, "score")} ${t("outOf")}`}
          className={cn(
            "grid size-20 flex-none place-items-center",
            "rounded-full text-center",
            "bg-[radial-gradient(circle,var(--surface-inset)_63%,transparent_64%),conic-gradient(var(--primary-bright)_calc(var(--s)*10%),rgb(var(--primary-rgb)/0.18)_0)]",
            "shadow-brand",
            "max-2xs:size-17",
            "[&_b]:block [&_b]:text-[1.375rem]",
            "[&_b]:text-primary-bright [&_b]:leading-none",
            "[&_small]:text-caption",
            "[&_small]:text-muted-foreground",
          )}
          style={ringStyle}
        >
          <div>
            <b>{format.number(RISK_SCORE, "score")}</b>
            <small> {t("outOf")}</small>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex min-w-0 items-baseline gap-2">
            <b dir="ltr" className="flex-none text-sm">
              {SCAN_ID}
            </b>

            <span dir="ltr" className="text-muted-foreground min-w-0 overflow-hidden text-xs text-ellipsis whitespace-nowrap">
              {SCAN_URL}
            </span>
          </div>

          <div aria-hidden="true" className={cn("flex h-2 gap-0.5 overflow-hidden rounded-sm", "[&_i]:block [&_i]:min-w-1")}>
            {SEVERITIES.map((severity) => (
              <i
                key={severity}
                style={{
                  flex: SAMPLE_SEVERITY_COUNTS[severity],
                  backgroundColor: SEVERITY_COLORS[severity],
                }}
              />
            ))}
          </div>

          <div
            className={cn(
              "flex flex-wrap gap-x-3 gap-y-1",
              "text-muted-foreground text-xs",
              "[&>span]:inline-flex [&>span]:items-center",
              "[&>span]:gap-1.25 [&>span]:whitespace-nowrap",
              "[&_b]:text-foreground",
            )}
          >
            {SEVERITIES.slice(0, 4).map((severity) => (
              <span key={severity}>
                <span
                  aria-hidden="true"
                  className="size-2.5 flex-none rounded-[3px]"
                  style={{
                    backgroundColor: SEVERITY_COLORS[severity],
                  }}
                />

                <b className="tabular-nums">{format.number(SAMPLE_SEVERITY_COUNTS[severity], "integer")}</b>

                {ts(severity)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className={cn(
        "relative isolate grid",
        "grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]",
        "items-center gap-11",
        "2xl:gap-16",
        "pt-12 pb-10",
        "before:pointer-events-none",
        "before:absolute before:-inset-x-10",
        "before:-top-17.5 before:bottom-0",
        "before:-z-10",
        "before:bg-[radial-gradient(560px_360px_at_86%_22%,rgb(var(--primary-rgb)/0.20),transparent_70%),radial-gradient(420px_280px_at_0_0,rgb(var(--primary-rgb)/0.08),transparent_70%)]",
        "before:content-['']",
        "after:pointer-events-none",
        "after:absolute after:-inset-x-10",
        "after:-top-10 after:bottom-0",
        "after:-z-10",
        "after:bg-[radial-gradient(rgb(var(--overlay-rgb)/0.07)_1px,transparent_1.2px)]",
        "after:bg-size-[24px_24px]",
        "after:mask-[linear-gradient(180deg,#000,transparent_78%)]",
        "after:content-['']",
        "max-shell:grid-cols-[minmax(0,1fr)]",
        "max-shell:gap-7",
        "max-shell:pb-6 max-shell:pt-6",
        "max-sm:gap-5",
        "max-sm:pt-4 max-sm:pb-5",
      )}
    >
      <HeroCopy />

      <div className="relative min-w-0">
        <HeroDesktopVisualization />
        <HeroMobileVisualization />
      </div>
    </section>
  );
}
