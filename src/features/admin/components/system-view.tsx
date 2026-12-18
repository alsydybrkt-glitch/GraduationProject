"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import { Button } from "@/components/ui/button";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { fieldVariants } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { switchClass } from "@/components/ui/switch";
import { cn } from "@/lib/utils/cn";
import { useValidationMessage } from "@/hooks/use-validation-message";

import { useCheckRules, useSaveLimits, useSetMaintenance, useSystemState } from "../hooks/use-admin";

import { limitsSchema, type LimitsFormValues } from "../schemas/admin-dialog.schema";

import type { PlatformLimits, ServiceHealth } from "../types/admin.types";

import { ServicePill } from "./admin-pills";
import { AdminQuery } from "./admin-states";

/* -------------------------------------------------------------------------- */
/* Shared Styles                                                              */
/* -------------------------------------------------------------------------- */

const PANEL_CLASS = cn(cardVariants(), "min-w-0 p-3.5 sm:p-5");

const PANEL_HEADER_CLASS = cn(cardHeaderVariants(), "mb-3 flex flex-wrap items-center justify-between gap-3");

const PANEL_TITLE_CLASS = "flex min-w-0 items-center gap-2 text-base font-semibold text-text-strong";

/* -------------------------------------------------------------------------- */
/* Service Cards                                                              */
/* -------------------------------------------------------------------------- */

function ServiceCard({ service }: { service: ServiceHealth }) {
  const t = useTranslations("dashboard.admin");

  return (
    <article className={cn(PANEL_CLASS, "flex flex-col gap-3")}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h3 className="text-text-strong min-w-0 text-sm font-semibold sm:text-base">{t(`services.${service.key}.name`)}</h3>

        <ServicePill value={service.state} />
      </div>

      <div className="border-border/60 flex flex-col gap-1.5 border-t pt-3">
        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">{t(`services.${service.key}.line1`, service.values)}</p>

        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">{t(`services.${service.key}.line2`, service.values)}</p>
      </div>
    </article>
  );
}

function ServicesSection({ services }: { services: ServiceHealth[] }) {
  return (
    <ResponsiveGrid columns={{ base: 1, xs: 2, wide: 3 }}>
      {services.map((service) => (
        <ServiceCard key={service.key} service={service} />
      ))}
    </ResponsiveGrid>
  );
}

/* -------------------------------------------------------------------------- */
/* Maintenance                                                                */
/* -------------------------------------------------------------------------- */

type MaintenanceSectionProps = {
  enabled: boolean;
  loading: boolean;
  onToggle: () => void;
};

function MaintenanceSection({ enabled, loading, onToggle }: MaintenanceSectionProps) {
  const t = useTranslations("dashboard.admin.system");

  return (
    <section className={PANEL_CLASS}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="gear" className="text-primary-bright shrink-0" />
          {t("maintenance.title")}
        </h2>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-text-strong text-sm font-semibold">{enabled ? t("maintenance.on") : t("maintenance.off")}</p>

          <p className="text-muted-foreground mt-1 text-xs leading-relaxed sm:text-sm">{t("maintenance.description")}</p>
        </div>

        <input type="checkbox" role="switch" className={cn(switchClass, "shrink-0")} checked={enabled} disabled={loading} aria-label={t("maintenance.aria")} onChange={onToggle} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Rules                                                                      */
/* -------------------------------------------------------------------------- */

function RulesSection({ loading, onCheck }: { loading: boolean; onCheck: () => void }) {
  const t = useTranslations("dashboard.admin.system.rules");
  const format = useFormatter();

  const rulesDate = format.dateTime(new Date("2025-01-18T00:00:00Z"), "date");

  return (
    <section className={PANEL_CLASS}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="shield" className="text-primary-bright shrink-0" />
          {t("title")}
        </h2>
      </div>

      <div className="divide-border/60 divide-y">
        <InfoRow label={t("updated")} value={rulesDate} />

        <InfoRow label={t("checks")} value={t("checksValue")} />
      </div>

      <Button className="mt-4 w-full sm:w-auto" size="sm" loading={loading} disabled={loading} onClick={onCheck}>
        <Icon name="refresh" />
        {loading ? t("checking") : t("check")}
      </Button>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared Information Row                                                     */
/* -------------------------------------------------------------------------- */

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
      <span className="text-muted-foreground text-sm">{label}</span>

      <span className="text-text-strong min-w-0 text-end text-sm font-medium [overflow-wrap:anywhere]">{value}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Platform Limits                                                            */
/* -------------------------------------------------------------------------- */

const FIELDS: (keyof PlatformLimits)[] = ["concurrentScans", "requestsPerSecond", "retentionDays", "resetExpiryMinutes"];

function LimitsCard({ limits }: { limits: PlatformLimits }) {
  const t = useTranslations("dashboard.admin.system.limits");
  const tc = useTranslations("common.actions");

  const validation = useValidationMessage();
  const save = useSaveLimits();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<LimitsFormValues>({
    resolver: zodResolver(limitsSchema),
    defaultValues: limits,
  });

  // Keep form values synchronized with updated server data.
  useEffect(() => {
    reset(limits);
  }, [limits, reset]);

  const onSubmit = handleSubmit((values) => {
    if (save.isPending) return;

    save.mutate(values, {
      onSuccess: () => {
        toast.success(t("saved"));
      },
    });
  });

  return (
    <form className={PANEL_CLASS} noValidate onSubmit={onSubmit}>
      <div className={PANEL_HEADER_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>
          <Icon name="sliders" className="text-primary-bright shrink-0" />
          {t("title")}
        </h2>

        <span className="border-border bg-surface text-muted-foreground rounded-full border px-2.5 py-1 text-[11px] font-medium">{t("prototype")}</span>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((name) => {
          const error = errors[name];

          return (
            <div key={name} className="min-w-0">
              <label className="text-text-strong mb-2 block text-sm font-semibold" htmlFor={name}>
                {t(`fields.${name}`)}
              </label>

              <div
                className={fieldVariants({
                  invalid: !!error,
                })}
              >
                <input
                  id={name}
                  type="number"
                  inputMode="numeric"
                  className="w-full min-w-0"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${name}-error` : undefined}
                  {...register(name, {
                    valueAsNumber: true,
                  })}
                />
              </div>

              {error && (
                <p id={`${name}-error`} className="text-danger-text mt-2 flex items-start gap-2 text-xs leading-relaxed" role="alert">
                  <Icon name="alert" className="mt-0.5 shrink-0" />

                  {validation(error.message)}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="border-border/60 mt-5 flex flex-wrap items-center justify-end gap-2 border-t pt-4">
        <Button type="button" size="sm" variant="outline" disabled={!isDirty || save.isPending} onClick={() => reset(limits)}>
          {tc("reset")}
        </Button>

        <Button type="submit" size="sm" variant="primary" loading={save.isPending} disabled={!isDirty || save.isPending}>
          <Icon name="check" />
          {t("save")}
        </Button>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Maintenance Dialog                                                         */
/* -------------------------------------------------------------------------- */

type MaintenanceDialogProps = {
  open: boolean;
  enabled: boolean;
  loading: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

function MaintenanceDialog({ open, enabled, loading, onOpenChange, onConfirm }: MaintenanceDialogProps) {
  const t = useTranslations("dashboard.admin.system");

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!loading) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <DialogContent>
        <DialogTitle>{enabled ? t("maintenance.dialogOffTitle") : t("maintenance.dialogOnTitle")}</DialogTitle>

        <DialogDescription>{enabled ? t("maintenance.dialogOffBody") : t("maintenance.dialogOnBody")}</DialogDescription>

        <div className="flex flex-wrap justify-end gap-2.5 pt-2">
          <DialogClose asChild>
            <Button size="sm" variant="outline" disabled={loading}>
              {useTranslations("common.actions")("cancel")}
            </Button>
          </DialogClose>

          <Button size="sm" variant={enabled ? "primary" : "danger"} loading={loading} disabled={loading} onClick={onConfirm}>
            {enabled ? t("maintenance.turnOff") : t("maintenance.turnOn")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Main View                                                                  */
/* -------------------------------------------------------------------------- */

export function SystemView() {
  const ts = useTranslations("dashboard.admin.system");

  const query = useSystemState();
  const maintenance = useSetMaintenance();
  const rules = useCheckRules();

  const [confirming, setConfirming] = useState(false);

  const handleMaintenance = (enabled: boolean) => {
    if (maintenance.isPending) return;

    maintenance.mutate(!enabled, {
      onSuccess: () => {
        toast.success(enabled ? ts("maintenance.isOff") : ts("maintenance.isOn"));

        setConfirming(false);
      },
    });
  };

  const handleRulesCheck = () => {
    if (rules.isPending) return;

    rules.mutate(undefined, {
      onSuccess: () => {
        toast.success(ts("rules.upToDate"));
      },
    });
  };

  return (
    <AdminQuery query={query} variant="cards">
      {(system) => (
        <div className="flex min-w-0 flex-col gap-(--card-gap)">
          {/* Services */}
          <ServicesSection services={system.services} />

          {/* Maintenance & Rules */}
          <ResponsiveGrid columns={{ base: 1, md: 2 }}>
            <MaintenanceSection enabled={system.maintenance} loading={maintenance.isPending} onToggle={() => setConfirming(true)} />

            <RulesSection loading={rules.isPending} onCheck={handleRulesCheck} />
          </ResponsiveGrid>

          {/* Platform Limits */}
          <LimitsCard limits={system.limits} />

          {/* Maintenance Confirmation */}
          <MaintenanceDialog
            open={confirming}
            enabled={system.maintenance}
            loading={maintenance.isPending}
            onOpenChange={setConfirming}
            onConfirm={() => handleMaintenance(system.maintenance)}
          />
        </div>
      )}
    </AdminQuery>
  );
}
