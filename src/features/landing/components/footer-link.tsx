"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";

import { Icon, type IconName } from "@/components/ui/icon";

const footerLinkClass = `
  inline-flex min-h-9 items-center gap-1.5
  border-0 bg-transparent py-1
  text-start text-label text-sidebar-muted-foreground
  transition-colors duration-150

  hover:text-primary-bright

  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-primary
  focus-visible:ring-offset-2
  focus-visible:ring-offset-sidebar

  [&_.ico]:size-3.25
  [&_.ico]:text-sidebar-muted-foreground

  motion-reduce:transition-none
`;

interface FooterLinkProps {
  label: string;
  href: string | null;
}

export function FooterLink({ label, href }: FooterLinkProps) {
  const t = useTranslations("navigation.public.footer");

  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={` ${footerLinkClass} hover:translate-x-0.5 motion-reduce:hover:translate-x-0 rtl:hover:-translate-x-0.5`}>
        {label}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
        {label}
        <Icon name="arrowUpR" />
      </a>
    );
  }

  return (
    <button type="button" className={footerLinkClass} onClick={() => toast(t("notYet", { label }))}>
      {label}
    </button>
  );
}

interface SocialButtonProps {
  icon: IconName;
  label: string;
}

export function SocialButton({ icon, label }: SocialButtonProps) {
  const t = useTranslations("navigation.public.footer");

  return (
    <button
      type="button"
      aria-label={label}
      className="border-sidebar-muted-foreground/25 text-sidebar-foreground hover:border-primary-bright hover:bg-primary/16 hover:text-sidebar-foreground focus-visible:ring-primary grid size-[42px] shrink-0 place-items-center rounded-xl border bg-sidebar-deep transition-colors duration-150 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none"
      onClick={() => toast(t("socialSoon", { label }))}
    >
      <Icon name={icon} />
    </button>
  );
}

export function BackToTop() {
  const t = useTranslations("navigation.public.footer");

  function handleBackToTop() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      className="border-sidebar-muted-foreground/25 text-sidebar-foreground hover:border-primary-bright hover:bg-primary/12 hover:text-sidebar-foreground focus-visible:ring-primary inline-flex items-center gap-2 rounded-lg border bg-sidebar px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar focus-visible:outline-none motion-reduce:transition-none max-md:min-h-11 max-md:w-full max-md:justify-center"
      onClick={handleBackToTop}
    >
      {t("backToTop")}
      <Icon name="arrowUp" />
    </button>
  );
}
