import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { FEATURES, HOW_STEPS, SUPPORTED_VULNERABILITIES } from "@/config/landing.config";

import { cn } from "@/lib/utils/cn";

import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const RICH_TEXT_COMPONENTS = {
  em: (chunks: ReactNode) => <span className="text-primary-bright">{chunks}</span>,
};

const SECTION_STYLES = {
  base: "mt-16 scroll-mt-24 sm:mt-20",
  split: "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-10",
  bordered: "border-border border-t pt-12 sm:pt-16",
};

const SECTION_HEADING_STYLES = {
  eyebrow: "text-primary-bright flex items-center gap-3 text-xs font-bold tracking-caps uppercase",
  title: "mt-3 text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl",
  description: "text-muted-foreground mt-3 text-sm leading-7",
  action: "border-primary/50 text-foreground hover:bg-primary/10 mt-6 inline-flex h-10 items-center gap-3 rounded-lg border px-5 text-xs font-semibold transition-colors",
};

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  action?: {
    href: string;
    label: string;
  };
};

function SectionHeading({ eyebrow, title, description, action }: SectionHeadingProps) {
  return (
    <header className="max-w-xl min-w-0">
      <span className={SECTION_HEADING_STYLES.eyebrow}>
        {eyebrow}

        <span aria-hidden="true" className="bg-primary h-px w-8" />
      </span>

      <h2 className={SECTION_HEADING_STYLES.title}>{title}</h2>

      <p className={SECTION_HEADING_STYLES.description}>{description}</p>

      {action && (
        <Link href={action.href} className={SECTION_HEADING_STYLES.action}>
          {action.label}

          <span aria-hidden="true" className="text-primary-bright rtl:rotate-180">
            <Icon name="arrowR" className="size-4" />
          </span>
        </Link>
      )}
    </header>
  );
}

export function FeaturesSection() {
  const t = useTranslations("common.landing.features");

  return (
    <section id="features" className={cn(SECTION_STYLES.base, SECTION_STYLES.split)}>
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t.rich("sectionTitle", RICH_TEXT_COMPONENTS)}
        description={t("sectionText")}
        action={{
          href: "#how",
          label: t("cta"),
        }}
      />

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 2xl:grid-cols-4">
        {FEATURES.map(({ key, icon }) => (
          <article
            key={key}
            className={cn(
              "border-border from-surface-raised to-surface",
              "hover:border-primary/40 flex min-w-0 gap-4",
              "rounded-xl border bg-linear-to-br p-4",
              "transition-colors sm:flex-col sm:gap-3 sm:p-5",
            )}
          >
            <Icon name={icon} className="text-primary-bright size-7 flex-none" />

            <div className="min-w-0">
              <h3 className="text-sm leading-6 font-bold">{t(`${key}.title`)}</h3>

              <p className="text-muted-foreground text-label mt-1 leading-6">{t(`${key}.text`)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const t = useTranslations("common.landing.how");

  return (
    <section id="how" className={cn(SECTION_STYLES.base, SECTION_STYLES.split, SECTION_STYLES.bordered)}>
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t.rich("title", RICH_TEXT_COMPONENTS)}
        description={t("subtitle")}
        action={{
          href: "#use-cases",
          label: t("cta"),
        }}
      />

      <ol className="grid list-none gap-6 p-0 md:grid-cols-3 md:gap-8">
        {HOW_STEPS.map(({ key, icon }, index) => {
          const isLast = index === HOW_STEPS.length - 1;

          return (
            <li key={key} className="relative flex min-w-0 items-start gap-4 md:flex-col md:items-center md:text-center">
              <span className="border-primary/50 bg-primary/10 text-primary-bright shadow-brand grid size-16 flex-none place-items-center rounded-full border">
                <Icon name={icon} className="size-6" />
              </span>

              {!isLast && (
                <span aria-hidden="true" className="text-primary-bright absolute start-[calc(50%+3rem)] end-[calc(-50%+1rem)] top-6 hidden items-center md:flex rtl:rotate-180">
                  <span className="from-primary/0 to-primary h-px flex-1 bg-linear-to-r" />

                  <Icon name="arrowR" className="-ms-1 size-4" />
                </span>
              )}

              <div className="min-w-0">
                <h3 className="text-sm leading-6 font-bold">
                  {String(index + 1).padStart(2, "0")}. {t(`steps.${key}.title`)}
                </h3>

                <p className="text-muted-foreground text-label mt-1 leading-6">{t(`steps.${key}.text`)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function CodePanel({ className }: { className: string }) {
  const widths = ["w-full", "w-2/3", "w-5/6", "w-1/2", "w-3/4"];

  return (
    <div aria-hidden="true" className={cn("border-border bg-surface-raised/90 absolute w-24 space-y-2 rounded-lg border p-3", className)}>
      {widths.map((width, index) => (
        <span key={width} className={cn("block h-1 rounded-full", index % 2 ? "bg-primary/60" : "bg-border", width)} />
      ))}
    </div>
  );
}

function LaptopVisual() {
  return (
    <div aria-hidden="true" dir="ltr" className="relative mx-auto hidden h-60 w-full max-w-80 lg:block 2xl:h-72 2xl:max-w-96">
      <div className="bg-primary/25 absolute inset-x-10 top-10 h-36 rounded-full blur-3xl" />

      <CodePanel className="start-0 top-14 -skew-y-6" />
      <CodePanel className="end-0 top-2 skew-y-6" />

      <div className="absolute inset-x-10 bottom-8">
        <div className="border-primary/30 bg-surface mx-4 grid aspect-[16/10] place-items-center rounded-t-xl border-4">
          <span className="text-primary-bright drop-shadow-[0_0_14px_rgb(var(--primary-rgb)/0.8)]">
            <Icon name="shieldcheck" className="size-16" />
          </span>
        </div>

        <div className="border-border bg-surface-raised h-3 rounded-b-2xl border" />
      </div>

      <div className="via-primary absolute inset-x-0 bottom-5 h-px bg-linear-to-r from-transparent to-transparent" />
    </div>
  );
}

export function SupportedVulnerabilitiesSection() {
  const t = useTranslations("common.landing.supported");

  return (
    <section
      id="use-cases"
      className={cn(SECTION_STYLES.base, SECTION_STYLES.bordered, "grid gap-8", "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.2fr)]", "lg:items-center lg:gap-6")}
    >
      <LaptopVisual />

      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t.rich("title", RICH_TEXT_COMPONENTS)}
        description={t("subtitle")}
        action={{
          href: "/register",
          label: t("cta"),
        }}
      />

      <ul className="border-border bg-surface grid min-w-0 list-none gap-x-4 gap-y-3 rounded-xl border p-5 sm:grid-cols-2">
        {SUPPORTED_VULNERABILITIES.map((name) => (
          <li key={name} className="flex min-w-0 items-center gap-3">
            <span className="bg-success/15 text-success grid size-5 flex-none place-items-center rounded-full">
              <Icon name="check" className="size-3" />
            </span>

            <span className="text-text-soft text-label min-w-0 leading-6">{t(`items.${name}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PricingBanner() {
  const t = useTranslations("common.landing.banner");

  return (
    <section id="pricing" className={cn(SECTION_STYLES.base, "border-primary/40 bg-surface relative overflow-hidden rounded-xl border p-6 sm:px-10")}>
      <div aria-hidden="true" className="from-primary/25 pointer-events-none absolute inset-0 bg-linear-to-r to-transparent rtl:bg-linear-to-l" />

      <div aria-hidden="true" className="via-primary absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent to-transparent" />

      <div className="relative flex flex-col items-center gap-5 text-center md:flex-row md:text-start">
        <span aria-hidden="true" className="text-primary-bright relative grid h-20 w-28 flex-none place-items-center">
          <span className="border-primary/60 absolute h-10 w-28 -rotate-12 rounded-[50%] border" />

          <span className="relative drop-shadow-[0_0_16px_rgb(var(--primary-rgb)/0.9)]">
            <Icon name="shieldcheck" className="size-14" />
          </span>
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold text-balance sm:text-xl">{t("title")}</h2>

          <p className="text-muted-foreground mt-1 text-sm leading-7">{t("text")}</p>
        </div>

        <Link
          href="/register"
          className={cn(buttonVariants({ variant: "primary" }), "rounded-field flex h-12 w-full flex-none items-center justify-center gap-3 px-7 font-semibold md:w-auto")}
        >
          {t("cta")}

          <Icon name="arrowR" />
        </Link>
      </div>
    </section>
  );
}
