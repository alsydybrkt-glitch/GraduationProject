"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

const NETBAR_BASE =
  "netbar fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-[95] flex -translate-y-[120%] items-center justify-center gap-2.5 border-b px-4 py-2.5 text-sm font-semibold transition-transform duration-[250ms]";

/** Banner shown while the browser is offline; confirms when the connection returns. */
export function NetworkError() {
  const t = useTranslations("errors.network");
  const [state, setState] = useState<"online" | "offline" | "restored">("online");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const goOffline = () => setState("offline");
    const goOnline = () => {
      setState("restored");
      timer = setTimeout(() => setState("online"), 2500);
    };
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (state === "online") return <div className={NETBAR_BASE} id="netbar" />;
  return (
    <div className={cn(NETBAR_BASE, "translate-y-0", state === "restored" ? "border-b-[color-mix(in_srgb,var(--success)_45%,var(--surface))] bg-[color-mix(in_srgb,var(--success)_18%,var(--surface))] text-success-text" : "border-b-[color-mix(in_srgb,var(--warning)_45%,var(--surface))] bg-[color-mix(in_srgb,var(--warning)_18%,var(--surface))] text-warning-text")} role="status" id="netbar">
      <Icon name={state === "restored" ? "check" : "alert"} />
      <span>{state === "restored" ? t("restored") : t("offline")}</span>
      {state === "offline" ? (
        <button type="button" className="rounded-[8px] border border-current bg-transparent px-2.5 py-[3px] font-semibold" onClick={() => window.location.reload()}>
          {t("retry")}
        </button>
      ) : null}
    </div>
  );
}
