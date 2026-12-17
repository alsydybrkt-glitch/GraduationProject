"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ErrorState } from "@/components/shared/feedback/error-state";
import { Button, buttonVariants } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cardVariants, cardHeaderVariants } from "@/components/ui/card";
import { fieldVariants } from "@/components/ui/input";
import { alertVariants } from "@/components/ui/alert";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";
import { cn } from "@/lib/utils/cn";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";

type TabKey = "loading" | "empty" | "error" | "net" | "page";
const TABS: TabKey[] = ["loading", "empty", "error", "net", "page"];

function Demo({ title, when, note, children }: { title: string; when: string; note?: string; children: ReactNode }) {
  const t = useTranslations("errors.uxStates");
  return (
    <div className={cardVariants()}>
      <div className={cn(cardHeaderVariants(), "mb-1.5")}>
        <h3 className="text-[15px]">{title}</h3>
      </div>
      <p className="text-muted-foreground mb-3 text-[12.5px]">
        <b className="text-foreground">{t("when")}</b> {when}
      </p>
      {children}
      {note ? <p className="text-muted-foreground mt-2.5 text-xs">{note}</p> : null}
    </div>
  );
}

const link = (href: Parameters<typeof Link>[0]["href"], label: string, primary = false) => (
  <Link className={buttonVariants({ variant: primary ? "primary" : "outline", size: "sm" })} href={href}>
    {label}
  </Link>
);

export function StatesView() {
  const t = useTranslations("errors.uxStates");
  const [tab, setTab] = useState<TabKey>("loading");
  return (
    <>
      <div className={pillTabsClass} role="tablist" aria-label={t("groups")}>
        {TABS.map((key) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} className={pillTabVariants({ active: tab === key })} onClick={() => setTab(key)}>
            {t(`tabs.${key}`)}
          </button>
        ))}
      </div>
      <ResponsiveGrid columns={{ base: 1, md: 2, wide: 3 }} role="tabpanel">
        {tab === "loading" && <LoadingDemos />}
        {tab === "empty" && <EmptyDemos />}
        {tab === "error" && <ErrorDemos />}
        {tab === "net" && <NetworkDemos />}
        {tab === "page" && <PageDemos />}
      </ResponsiveGrid>
    </>
  );
}

function LoadingDemos() {
  const t = useTranslations("errors.uxStates.loading");
  return (
    <>
      <Demo title={t("skeletonCards.title")} when={t("skeletonCards.when")} note={t("skeletonCards.note")}>
        <div className={cn("grid gap-3.5 max-sm:gap-2.5", "max-wide:grid-cols-[minmax(0,1fr)] grid-cols-[1fr_1fr] gap-2.5")}>
          {[1, 2].map((n) => (
            <div key={n} className={cn(cardVariants(), "flex items-center gap-2.5 p-3")}>
              <Skeleton width="40px" height="40px" circle />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton width="50%" height="18px" />
                <Skeleton width="80%" height="10px" />
              </div>
            </div>
          ))}
        </div>
      </Demo>
      <Demo title={t("skeletonList.title")} when={t("skeletonList.when")} note={t("skeletonList.note")}>
        <div className={cn(cardVariants(), "px-3.5 py-1")}>
          {[1, 2, 3].map((i) => (
            <div className="sk-row border-border/50 flex items-center gap-3.5 border-b py-3.5 last:border-b-0" key={i}>
              <Skeleton width="36px" height="36px" circle />
              <div className="flex flex-1 flex-col gap-1.75">
                <Skeleton width={i % 2 ? "60%" : "75%"} height="12px" />
                <Skeleton width="40%" height="10px" />
              </div>
              <Skeleton width="60px" height="22px" />
            </div>
          ))}
        </div>
      </Demo>
      <Demo title={t("button.title")} when={t("button.when")} note={t("button.note")}>
        <div
          className={cn(
            "btnrow mt-3.5 flex flex-wrap gap-3 max-sm:mt-3 max-sm:gap-2 max-sm:[&_.btn]:min-w-0! max-sm:[&>.btn]:flex-[1_1_100%] max-sm:[&>div]:flex-[1_1_100%]",
            "flex flex-wrap gap-2.5",
          )}
        >
          <Button variant="primary" loading>
            {t("button.starting")}
          </Button>
          <Button loading>{t("button.checking")}</Button>
        </div>
      </Demo>
      <Demo title={t("refresh.title")} when={t("refresh.when")} note={t("refresh.note")}>
        <div className="flex items-center gap-2.5">
          <span className="ico text-primary-bright flex animate-spin">
            <Icon name="refresh" />
          </span>
          <span className="text-muted-foreground">{t("refresh.text")}</span>
        </div>
      </Demo>
    </>
  );
}

function EmptyDemos() {
  const t = useTranslations("errors.uxStates.empty");
  const items = [
    { key: "first", icon: "scan", actions: link("/scans/new", t("first.action"), true) },
    {
      key: "search",
      icon: "search",
      actions: (
        <Button size="sm" onClick={() => toast(t("search.toast"))}>
          {t("search.action")}
        </Button>
      ),
    },
    { key: "clean", icon: "shieldcheck", actions: link("/scans/new", t("clean.action")), ok: true },
    { key: "reports", icon: "file", actions: link("/scans/new", t("reports.action"), true) },
    { key: "domains", icon: "globe", actions: link("/scans/new", t("domains.action"), true) },
    { key: "notifications", icon: "bell", actions: undefined },
  ] as const satisfies readonly { key: string; icon: IconName; actions?: ReactNode; ok?: boolean }[];
  return (
    <>
      {items.map((i) => (
        <Demo key={i.key} title={t(`${i.key}.title`)} when={t(`${i.key}.when`)}>
          <EmptyState icon={i.icon} title={t(`${i.key}.name`)} description={t(`${i.key}.text`)} actions={i.actions} className={"ok" in i ? "ok" : undefined} />
        </Demo>
      ))}
    </>
  );
}

function ErrorDemos() {
  const t = useTranslations("errors.uxStates.error");
  const tc = useTranslations("common.actions");
  const tv = useTranslations("validation.errors");
  return (
    <>
      <Demo title={t("load.title")} when={t("load.when")} note={t("load.note")}>
        <ErrorState
          title={t("load.name")}
          description={t("load.text")}
          action={
            <Button size="sm" onClick={() => toast(t("load.retrying"))}>
              <Icon name="refresh" /> {tc("tryAgain")}
            </Button>
          }
        />
      </Demo>
      <Demo title={t("partial.title")} when={t("partial.when")} note={t("partial.note")}>
        <div className={cn(cardVariants(), "bg-secondary")}>
          <b>{t("partial.card")}</b>
          <p className={cn("text-muted-foreground", "mx-0 my-1.5 text-sm")}>
            {t("partial.text")}{" "}
            <button
              type="button"
              className={cn("link text-primary-bright inline-flex items-center gap-1 text-[12.5px] font-medium hover:underline", "border-0 bg-transparent")}
              onClick={() => toast(t("load.retrying"))}
            >
              {t("partial.retry")}
            </button>
          </p>
        </div>
      </Demo>
      <Demo title={t("form.title")} when={t("form.when")} note={t("form.note")}>
        <label className={fieldVariants({ invalid: true })}>
          <Icon name="link" />
          <input defaultValue="http://localhost" dir="ltr" readOnly aria-label={t("form.aria")} aria-invalid="true" />
        </label>
        <div className="help-err text-danger-text mt-2 flex items-center gap-2 text-sm" role="alert">
          <Icon name="alert" />
          {tv("urlBlocked")}
        </div>
      </Demo>
      <Demo title={t("scan.title")} when={t("scan.when")}>
        <ErrorState
          title={t("scan.name")}
          description={t("scan.text", { host: "example.com" })}
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" size="sm" onClick={() => toast.success(t("scan.restarted"))}>
                {t("scan.retry")}
              </Button>
              {link("/scans/new", t("scan.edit"))}
            </div>
          }
        />
      </Demo>
      <Demo title={t("report.title")} when={t("report.when")}>
        <ErrorState
          title={t("report.name")}
          description={t("report.text")}
          action={
            <Button size="sm" onClick={() => toast(t("report.toast"))}>
              {tc("tryAgain")}
            </Button>
          }
        />
      </Demo>
      <Demo title={t("forbidden.title")} when={t("forbidden.when")}>
        <EmptyState icon="lock" title={t("forbidden.name")} description={t("forbidden.text")} actions={link("/dashboard", t("forbidden.action"))} />
      </Demo>
    </>
  );
}

function RateLimitDemo() {
  const t = useTranslations("errors.uxStates.net.rate");
  const format = useFormatter();
  const [left, setLeft] = useState(45);
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);
  const clock = `${format.number(Math.floor(left / 60), "integer")}:${format.number(left % 60, { minimumIntegerDigits: 2, numberingSystem: "latn" })}`;
  return (
    <div className="errbox">
      <Icon name="alert" />
      <div>
        <b role="timer" aria-live="off">
          {left > 0 ? t("wait", { clock }) : t("ready")}
        </b>
        <p>{t("protects")}</p>
        <div className="mt-2.5">
          <Button variant="primary" size="sm" disabled={left > 0} onClick={() => setLeft(45)}>
            {t("retry")}
          </Button>
        </div>
      </div>
    </div>
  );
}

function NetworkDemos() {
  const t = useTranslations("errors.uxStates.net");
  return (
    <>
      <Demo title={t("offline.title")} when={t("offline.when")} note={t("offline.note")}>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="primary" size="sm" onClick={() => window.dispatchEvent(new Event("offline"))}>
            <Icon name="alert" /> {t("offline.simulate")}
          </Button>
          <Button size="sm" onClick={() => window.dispatchEvent(new Event("online"))}>
            {t("offline.back")}
          </Button>
        </div>
      </Demo>
      <Demo title={t("rate.title")} when={t("rate.when")} note={t("rate.note")}>
        <RateLimitDemo />
      </Demo>
      <Demo title={t("session.title")} when={t("session.when")} note={t("session.note")}>
        <div className="modalfake border-border bg-surface-raised flex flex-col gap-2.5 rounded-xl border p-[18px] shadow-[0_20px_50px_rgb(var(--shadow-rgb)/0.4)]">
          <b className="text-[16px]">{t("session.heading", { clock: "2:00" })}</b>
          <p className="text-muted-foreground text-sm">{t("session.text")}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="sm" onClick={() => toast.success(t("session.extended"))}>
              {t("session.stay")}
            </Button>
            {link("/login", t("session.out"))}
          </div>
        </div>
      </Demo>
      <Demo title={t("maintenance.title")} when={t("maintenance.when")} note={t("maintenance.note")}>
        <div className={alertVariants()}>
          <Icon name="info" />
          <span>{t("maintenance.text")}</span>
        </div>
      </Demo>
    </>
  );
}

function PageDemos() {
  const t = useTranslations("errors.uxStates.pages");
  const pages = [
    { key: "notFound", icon: "search", href: "/this-page-does-not-exist" },
    { key: "serverError", icon: "alert", href: "/states/server-error" },
    { key: "sessionExpired", icon: "lock", href: "/login?expired=1" },
    { key: "noAccess", icon: "shield", href: "/forbidden" },
  ] as const satisfies readonly { key: string; icon: IconName; href: string }[];
  return (
    <>
      {pages.map((p) => (
        <Link key={p.key} className={cn(cardVariants(), "flex flex-col items-start gap-2")} href={p.href}>
          <span className="text-primary-bright flex text-[30px]">
            <Icon name={p.icon} />
          </span>
          <b>{t(p.key)}</b>
          <span className="text-muted-foreground text-sm">
            {t("open")} <Icon name="arrowR" size="sm" />
          </span>
        </Link>
      ))}
    </>
  );
}
