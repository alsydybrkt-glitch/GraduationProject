"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFormatter, useTranslations } from "next-intl";
import { useForm, type UseFormRegister } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { userAvatarClass } from "@/components/ui/avatar";
import { tagClass } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { useValidationMessage } from "@/hooks/use-validation-message";
import { cn } from "@/lib/utils/cn";

import { useUpdateProfile } from "../hooks/use-update-profile";
import { profileSchema, type ProfileFormValues } from "../schemas/profile.schema";

const MEMBER_SINCE = "2025-01-15T00:00:00Z";

const ACCOUNT_INFO = [
  { key: "plan", icon: "crown" },
  { key: "scans", icon: "pulse", value: 48 },
  { key: "vulns", icon: "shield", value: 127 },
  { key: "since", icon: "calendar", date: MEMBER_SINCE },
] as const satisfies readonly {
  key: string;
  icon: IconName;
  value?: number;
  date?: string;
}[];

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function usernameFrom(email: string) {
  return email
    .split("@")[0]
    .replace(/[^a-z0-9_.]/gi, "")
    .toLowerCase();
}

export function ProfileView() {
  const { data: user, isPending, isError } = useCurrentUser();
  const t = useTranslations("profile");

  if (isPending) {
    return <ProfileSkeleton />;
  }

  if (isError || !user) {
    return (
      <div className={cn(cardVariants(), "flex flex-col items-center justify-center gap-3 py-12 text-center")} role="alert">
        <Icon name="alert" className="text-danger-text size-8" />
        <p className="font-semibold">{t("personal.failed")}</p>
      </div>
    );
  }

  return <ProfileContent name={user.name} email={user.email} role={user.role} />;
}

interface ProfileContentProps {
  name: string;
  email: string;
  role: string;
}

function ProfileContent({ name, email, role }: ProfileContentProps) {
  const t = useTranslations("profile");
  const tn = useTranslations("navigation.userMenu");
  const format = useFormatter();
  const validation = useValidationMessage();

  const update = useUpdateProfile();

  const roleLabel = role.toLowerCase() === "admin" ? tn("roleAdmin") : tn("roleUser");

  const memberSince = format.dateTime(new Date(MEMBER_SINCE), "date");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: name,
      username: usernameFrom(email),
      email,
    },
  });

  const onSubmit = handleSubmit((values) => {
    update.mutate(values, {
      onSuccess: () => toast.success(t("personal.updated")),
      onError: () => toast.error(t("personal.failed")),
    });
  });

  return (
    <div className="wide:grid-cols-[minmax(260px,0.8fr)_minmax(0,2.4fr)] grid min-w-0 grid-cols-1 gap-4 max-sm:gap-3">
      <ProfileCard name={name} email={email} roleLabel={roleLabel} memberSince={memberSince} />

      <div className="flex min-w-0 flex-col gap-4 max-sm:gap-3">
        <form className={cardVariants()} noValidate onSubmit={onSubmit}>
          <div className={cardHeaderVariants()}>
            <div className="min-w-0">
              <h3>
                <Icon name="user" />
                {t("personal.title")}
              </h3>

              <p className="text-muted-foreground">{t("personal.description")}</p>
            </div>

            <Button type="submit" size="sm" loading={update.isPending} disabled={update.isPending} className="border-primary-bright text-primary-bright shrink-0">
              <Icon name="pencil" />
              {t("personal.edit")}
            </Button>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <ProfileField id="fullName" label={t("fields.fullName")} icon="user" register={register} error={errors.fullName?.message} validation={validation} />

            <ProfileField id="username" label={t("fields.username")} icon="at" register={register} error={errors.username?.message} validation={validation} />

            <ProfileField id="email" label={t("fields.email")} icon="mail" register={register} error={errors.email?.message} validation={validation} />

            <div className="min-w-0">
              <label className="lbl mb-2 block text-sm font-semibold" htmlFor="role">
                {t("fields.role")}
              </label>

              <Input id="role" leading={<Icon name="shield" />} value={roleLabel} readOnly />
            </div>
          </div>
        </form>

        <AccountInformation />
      </div>
    </div>
  );
}

interface ProfileCardProps {
  name: string;
  email: string;
  roleLabel: string;
  memberSince: string;
}

function ProfileCard({ name, email, roleLabel, memberSince }: ProfileCardProps) {
  const t = useTranslations("profile");

  return (
    <section
      className={cn(
        cardVariants(),
        `bg-surface flex min-w-0 flex-col items-center gap-3 bg-[radial-gradient(circle_at_50%_0,rgb(var(--primary-rgb)_/_.3),transparent_60%)] text-center`,
      )}
    >
      <div className={cn(userAvatarClass, "relative size-24 shrink-0", "[&_.ico]:size-12", "sm:size-28 sm:[&_.ico]:size-[60px]")}>
        <Icon name="user" />
      </div>

      <div className="max-w-full min-w-0">
        <h2 className="text-xl font-bold break-words sm:text-2xl">{name}</h2>

        <span className={tagClass}>{roleLabel}</span>
      </div>

      <div className="my-2 flex w-full min-w-0 flex-col gap-4 text-start">
        <ProfileDetail icon="mail" value={email} />

        <ProfileDetail icon="calendar" value={t("joined", { date: memberSince })} />

        <ProfileDetail
          icon="shield"
          value={t("plan", {
            plan: t("plans.free"),
          })}
        />
      </div>

      <Button block variant="outline" className="border-primary-bright text-primary-bright mt-auto" onClick={() => toast(t("billingToast"))}>
        <Icon name="crown" />
        {t("upgrade")}
      </Button>
    </section>
  );
}

function ProfileDetail({ icon, value }: { icon: IconName; value: string }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <Icon name={icon} className="text-primary-bright mt-0.5 size-5 shrink-0" />

      <span className="min-w-0 text-sm break-words">{value}</span>
    </div>
  );
}

interface ProfileFieldProps {
  id: keyof ProfileFormValues;
  label: string;
  icon: IconName;
  register: UseFormRegister<ProfileFormValues>;
  error?: string;
  validation: ReturnType<typeof useValidationMessage>;
}

function ProfileField({ id, label, icon, register, error, validation }: ProfileFieldProps) {
  return (
    <div className="min-w-0">
      <label className="lbl mb-2 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>

      <Input id={id} leading={<Icon name={icon} />} invalid={Boolean(error)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...register(id)} />

      {error && (
        <div id={`${id}-error`} className="text-danger-text mt-2 flex items-start gap-2 text-sm" role="alert">
          <Icon name="alert" className="mt-0.5 shrink-0" />
          <span>{validation(error)}</span>
        </div>
      )}
    </div>
  );
}

function AccountInformation() {
  const t = useTranslations("profile");
  const format = useFormatter();

  const memberSince = format.dateTime(new Date(MEMBER_SINCE), "date");

  return (
    <section className={cardVariants()}>
      <div className={cardHeaderVariants()}>
        <h3>
          <Icon name="layers" />
          {t("account.title")}
        </h3>
      </div>

      <div className="wide:grid-cols-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ACCOUNT_INFO.map((item) => {
          const value = "date" in item ? memberSince : "value" in item ? format.number(item.value, "integer") : t("plans.free");

          return <AccountInfoCard key={item.key} icon={item.icon} label={t(`account.${item.key}.label`)} value={value} note={t(`account.${item.key}.note`)} />;
        })}
      </div>
    </section>
  );
}

interface AccountInfoCardProps {
  icon: IconName;
  label: string;
  value: string;
  note: string;
}

function AccountInfoCard({ icon, label, value, note }: AccountInfoCardProps) {
  return (
    <div className="rounded-field border-border bg-surface-inset flex min-w-0 items-start gap-3 border p-3.5 max-sm:p-3">
      <span className="text-primary-bright shrink-0">
        <Icon name={icon} className="size-6" />
      </span>

      <div className="min-w-0">
        <p className="text-muted-foreground text-xs">{label}</p>

        <p className="mt-1 text-lg font-bold break-words">{value}</p>

        <p className="text-muted-foreground mt-1 text-xs">{note}</p>
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="wide:grid-cols-[minmax(260px,0.8fr)_minmax(0,2.4fr)] grid min-w-0 grid-cols-1 gap-4">
      <div className={cardVariants()}>
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="size-28 rounded-full" />
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-5 w-20" />
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
        </div>

        <Skeleton className="mt-6 h-10 w-full" />
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className={cardVariants()}>
          <Skeleton className="mb-6 h-8 w-40" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="space-y-2" key={index}>
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className={cardVariants()}>
          <Skeleton className="mb-6 h-7 w-40" />

          <div className="wide:grid-cols-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-24 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
