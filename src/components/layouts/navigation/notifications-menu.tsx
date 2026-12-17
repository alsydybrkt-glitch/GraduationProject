"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { NOTIFICATIONS } from "@/config/navigation.config";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function NotificationsMenu() {
  const t = useTranslations("navigation.notifications");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton aria-label={t("title")} className="relative">
          <Icon name="bell" />

          <span aria-hidden="true" className="border-background bg-primary absolute end-2 top-2 size-2 rounded-full border-2" />
        </IconButton>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="border-border bg-popover text-popover-foreground w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-xl border p-0 shadow-xl"
      >
        {/* Header */}
        <div className="border-border flex items-center justify-between border-b px-4 py-3.5">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-foreground text-sm font-semibold">{t("title")}</h3>

            <span className="text-muted-foreground text-xs">{NOTIFICATIONS.length}</span>
          </div>

          <span aria-hidden="true" className="bg-primary size-2 rounded-full" />
        </div>

        {/* Notifications */}
        <div className="max-h-[min(420px,60vh)] overflow-y-auto p-2">
          {NOTIFICATIONS.map((item) => (
            <DropdownMenuItem key={item.key} asChild className="cursor-pointer rounded-lg p-0 focus:bg-transparent focus:text-inherit">
              <Link href={item.href} className="flex w-full items-start gap-3 rounded-lg px-2.5 py-3">
                <span className="border-primary/10 bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg border">
                  <Icon name={item.icon} className="size-[18px]" />
                </span>

                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-foreground text-[13px] leading-5 font-semibold">{t(`${item.key}.title`, item.values)}</span>

                  <span className="text-muted-foreground text-xs leading-5">{t(`${item.key}.text`, item.values)}</span>
                </span>
              </Link>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
