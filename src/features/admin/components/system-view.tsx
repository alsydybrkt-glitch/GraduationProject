"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { useValidationMessage } from "@/hooks/use-validation-message";

import { useCheckRules, useSaveLimits, useSetMaintenance, useSystemState } from "../hooks/use-admin";
import { limitsSchema, type LimitsFormValues } from "../schemas/admin-dialog.schema";
import type { PlatformLimits } from "../types/admin.types";
import { ServicePill } from "./admin-pills";
import { AdminQuery } from "./admin-states";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import { switchClass } from "@/components/ui/switch";
import { fieldVariants } from "@/components/ui/input";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

export function SystemView() {
  const t = useTranslations("dashboard.admin");
  const ts = useTranslations("dashboard.admin.system");
  const tc = useTranslations("common.actions");
  const format = useFormatter();
  const query = useSystemState();
  const maintenance = useSetMaintenance();
  const rules = useCheckRules();
  const [confirming, setConfirming] = useState(false);

  return (
    <AdminQuery query={query} variant="cards">
      {(system) => (
        <>
          <ResponsiveGrid columns={{ base: 1, md: 2, wide: 3 }}>
            {system.services.map((v) => (
              <div className={cn(cardVariants(), "svc [&_small]:text-muted-foreground flex min-w-0 flex-col gap-1.5 [&_b]:text-[15px]")} key={v.key}>
                <div className="top flex items-center justify-between gap-2">
                  <b>{t(`services.${v.key}.name`)}</b>
                  <ServicePill value={v.state} />
                </div>
                <small>{t(`services.${v.key}.line1`, v.values)}</small>
                <small>{t(`services.${v.key}.line2`, v.values)}</small>
              </div>
            ))}
          </ResponsiveGrid>

          <div className="split-eq max-wide:grid-cols-[minmax(0,1fr)] grid grid-cols-2 gap-3.5 max-sm:gap-2.5">
            <div className={cardVariants()}>
              <div className={cardHeaderVariants()}>
                <h3>
                  <Icon name="gear" />
                  {ts("maintenance.title")}
                </h3>
              </div>
              <div className="switch flex items-center justify-between gap-3.5">
                <div>
                  <b>{system.maintenance ? ts("maintenance.on") : ts("maintenance.off")}</b>
                  <p className="text-muted-foreground mt-0.5 text-sm">{ts("maintenance.description")}</p>
                </div>
                <input
                  type="checkbox"
                  className={switchClass}
                  checked={system.maintenance}
                  readOnly
                  aria-label={ts("maintenance.aria")}
                  onClick={(e) => {
                    e.preventDefault();
                    setConfirming(true);
                  }}
                />
              </div>
            </div>
            <div className={cardVariants()}>
              <div className={cardHeaderVariants()}>
                <h3>
                  <Icon name="shield" />
                  {ts("rules.title")}
                </h3>
              </div>
              <div className="kv border-border/50 [&>span:first-child]:text-muted-foreground flex justify-between gap-3 border-b py-[9px] last:border-0 max-sm:py-[7px] [&>span:last-child]:min-w-0 [&>span:last-child]:text-end [&>span:last-child]:[overflow-wrap:anywhere]">
                <span>{ts("rules.updated")}</span>
                <span>{format.dateTime(new Date("2025-01-18T00:00:00Z"), "date")}</span>
              </div>
              <div className="kv border-border/50 [&>span:first-child]:text-muted-foreground flex justify-between gap-3 border-b py-[9px] last:border-0 max-sm:py-[7px] [&>span:last-child]:min-w-0 [&>span:last-child]:text-end [&>span:last-child]:[overflow-wrap:anywhere]">
                <span>{ts("rules.checks")}</span>
                <span>{ts("rules.checksValue")}</span>
              </div>
              <Button className="mt-3" size="sm" loading={rules.isPending} onClick={() => rules.mutate(undefined, { onSuccess: () => toast.success(ts("rules.upToDate")) })}>
                <Icon name="refresh" /> {rules.isPending ? ts("rules.checking") : ts("rules.check")}
              </Button>
            </div>
          </div>

          <LimitsCard limits={system.limits} />

          <Dialog open={confirming} onOpenChange={setConfirming}>
            <DialogContent>
              <DialogTitle>{system.maintenance ? ts("maintenance.dialogOffTitle") : ts("maintenance.dialogOnTitle")}</DialogTitle>
              <DialogDescription>{system.maintenance ? ts("maintenance.dialogOffBody") : ts("maintenance.dialogOnBody")}</DialogDescription>
              <div className="flex flex-wrap justify-end gap-2.5">
                <DialogClose asChild>
                  <Button size="sm">{tc("cancel")}</Button>
                </DialogClose>
                <Button
                  size="sm"
                  variant={system.maintenance ? "primary" : "danger"}
                  loading={maintenance.isPending}
                  onClick={() =>
                    maintenance.mutate(!system.maintenance, {
                      onSuccess: () => {
                        toast.success(system.maintenance ? ts("maintenance.isOff") : ts("maintenance.isOn"));
                        setConfirming(false);
                      },
                    })
                  }
                >
                  {system.maintenance ? ts("maintenance.turnOff") : ts("maintenance.turnOn")}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </AdminQuery>
  );
}

const FIELDS: (keyof PlatformLimits)[] = ["concurrentScans", "requestsPerSecond", "retentionDays", "resetExpiryMinutes"];

function LimitsCard({ limits }: { limits: PlatformLimits }) {
  const ts = useTranslations("dashboard.admin.system.limits");
  const validation = useValidationMessage();
  const save = useSaveLimits();
  const { register, handleSubmit, formState } = useForm<LimitsFormValues>({ resolver: zodResolver(limitsSchema), defaultValues: limits });

  return (
    <form className={cardVariants()} noValidate onSubmit={handleSubmit((values) => save.mutate(values, { onSuccess: () => toast.success(ts("saved")) }))}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="sliders" />
          {ts("title")}
        </h3>
        <span className="text-muted-foreground text-xs">{ts("prototype")}</span>
      </div>
      <div className="grid-cols-2">
        {FIELDS.map((name) => (
          <div key={name}>
            <label className="lbl mb-2 block font-semibold" htmlFor={name}>
              {ts(`fields.${name}`)}
            </label>
            <label className={fieldVariants({ invalid: !!formState.errors[name] })}>
              <input id={name} inputMode="numeric" aria-invalid={formState.errors[name] ? true : undefined} {...register(name, { valueAsNumber: true })} />
            </label>
            {formState.errors[name] ? (
              <div className="help-err text-danger-text mt-2 flex items-center gap-2 text-sm" role="alert">
                <Icon name="alert" />
                {validation(formState.errors[name]?.message)}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-3.5">
        <Button type="submit" variant="primary" loading={save.isPending}>
          {ts("save")}
        </Button>
      </div>
    </form>
  );
}
