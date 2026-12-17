"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

import type { NewScanFormValues } from "../../schemas/new-scan.schema";

import { StepHeader } from "./step-header";

interface Props {
  onBack: () => void;
  onStart: () => void;
  starting: boolean;
}

type ReviewRow = {
  label: string;
  value: string;
};

function ReviewSection({ title, icon, rows }: { title: string; icon: "globe" | "settings" | "sliders"; rows: ReviewRow[] }) {
  return (
    <section className="border-border bg-surface overflow-hidden rounded-xl border">
      <div className="border-border/70 bg-surface-inset/50 flex items-center gap-2.5 border-b px-4 py-3">
        <Icon name={icon} className="text-muted-foreground size-4" />

        <h3 className="text-foreground text-sm font-semibold">{title}</h3>
      </div>

      <div className="divide-border/60 divide-y px-4">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex items-start justify-between gap-4 py-3">
            <span className="text-muted-foreground shrink-0 text-sm">{label}</span>

            <span className="text-foreground min-w-0 text-end text-sm font-medium [overflow-wrap:anywhere] break-words">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReviewStatus({ enabled, label }: { enabled: boolean; label: string }) {
  return (
    <div className="border-border/70 bg-surface flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3">
      <span className="text-foreground text-sm">{label}</span>

      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
          enabled ? "bg-success/10 text-success" : "bg-surface-inset text-muted-foreground",
        )}
      >
        <Icon name={enabled ? "check" : "minus"} className="size-3" aria-hidden="true" />

        {enabled ? "Enabled" : "Disabled"}
      </span>
    </div>
  );
}

export function ScanReviewStep({ onBack, onStart, starting }: Props) {
  const t = useTranslations("scans.wizard");
  const tc = useTranslations("common");

  const { getValues } = useFormContext<NewScanFormValues>();

  const v = getValues();

  const onOff = (value: boolean) => (value ? t("review.on") : t("review.off"));

  const targetRows: ReviewRow[] = [
    {
      label: t("review.rows.target"),
      value: v.url,
    },
    {
      label: t("review.rows.authorization"),
      value: t("review.confirmed"),
    },
  ];

  const configurationRows: ReviewRow[] = [
    {
      label: t("review.rows.type"),
      value: t(`review.typeLabel.${v.type}`),
    },
    {
      label: t("review.rows.rate"),
      value: t("config.rateOption", { count: v.rate }),
    },
    {
      label: t("review.rows.depth"),
      value: t("config.depthOption", { count: v.depth }),
    },
  ];

  const options = [
    {
      label: t("review.rows.owasp"),
      enabled: v.options.owasp,
    },
    {
      label: t("review.rows.sub"),
      enabled: v.options.sub,
    },
    {
      label: t("review.rows.ai"),
      enabled: v.options.ai,
    },
    {
      label: t("review.rows.auth"),
      enabled: v.options.auth,
    },
  ];

  return (
    <>
      <StepHeader icon="shieldcheck" title={t("review.title")} description={t("review.description")} />

      <div className="mt-5 flex flex-col gap-4">
        <ReviewSection title={t("review.rows.target")} icon="globe" rows={targetRows} />

        <ReviewSection title={t("review.rows.type")} icon="settings" rows={configurationRows} />

        <section className="border-border bg-surface rounded-xl border p-4">
          <div className="mb-3 flex items-center gap-2.5">
            <Icon name="sliders" className="text-muted-foreground size-4" />

            <h3 className="text-foreground text-sm font-semibold">{t("review.rows.owasp")}</h3>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {options.map((option) => (
              <ReviewStatus key={option.label} label={option.label} enabled={option.enabled} />
            ))}
          </div>
        </section>
      </div>

      <div
        className={cn(
          "mt-7 flex items-center justify-between gap-3",
          "max-sm:sticky",
          "max-sm:bottom-[calc(78px+env(safe-area-inset-bottom,0px))]",
          "max-sm:z-20",
          "max-sm:-mx-0.5",
          "max-sm:bg-[linear-gradient(180deg,transparent,var(--surface)_28%)]",
          "max-sm:pt-[18px]",
          "max-sm:[&>button]:flex-1",
        )}
      >
        <Button variant="outline" onClick={onBack} disabled={starting}>
          <Icon name="arrowL" aria-hidden="true" />

          {tc("actions.back")}
        </Button>

        <Button className="min-w-0 flex-1" variant="primary" onClick={onStart} loading={starting} disabled={starting}>
          <Icon name="play" aria-hidden="true" />

          {t("review.start")}
        </Button>
      </div>
    </>
  );
}
