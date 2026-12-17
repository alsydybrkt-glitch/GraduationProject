"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { useValidationMessage } from "@/hooks/use-validation-message";
import { Switch } from "@/components/ui/switch";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import type { NewScanFormValues } from "../../schemas/new-scan.schema";
import type { ScanTypeKey } from "../../types/scan.types";
import { toast } from "sonner";

import { StepHeader } from "./step-header";
import { cn } from "@/lib/utils/cn";

const TYPES: { key: ScanTypeKey; icon: IconName }[] = [
  { key: "quick", icon: "bolt" },
  { key: "standard", icon: "layers" },
  { key: "deep", icon: "shield" },
];

const OPTIONS: { key: keyof NewScanFormValues["options"]; icon: IconName }[] = [
  { key: "owasp", icon: "bug" },
  { key: "sub", icon: "sitemap" },
  { key: "ai", icon: "robot" },
  { key: "auth", icon: "gear" },
];

export function ScanSetupStep({ onNext }: { onNext: () => void }) {
  const t = useTranslations("scans.wizard.setup");
  const validationMessage = useValidationMessage();
  const { register, watch, formState } = useFormContext<NewScanFormValues>();
  const type = watch("type");
  const error = validationMessage(formState.errors.url?.message);

  return (
    <>
      <StepHeader icon="target" title={t("title")} description={t("description")} />
      <label className="lbl mb-2 block font-semibold" htmlFor="url">
        {t("targetLabel")} <span className="text-primary-bright">*</span>
      </label>
      <Input
        id="url"
        leading={<Icon name="link" />}
        placeholder="https://example.com"
        autoComplete="off"
        inputMode="url"
        invalid={Boolean(error)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "url-error" : undefined}
        {...register("url")}
      />
      {error ? (
        <div className="help-err text-danger-text mt-2 flex items-center gap-2 text-sm" id="url-error" role="alert">
          <Icon name="alert" />
          {error}
        </div>
      ) : null}

      <fieldset className="types mt-5 min-w-0 border-0 p-0">
        <legend className="lbl mb-2 block font-semibold">{t("scanType")}</legend>
        <ResponsiveGrid columns={{ base: 1, xs: 2, sm: 3 }}>
          {TYPES.map((scanType) => (
            <label key={scanType.key} className="type relative block cursor-pointer">
              <input type="radio" value={scanType.key} checked={type === scanType.key} className="peer sr-only" {...register("type")} />
              <span className="rounded-card border-border bg-surface-inset text-foreground peer-checked:border-primary-bright peer-checked:bg-primary/10 peer-focus-visible:outline-ring relative flex h-full flex-col gap-1.5 border p-4 text-start peer-checked:shadow-[0_0_24px_-8px_var(--glow)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 max-sm:p-3">
                <span className="text-primary-bright [&_.ico]:size-7.5">
                  <Icon name={scanType.icon} />
                </span>
                <b className="text-base">{t(`types.${scanType.key}.title`)}</b>
                <span className="text-muted-foreground text-sm">{t(`types.${scanType.key}.description`)}</span>
                <span className="tm text-muted-foreground mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-[9px] bg-[rgb(var(--overlay-rgb)/0.06)] px-2.5 py-1.5 text-[12.5px]">
                  <Icon name="clock" />~ {t(`types.${scanType.key}.time`)}
                </span>
              </span>
              <span className="bg-primary absolute inset-e-3 top-3 grid size-5.5 place-items-center rounded-full opacity-0 transition-opacity peer-checked:opacity-100 [&_.ico]:size-[13px] [&_.ico]:[stroke-width:3]">
                <Icon name="check" />
              </span>
            </label>
          ))}
        </ResponsiveGrid>
      </fieldset>

      <div className="lbl mt-5 mb-2 block font-semibold">{t("scanOptions")}</div>
      <div className="opts grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3 max-sm:gap-2">
        {OPTIONS.map((o) => (
          <label
            className="opt rounded-field border-border bg-surface-inset [&>.ico]:text-primary-bright [&_small]:text-muted-foreground flex items-center gap-3 border px-3.5 py-3 max-sm:p-2.5 [&_b]:block [&_div]:min-w-0 [&_div]:flex-1 [&>.ico]:size-7"
            key={o.key}
          >
            <Icon name={o.icon} />
            <div>
              <b>{t(`options.${o.key}.title`)}</b>
              <small>{t(`options.${o.key}.description`)}</small>
            </div>
            <Switch {...register(`options.${o.key}`)} aria-label={t(`options.${o.key}.title`)} />
          </label>
        ))}
      </div>

      <div
        className={cn(
          "btnrow wizcta mt-3.5 flex flex-wrap gap-3 max-sm:sticky max-sm:bottom-[calc(78px+env(safe-area-inset-bottom,0px))] max-sm:z-20 max-sm:-mx-0.5 max-sm:mt-3 max-sm:gap-2 max-sm:bg-[linear-gradient(180deg,transparent,var(--surface)_28%)] max-sm:pt-[18px] max-sm:[&_.btn]:min-w-0! max-sm:[&>.btn]:flex-[1_1_100%] max-sm:[&>div]:flex-[1_1_100%]",
          "mt-5.5 justify-between",
        )}
      >
        <Button onClick={() => toast(t("advancedToast"))}>
          <Icon name="sliders" /> {t("advanced")}
        </Button>
        <Button className="min-w-[220px] flex-1" variant="primary" onClick={onNext}>
          <Icon name="play" /> {t("continue")} <Icon name="arrowR" />
        </Button>
      </div>
    </>
  );
}
