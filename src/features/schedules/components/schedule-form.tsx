"use client";

import { useState, type ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Link, useRouter } from "@/i18n/navigation";

import { Button, buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { switchClass } from "@/components/ui/switch";
import { selectClass } from "@/components/ui/select";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";

import { useValidationMessage } from "@/hooks/use-validation-message";
import { useVerifiedDomains } from "@/features/scans/hooks/use-verified-domains";

import { ApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils/cn";

import { useScheduleFormat } from "../hooks/use-schedule-format";
import { useSaveSchedule } from "../hooks/use-schedules";

import { SCHEDULE_DEFAULTS, scheduleSchema, type ScheduleFormValues } from "../schemas/schedule.schema";

import { SCHEDULE_LIMIT, type Schedule, type ScheduleInput } from "../types/schedule.types";

import { WEEKDAYS, nextRun } from "../utils/schedule-time";

const DAYS_OF_MONTH = Array.from({ length: 28 }, (_, index) => index + 1);

const SCAN_TYPES = ["Quick", "Standard", "Deep"] as const;

const NOTIFICATION_KEYS = ["done", "alert", "cmp"] as const;

function toScheduleInput(values: ScheduleFormValues): ScheduleInput {
  return {
    host: values.host,
    type: values.type,
    frequency: values.frequency,
    dayOfWeek: values.dayOfWeek,
    dayOfMonth: values.dayOfMonth,
    time: values.time,
    notify: values.notify,
  };
}

function getFormError(error: unknown, t: ReturnType<typeof useTranslations<"schedules">>) {
  if (error instanceof ApiError) {
    switch (error.message) {
      case "limit":
        return t("form.errors.limit", {
          limit: SCHEDULE_LIMIT,
        });

      case "duplicate":
        return t("form.errors.duplicate");
    }
  }

  return t("form.errors.generic");
}

function FormSection({
  icon,
  title,
  description,
  children,
  className,
}: {
  icon: "calendar" | "clock" | "info";
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-border bg-surface min-w-0 rounded-xl border p-4 sm:p-5", className)}>
      <div className="mb-5 flex items-start gap-3">
        <span className="border-primary/15 bg-primary/10 text-primary-bright flex size-10 shrink-0 items-center justify-center rounded-xl border">
          <Icon name={icon} />
        </span>

        <div className="min-w-0">
          <h3 className="text-foreground font-semibold">{title}</h3>

          {description && <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{description}</p>}
        </div>
      </div>

      {children}
    </section>
  );
}

function FormField({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label className="text-foreground mb-2 block text-sm font-semibold" htmlFor={htmlFor}>
        {label}
      </label>

      {children}
    </div>
  );
}

function FormError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <div className="border-destructive/20 bg-destructive/10 text-danger-text flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm" role="alert">
      <Icon name="alert" />
      <span>{message}</span>
    </div>
  );
}

function FormHint({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground mt-2 text-xs leading-relaxed">{children}</p>;
}

function TargetField({ register, schedule }: { register: ReturnType<typeof useForm<ScheduleFormValues>>["register"]; schedule?: Schedule }) {
  const t = useTranslations("schedules");

  const { domains } = useVerifiedDomains();

  const hosts = schedule && !domains.includes(schedule.host) ? [schedule.host, ...domains] : domains;

  return (
    <div>
      <FormField label={t("form.target")} htmlFor="schedule-host">
        <select id="schedule-host" className={cn(selectClass, "w-full")} {...register("host")}>
          {hosts.map((host) => (
            <option key={host} value={host}>
              {host}
            </option>
          ))}
        </select>
      </FormField>

      <FormHint>
        {t("form.verifiedOnly")}{" "}
        <Link className="text-primary-bright inline-flex items-center gap-1 font-medium hover:underline" href="/scans/new">
          {t("form.verifyAnother")}
        </Link>
      </FormHint>
    </div>
  );
}

function ScanTypeField({ control }: { control: ReturnType<typeof useForm<ScheduleFormValues>>["control"] }) {
  const t = useTranslations("schedules");
  const ts = useTranslations("scans.types");

  const selectedType = useWatch({
    control,
    name: "type",
  });

  return (
    <div>
      <span className="text-foreground mb-2 block text-sm font-semibold" id="schedule-type-label">
        {t("form.scanType")}
      </span>

      <Controller
        control={control}
        name="type"
        render={({ field }) => (
          <div className={cn(pillTabsClass, "m-0 w-full flex-wrap")} role="group" aria-labelledby="schedule-type-label">
            {SCAN_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={cn(
                  pillTabVariants({
                    active: field.value === type,
                  }),
                  "flex-1",
                )}
                aria-pressed={field.value === type}
                onClick={() => field.onChange(type)}
              >
                {ts(type)}
              </button>
            ))}
          </div>
        )}
      />

      {selectedType === "Deep" && <FormHint>{t("form.deepNote")}</FormHint>}
    </div>
  );
}

function FrequencyField({
  register,
  control,
}: {
  register: ReturnType<typeof useForm<ScheduleFormValues>>["register"];
  control: ReturnType<typeof useForm<ScheduleFormValues>>["control"];
}) {
  const t = useTranslations("schedules");

  const { weekdayLong } = useScheduleFormat();

  const frequency = useWatch({
    control,
    name: "frequency",
  });

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label={t("form.repeats")} htmlFor="schedule-frequency">
        <select id="schedule-frequency" className={cn(selectClass, "w-full")} {...register("frequency")}>
          <option value="Daily">{t("form.frequency.Daily")}</option>

          <option value="Weekly">{t("form.frequency.Weekly")}</option>

          <option value="Monthly">{t("form.frequency.Monthly")}</option>
        </select>
      </FormField>

      {frequency !== "Daily" && (
        <FormField label={t("form.on")} htmlFor="schedule-day">
          {frequency === "Weekly" ? (
            <select
              id="schedule-day"
              className={cn(selectClass, "w-full")}
              {...register("dayOfWeek", {
                valueAsNumber: true,
              })}
            >
              {WEEKDAYS.map((day) => (
                <option key={day} value={day}>
                  {weekdayLong(day)}
                </option>
              ))}
            </select>
          ) : (
            <select
              id="schedule-day"
              className={cn(selectClass, "w-full")}
              {...register("dayOfMonth", {
                valueAsNumber: true,
              })}
            >
              {DAYS_OF_MONTH.map((day) => (
                <option key={day} value={day}>
                  {t("form.dayN", { day })}
                </option>
              ))}
            </select>
          )}
        </FormField>
      )}
    </div>
  );
}

function TimeField({ register, error }: { register: ReturnType<typeof useForm<ScheduleFormValues>>["register"]; error?: string }) {
  const t = useTranslations("schedules");
  const validation = useValidationMessage();

  return (
    <div>
      <FormField label={t("form.time")} htmlFor="schedule-time">
        <input id="schedule-time" className="tf w-full" type="time" aria-invalid={Boolean(error)} {...register("time")} />
      </FormField>

      <FormHint>{t("form.timezone")}</FormHint>

      <FormError message={error ? validation(error) : undefined} />
    </div>
  );
}

function NotificationFields({ register }: { register: ReturnType<typeof useForm<ScheduleFormValues>>["register"] }) {
  const t = useTranslations("schedules");

  return (
    <fieldset className="space-y-4">
      <legend className="sr-only">{t("form.notify.done")}</legend>

      {NOTIFICATION_KEYS.map((key) => {
        const description = key === "alert" || key === "cmp" ? t(`form.notify.${key}Sub`) : undefined;

        return (
          <label
            className="border-border bg-surface-raised/50 hover:border-border-strong flex cursor-pointer items-center justify-between gap-4 rounded-lg border p-3.5 transition-colors"
            key={key}
          >
            <span className="min-w-0">
              <span className="text-foreground block text-sm font-medium">{t(`form.notify.${key}`)}</span>

              {description && <small className="text-muted-foreground mt-1 block text-xs leading-relaxed">{description}</small>}
            </span>

            <input type="checkbox" className={switchClass} {...register(`notify.${key}`)} />
          </label>
        );
      })}
    </fieldset>
  );
}

function ScheduleInfo({ frequency }: { frequency: ScheduleFormValues["frequency"] }) {
  const t = useTranslations("schedules");

  return (
    <div className="border-primary/15 bg-primary/5 rounded-xl border p-4">
      <div className="text-foreground flex items-center gap-2 text-sm font-semibold">
        <Icon name="info" />
        {t("form.timezone")}
      </div>

      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        {frequency === "Daily" ? t("form.frequency.Daily") : frequency === "Weekly" ? t("form.frequency.Weekly") : t("form.frequency.Monthly")}
      </p>
    </div>
  );
}

function ScheduleFormActions({ isPending }: { isPending: boolean }) {
  const t = useTranslations("schedules");
  const tc = useTranslations("common");

  return (
    <div className="border-border flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
      <Link
        className={cn(
          buttonVariants({
            variant: "outline",
            size: "default",
          }),
          "w-full sm:w-auto",
        )}
        href="/schedules"
      >
        {tc("actions.cancel")}
      </Link>

      <Button type="submit" variant="primary" size="default" className="w-full sm:w-auto" loading={isPending}>
        <Icon name="calendar" />
        {t("form.save")}
      </Button>
    </div>
  );
}

export function ScheduleForm({ schedule }: { schedule?: Schedule }) {
  const t = useTranslations("schedules");

  const router = useRouter();

  const save = useSaveSchedule();

  const { isVerified } = useVerifiedDomains();

  const { formatRun } = useScheduleFormat();

  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: schedule
      ? {
          ...SCHEDULE_DEFAULTS,
          ...schedule,
          notify: {
            ...SCHEDULE_DEFAULTS.notify,
            ...schedule.notify,
          },
        }
      : SCHEDULE_DEFAULTS,
  });

  const frequency = useWatch({
    control,
    name: "frequency",
  });

  const onSubmit = handleSubmit((values) => {
    setFormError(null);

    if (!isVerified(values.host)) {
      setFormError(t("form.errors.unverified"));
      return;
    }

    save.mutate(
      {
        id: schedule?.id,
        input: toScheduleInput(values),
      },
      {
        onSuccess: () => {
          const next = nextRun(values);

          toast.success(
            schedule
              ? t("toasts.updated")
              : t("toasts.created", {
                  when: next ? formatRun(next) : "",
                }),
          );

          router.push("/schedules");
        },

        onError: (error) => {
          setFormError(getFormError(error, t));
        },
      },
    );
  });

  return (
    <form className={cn(cardVariants(), "mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-6 lg:p-7")} noValidate onSubmit={onSubmit}>
      <header className={cn(cardHeaderVariants(), "border-border mb-0 flex items-start gap-4 border-b pb-5")}>
        <span className="border-primary/20 bg-primary/10 text-primary-bright flex size-12 shrink-0 items-center justify-center rounded-xl border">
          <Icon name="calendar" />
        </span>

        <div className="min-w-0">
          <h2 className="text-foreground text-lg font-bold sm:text-xl">{schedule ? t("form.editTitle") : t("form.newTitle")}</h2>

          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{t("form.verifiedOnly")}</p>
        </div>
      </header>

      <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.75fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <FormSection icon="calendar" title={t("form.target")}>
            <TargetField register={register} schedule={schedule} />
          </FormSection>

          <FormSection icon="info" title={t("form.scanType")}>
            <ScanTypeField control={control} />
          </FormSection>

          <FormSection icon="clock" title={t("form.repeats")}>
            <div className="space-y-5">
              <FrequencyField register={register} control={control} />

              <div className="border-border border-t pt-4">
                <TimeField register={register} error={errors.time?.message} />
              </div>

              <ScheduleInfo frequency={frequency} />
            </div>
          </FormSection>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <FormSection icon="info" title={t("form.notify.done")} description={t("form.timezone")}>
            <NotificationFields register={register} />
          </FormSection>
        </div>
      </div>

      <FormError message={formError ?? undefined} />

      <ScheduleFormActions isPending={save.isPending} />
    </form>
  );
}
