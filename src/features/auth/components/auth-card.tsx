import type { ReactNode } from "react";

import { Logo } from "@/components/shared/branding/logo";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

export const authCardClass = cn(
  "mx-auto w-full min-w-0 max-w-[520px]",
  "rounded-hero border border-border-danger",
  "bg-[linear-gradient(180deg,rgb(var(--primary-rgb)/0.1),var(--surface-inset))]",
  "p-8",
  "shadow-[0_0_60px_-20px_var(--glow),inset_0_0_0_1px_rgb(var(--overlay-rgb)/0.03)]",
  "max-sm:rounded-dialog max-sm:p-5",
  "max-2xs:p-4",
);

export const authTitleClass = cn("mt-5 text-center text-3xl font-bold tracking-tight", "max-sm:mt-4 max-sm:text-2xl", "max-2xs:text-xl");

export const authSubtitleClass = cn("mt-1 mb-6 text-center text-text-soft", "max-sm:mb-5", "max-2xs:text-sm");

type AuthCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function AuthCard({ title, subtitle, children, className }: AuthCardProps) {
  return (
    <section className={cn(authCardClass, className)} aria-labelledby="auth-card-title">
      <div className="flex justify-center">
        <Logo />
      </div>

      <h2 id="auth-card-title" className={authTitleClass}>
        {title}
      </h2>

      {subtitle && <p className={authSubtitleClass}>{subtitle}</p>}

      {children}
    </section>
  );
}

type FormErrorProps = {
  message?: string | null;
  className?: string;
};

export function FormError({ message, className }: FormErrorProps) {
  if (!message) return null;

  return (
    <div className={cn("mt-2 flex min-w-0 items-start gap-2", "text-danger-text text-sm", className)} role="alert">
      <Icon name="alert" className="mt-0.5 shrink-0" aria-hidden="true" />

      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
}
