"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/ui/icon";
import { Input, fieldVariants } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { alertVariants } from "@/components/ui/alert";

import { useValidationMessage } from "@/hooks/use-validation-message";
import { cn } from "@/lib/utils/cn";

import type { NewScanFormValues } from "../../schemas/new-scan.schema";

import { StepHeader } from "./step-header";

/* -------------------------------------------------------------------------- */
/*                                   Config                                   */
/* -------------------------------------------------------------------------- */

const SAFETY = ["domain", "destructive", "limits", "internal"] as const;

const RATE_OPTIONS = ["5", "10", "25"] as const;
const DEPTH_OPTIONS = ["2", "3", "5"] as const;

/* -------------------------------------------------------------------------- */
/*                                   Styles                                   */
/* -------------------------------------------------------------------------- */

const STYLES = {
  container: "flex min-h-full flex-col",

  section: "mt-5",

  sectionHeader: "mb-3 flex items-center gap-2 text-sm font-semibold text-foreground",

  sectionIcon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-inset text-muted-foreground",

  card: "rounded-xl border border-border bg-surface p-4",

  fieldLabel: "mb-2 block text-sm font-medium text-foreground",

  fieldWrapper: fieldVariants(),

  safetyList: "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2",

  safetyItem: ["flex items-start gap-3 rounded-lg", "border border-border/70 bg-surface px-3.5 py-3", "text-sm leading-relaxed text-muted-foreground"].join(" "),

  safetyIcon: ["flex size-5 shrink-0 items-center justify-center", "rounded-full bg-primary/10 text-primary"].join(" "),

  credentials: "grid grid-cols-1 gap-3 sm:grid-cols-2",

  authorization: ["mt-5 flex items-start gap-3 rounded-xl", "border border-border bg-surface p-4", "transition-colors"].join(" "),

  error: "mt-2 flex items-start gap-2 text-sm text-danger-text",

  actions: [
    "mt-auto flex items-center justify-between gap-3 pt-7",
    "max-sm:sticky",
    "max-sm:bottom-[calc(78px+env(safe-area-inset-bottom,0px))]",
    "max-sm:z-20",
    "max-sm:-mx-0.5",
    "max-sm:bg-[linear-gradient(180deg,transparent,var(--surface)_28%)]",
    "max-sm:pt-[18px]",
    "max-sm:[&>button]:flex-1",
  ].join(" "),
} as const;

/* -------------------------------------------------------------------------- */
/*                              Section Header                               */
/* -------------------------------------------------------------------------- */

function SectionHeader({ icon, title }: { icon: "settings" | "shieldcheck" | "lock" | "check"; title: string }) {
  return (
    <div className={STYLES.sectionHeader}>
      <span className={STYLES.sectionIcon}>
        <Icon name={icon} aria-hidden="true" />
      </span>

      <h3>{title}</h3>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Scan Parameters                              */
/* -------------------------------------------------------------------------- */

function ScanParameters() {
  const t = useTranslations("scans.wizard.config");

  const { register } = useFormContext<NewScanFormValues>();

  return (
    <section className={STYLES.section}>
      <SectionHeader icon="settings" title={t("title")} />

      <div className={STYLES.card}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label className={STYLES.fieldLabel} htmlFor="rate">
              {t("rate")}
            </label>

            <div className={STYLES.fieldWrapper}>
              <Select id="rate" {...register("rate")}>
                {RATE_OPTIONS.map((count) => (
                  <option key={count} value={count}>
                    {t("rateOption", {
                      count: Number(count),
                    })}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="min-w-0">
            <label className={STYLES.fieldLabel} htmlFor="depth">
              {t("depth")}
            </label>

            <div className={STYLES.fieldWrapper}>
              <Select id="depth" {...register("depth")}>
                {DEPTH_OPTIONS.map((count) => (
                  <option key={count} value={count}>
                    {t("depthOption", {
                      count: Number(count),
                    })}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Safety Guidelines                            */
/* -------------------------------------------------------------------------- */

function SafetyGuidelines() {
  const t = useTranslations("scans.wizard.config");

  return (
    <section className={STYLES.section}>
      <SectionHeader icon="shieldcheck" title={t("safetyTitle")} />

      <div className={STYLES.safetyList}>
        {SAFETY.map((item) => (
          <div key={item} className={STYLES.safetyItem}>
            <span className={STYLES.safetyIcon}>
              <Icon name="check" className="size-3" aria-hidden="true" />
            </span>

            <span>{t(`safety.${item}`)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Authentication                               */
/* -------------------------------------------------------------------------- */

function AuthenticationFields() {
  const t = useTranslations("scans.wizard.config");

  const { register } = useFormContext<NewScanFormValues>();

  return (
    <section className={STYLES.section}>
      <SectionHeader icon="lock" title={t("credentials")} />

      <div className={STYLES.card}>
        <div className={STYLES.credentials}>
          <div className="min-w-0">
            <label className={STYLES.fieldLabel} htmlFor="scan-username">
              {t("username")}
            </label>

            <Input id="scan-username" leading={<Icon name="user" aria-hidden="true" />} placeholder={t("usernamePlaceholder")} autoComplete="off" {...register("username")} />
          </div>

          <div className="min-w-0">
            <label className={STYLES.fieldLabel} htmlFor="scan-password">
              {t("password")}
            </label>

            <Input
              id="scan-password"
              leading={<Icon name="lock" aria-hidden="true" />}
              type="password"
              placeholder={t("passwordPlaceholder")}
              autoComplete="off"
              {...register("password")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Authorization                               */
/* -------------------------------------------------------------------------- */

function ScanAuthorization() {
  const t = useTranslations("scans.wizard.config");

  const validationMessage = useValidationMessage();

  const {
    register,
    formState: { errors },
  } = useFormContext<NewScanFormValues>();

  const error = validationMessage(errors.authorized?.message);

  return (
    <section className={STYLES.section}>
      <label className={cn(alertVariants(), STYLES.authorization, "cursor-pointer", error && "border-border-danger")}>
        <Checkbox aria-describedby={error ? "authz-error" : undefined} aria-invalid={!!error} {...register("authorized")} />

        <span className="min-w-0 flex-1">
          <span className="text-foreground block text-sm font-semibold">{t("authorize")}</span>
        </span>
      </label>

      {error && (
        <div className={STYLES.error} id="authz-error" role="alert">
          <Icon name="alert" className="mt-0.5 shrink-0" aria-hidden="true" />

          <span>{error}</span>
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Action Footer                               */
/* -------------------------------------------------------------------------- */

interface Props {
  onBack: () => void;
  onNext: () => void;
}

function ConfigActions({ onBack, onNext }: Props) {
  const t = useTranslations("scans.wizard.config");
  const tc = useTranslations("common");

  return (
    <div className={STYLES.actions}>
      <Button variant="outline" onClick={onBack}>
        <Icon name="arrowL" aria-hidden="true" />

        {tc("actions.back")}
      </Button>

      <Button variant="primary" className="min-w-0 flex-1" onClick={onNext}>
        {t("review")}

        <Icon name="arrowR" aria-hidden="true" />
      </Button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Config Step                                  */
/* -------------------------------------------------------------------------- */

export function ScanConfigStep({ onBack, onNext }: Props) {
  const t = useTranslations("scans.wizard.config");

  const { watch } = useFormContext<NewScanFormValues>();

  const url = watch("url");
  const authScan = watch("options.auth");

  return (
    <div className={STYLES.container}>
      <StepHeader icon="sliders" title={t("title")} description={t("description", { url })} />

      <ScanParameters />

      <SafetyGuidelines />

      {authScan && <AuthenticationFields />}

      <ScanAuthorization />

      <ConfigActions onBack={onBack} onNext={onNext} />
    </div>
  );
}
