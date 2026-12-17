import { useTranslations } from "next-intl";

import { Logo } from "@/components/shared/branding/logo";
import { Icon } from "@/components/ui/icon";

import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/config/landing.config";

import { BackToTop, FooterLink, SocialButton } from "./footer-link";

import { NewsletterForm } from "./newsletter-form";

export function PublicFooter() {
  const t = useTranslations("navigation.public.footer");

  return (
    <footer
      id="docs"
      className="border-sidebar-muted-foreground/25 text-sidebar-foreground relative mt-14 overflow-hidden rounded-hero border bg-[radial-gradient(640px_260px_at_0_0,rgb(var(--primary-rgb)/0.15),transparent_70%),linear-gradient(180deg,var(--sidebar),var(--sidebar-deep))] before:absolute before:inset-x-[8%] before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,var(--primary-bright),transparent)] before:content-[''] max-md:mt-10 max-md:rounded-dialog"
    >
      <div className="grid grid-cols-[minmax(0,1.7fr)_repeat(4,minmax(0,1fr))] gap-x-7 gap-y-9 px-9 pt-11 pb-9 max-lg:grid-cols-4 max-lg:px-7 max-lg:pt-9 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-7 max-md:px-4 max-md:pt-7 max-md:pb-6">
        <div className="flex min-w-0 flex-col gap-4 max-lg:col-span-full max-lg:grid max-lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] max-lg:items-start max-lg:gap-x-8 max-md:flex">
          <Logo />

          <p className="text-sidebar-muted-foreground max-w-[40ch] leading-relaxed">{t("about")}</p>

          <span className="rounded-pill border-success/35 bg-success/10 text-success-text inline-flex w-fit items-center gap-2 border px-3 py-1.5 text-xs font-semibold [&_.ico]:size-[15px]">
            <Icon name="shieldcheck" />
            {t("chip")}
          </span>

          <div className="flex gap-2">
            {SOCIAL_LINKS.map((link) => (
              <SocialButton key={link.key} icon={link.icon} label={t(`social.${link.key}`)} />
            ))}
          </div>

          <div className="max-lg:col-start-2 max-lg:row-[1/span_4] max-md:mt-2">
            <NewsletterForm />
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div
            key={column.key}
            className="max-md:border-sidebar-muted-foreground/25 [&_h3]:text-sidebar-muted-foreground min-w-0 max-md:border-t max-md:pt-5 [&_h3]:mb-3 [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:tracking-[0.12em] [&_h3]:uppercase [&_ul]:m-0 [&_ul]:flex [&_ul]:flex-col [&_ul]:p-0"
          >
            <h3>{t(`columns.${column.key}`)}</h3>

            <ul>
              {column.links.map((link) => (
                <li key={link.key}>
                  <FooterLink label={t(`links.${link.key}`)} href={link.href} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-sidebar-muted-foreground/25 text-sidebar-muted-foreground flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t bg-sidebar-deep px-9 py-5 text-sm max-lg:px-7 max-md:flex-col max-md:items-start max-md:px-4 max-md:py-4">
        <span>
          {t("copyright", {
            year: new Date().getFullYear(),
          })}
        </span>

        <span className="[&_.ico]:text-primary-bright flex items-center gap-2 [&_.ico]:size-4">
          <Icon name="lock" />
          {t("authorized")}
        </span>

        <BackToTop />
      </div>
    </footer>
  );
}
