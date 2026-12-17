"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import { Link, useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useValidationMessage } from "@/hooks/use-validation-message";
import { useVerifiedDomains } from "@/features/scans/hooks/use-verified-domains";
import { ApiError } from "@/lib/api/errors";

import { useScheduleFormat } from "../hooks/use-schedule-format";
import { useSaveSchedule } from "../hooks/use-schedules";
import { SCHEDULE_DEFAULTS, scheduleSchema, type ScheduleFormValues } from "../schemas/schedule.schema";
import { SCHEDULE_LIMIT, type Schedule, type ScheduleInput } from "../types/schedule.types";
import { nextRun, WEEKDAYS } from "../utils/schedule-time";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { switchClass } from "@/components/ui/switch";
import { selectClass } from "@/components/ui/select";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";
import { cn } from "@/lib/utils/cn";

const DAYS_OF_MONTH = Array.from({ length: 28 }, (_, i) => i + 1);

function toInput(v: ScheduleFormValues): ScheduleInput {
  return { host: v.host, type: v.type, frequency: v.frequency, dayOfWeek: v.dayOfWeek, dayOfMonth: v.dayOfMonth, time: v.time, notify: v.notify };
}

export function ScheduleForm({ schedule }: { schedule?: Schedule }) {
  const t = useTranslations("schedules");
  const tc = useTranslations("common");
  const ts = useTranslations("scans.types");
  const validation = useValidationMessage();
  const { weekdayLong, formatRun } = useScheduleFormat();
  const router = useRouter();
  const save = useSaveSchedule();
  const { domains, isVerified } = useVerifiedDomains();
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, control, formState } = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: schedule ? { ...schedule, host: schedule.host } : SCHEDULE_DEFAULTS,
  });
  const frequency = useWatch({ control, name: "frequency" });
  const type = useWatch({ control, name: "type" });
  const hosts = schedule && !domains.includes(schedule.host) ? [schedule.host, ...domains] : domains;

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    if (!isVerified(values.host)) return setFormError(t("form.errors.unverified"));
    save.mutate(
      { id: schedule?.id, input: toInput(values) },
      {
        onSuccess: () => {
          const next = nextRun(values);
          toast.success(schedule ? t("toasts.updated") : t("toasts.created", { when: next ? formatRun(next) : "" }));
          router.push("/schedules");
        },
        onError: (error) => {
          if (error instanceof ApiError && error.message === "limit") setFormError(t("form.errors.limit", { limit: SCHEDULE_LIMIT }));
          else if (error instanceof ApiError && error.message === "duplicate") setFormError(t("form.errors.duplicate"));
          else setFormError(t("form.errors.generic"));
        },
      },
    );
  });

  const toggles = [
    { key: "done", title: t("form.notify.done"), sub: undefined },
    { key: "alert", title: t("form.notify.alert"), sub: t("form.notify.alertSub") },
    { key: "cmp", title: t("form.notify.cmp"), sub: t("form.notify.cmpSub") },
  ] as const;

  return (
    <form className={cn(cardVariants(), "max-w-[720px] flex flex-col gap-4.5")} noValidate onSubmit={onSubmit}>
      <div className={cn(cardHeaderVariants(), "mb-0")}>
        <h3>
          <Icon name="calendar" />
          {schedule ? t("form.editTitle") : t("form.newTitle")}
        </h3>
      </div>

      <div>
        <label className="lbl mb-2 block font-semibold" htmlFor="sh">
          {t("form.target")}
        </label>
        <select className={selectClass} id="sh" {...register("host")}>
          {hosts.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
        <p className="text-muted-foreground text-[12.5px] mt-1.5">
          {t("form.verifiedOnly")}{" "}
          <Link className="link inline-flex items-center gap-1 text-[12.5px] font-medium text-primary-bright hover:underline" href="/scans/new">
            {t("form.verifyAnother")}
          </Link>
        </p>
      </div>

      <div>
        <span className="lbl mb-2 block font-semibold" id="stype">
          {t("form.scanType")}
        </span>
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <div className={cn(pillTabsClass, "m-0")} role="group" aria-labelledby="stype">
              {(["Quick", "Standard", "Deep"] as const).map((x) => (
                <button key={x} type="button" className={pillTabVariants({ active: field.value === x })} aria-pressed={field.value === x} onClick={() => field.onChange(x)}>
                  {ts(x)}
                </button>
              ))}
            </div>
          )}
        />
        {type === "Deep" ? (
          <p className="text-muted-foreground text-[12.5px] mt-1.5">
            {t("form.deepNote")}
          </p>
        ) : null}
      </div>

      <div className="grid-cols-2">
        <div>
          <label className="lbl mb-2 block font-semibold" htmlFor="sf">
            {t("form.repeats")}
          </label>
          <select className={selectClass} id="sf" {...register("frequency")}>
            <option value="Daily">{t("form.frequency.Daily")}</option>
            <option value="Weekly">{t("form.frequency.Weekly")}</option>
            <option value="Monthly">{t("form.frequency.Monthly")}</option>
          </select>
        </div>
        {frequency === "Weekly" ? (
          <div>
            <label className="lbl mb-2 block font-semibold" htmlFor="sd">
              {t("form.on")}
            </label>
            <select className={selectClass} id="sd" {...register("dayOfWeek", { valueAsNumber: true })}>
              {WEEKDAYS.map((d) => (
                <option key={d} value={d}>
                  {weekdayLong(d)}
                </option>
              ))}
            </select>
          </div>
        ) : frequency === "Monthly" ? (
          <div>
            <label className="lbl mb-2 block font-semibold" htmlFor="sd">
              {t("form.on")}
            </label>
            <select className={selectClass} id="sd" {...register("dayOfMonth", { valueAsNumber: true })}>
              {DAYS_OF_MONTH.map((d) => (
                <option key={d} value={d}>
                  {t("form.dayN", { day: d })}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <div>
        <label className="lbl mb-2 block font-semibold" htmlFor="stime">
          {t("form.time")}
        </label>
        <input className="tf w-full max-w-[220px]" type="time" id="stime" aria-invalid={formState.errors.time ? true : undefined} {...register("time")} />
        <p className="text-muted-foreground text-[12.5px] mt-1.5">
          {t("form.timezone")}
        </p>
        {formState.errors.time ? (
          <div className="help-err mt-2 flex items-center gap-2 text-sm text-danger-text" role="alert">
            <Icon name="alert" />
            {validation(formState.errors.time.message)}
          </div>
        ) : null}
      </div>

      <div className="tgs grid gap-3 border-t border-border pt-3">
        {toggles.map((t) => (
          <label className="switch flex items-center justify-between gap-3.5" key={t.key}>
            <span>
              {t.title}
              {t.sub ? (
                <small className={cn("text-muted-foreground", "block font-normal")}>
                  {t.sub}
                </small>
              ) : null}
            </span>
            <input type="checkbox" className={switchClass} {...register(`notify.${t.key}`)} />
          </label>
        ))}
      </div>

      {formError ? (
        <div className="help-err mt-2 flex items-center gap-2 text-sm text-danger-text" role="alert">
          <Icon name="alert" />
          {formError}
        </div>
      ) : null}

      <div className="flex gap-2.5 justify-end flex-wrap">
        <Link className={buttonVariants({ variant: "outline", size: "sm" })} href="/schedules">
          {tc("actions.cancel")}
        </Link>
        <Button type="submit" variant="primary" size="sm" loading={save.isPending}>
          {t("form.save")}
        </Button>
      </div>
    </form>
  );
}
