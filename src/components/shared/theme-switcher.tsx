"use client";

import { useTranslations } from "next-intl";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";
import { useTheme } from "@/providers/theme-provider";

type Theme = "dark" | "light" | "system";

const THEME_CONFIG: Record<Theme, { icon: IconName }> = {
  dark: { icon: "moon" },
  light: { icon: "sun" },
  system: { icon: "monitor" },
};

const THEMES: Theme[] = ["dark", "light", "system"];

interface ThemeSwitcherProps {
  className?: string;
  onThemeChange?: () => void;
}

export function ThemeSwitcher({ className, onThemeChange }: ThemeSwitcherProps) {
  const t = useTranslations("common.theme");

  const { theme, setTheme } = useTheme();

  const currentTheme = THEME_CONFIG[theme];

  const switchTo = (nextTheme: Theme) => {
    if (nextTheme === theme) return;

    onThemeChange?.();
    setTheme(nextTheme);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${t("label")}: ${t(theme)}`}
        className={cn(
          "group inline-flex h-9 items-center gap-1.5 max-xs:size-9 max-xs:justify-center max-xs:px-0",
          "border-border rounded-lg border",
          "bg-surface px-2.5",
          "text-foreground text-xs font-medium",
          "transition-colors duration-150",
          "hover:bg-surface-raised hover:border-border-strong",
          "focus-visible:ring-ring focus-visible:ring-2",
          "focus-visible:outline-none",
          className,
        )}
      >
        <Icon name={currentTheme.icon} className="text-muted-foreground group-hover:text-foreground size-3.5 shrink-0 transition-colors" />

        <span className="whitespace-nowrap max-xs:hidden">{t(theme)}</span>

        <Icon name="chevD" className={cn("text-muted-foreground size-3 max-xs:hidden", "transition-transform duration-200", "group-data-[state=open]:rotate-180")} />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn("w-44 overflow-hidden rounded-xl p-1.5", "border-border bg-popover text-popover-foreground border", "shadow-lg", "animate-in fade-in-0 zoom-in-95")}
      >
        <div className="px-2.5 pt-1 pb-2">
          <p className="text-foreground text-xs font-semibold">{t("selectTheme")}</p>
        </div>

        <DropdownMenuSeparator className="bg-border" />

        <div className="mt-1 flex flex-col gap-1">
          {THEMES.map((value) => {
            const isActive = value === theme;
            const icon = THEME_CONFIG[value].icon;

            return (
              <DropdownMenuItem
                key={value}
                onSelect={() => switchTo(value)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between",
                  "rounded-lg px-2.5 py-2 outline-none",
                  "transition-colors duration-150",
                  isActive ? "border-primary/20 bg-primary/10 text-primary border" : "text-foreground hover:bg-accent border border-transparent",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "grid size-7 place-items-center rounded-md",
                      "text-[10px] font-bold uppercase",
                      isActive ? "bg-primary/15 text-primary-bright" : "bg-surface-raised text-muted-foreground",
                    )}
                  >
                    <Icon name={icon} className="size-3.5" />
                  </span>

                  <span className="text-sm font-medium">{t(value)}</span>
                </span>

                {isActive && <Icon name="check" className="text-primary-bright size-4 shrink-0" />}
              </DropdownMenuItem>
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
