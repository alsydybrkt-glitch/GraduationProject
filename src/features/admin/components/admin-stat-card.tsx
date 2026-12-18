"use client";

import { useFormatter } from "next-intl";

import { Icon, type IconName } from "@/components/ui/icon";
import { cardVariants } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export interface AdminStatCardProps {
  label: string;
  value: number;
  icon: IconName;
  variant: "primary" | "success" | "warning" | "info" | "danger";
}

export function AdminStatCard({ label, value, icon, variant }: AdminStatCardProps) {
  const format = useFormatter();

  const variants = {
    primary: {
      icon: "border-primary/35 bg-primary/16 text-primary-bright",
      border: "border-primary/10",
    },
    success: {
      icon: "border-success/40 bg-success/12 text-success-text",
      border: "border-success/10",
    },
    warning: {
      icon: "border-warning/40 bg-warning/12 text-warning-text",
      border: "border-warning/10",
    },
    info: {
      icon: "border-info/40 bg-info/12 text-info-text",
      border: "border-info/10",
    },
    danger: {
      icon: "border-danger/40 bg-danger/12 text-danger-text",
      border: "border-danger/10",
    },
  };

  return (
    <article className={cn(cardVariants(), "stat max-shell:gap-2.5 max-shell:p-3 max-2xs:px-2.5 relative flex items-center gap-3.5 p-4", "hover:border-primary/25 transition-colors duration-200", variants[variant].border)}>
      <div className={cn("ib grid size-[54px] flex-none place-items-center rounded-lg border [&_.ico]:size-[26px]", "max-shell:size-11 max-sm:size-10 max-sm:rounded-md max-sm:[&_.ico]:size-5", variants[variant].icon)}>
        <Icon name={icon} />
      </div>

      <div className="min-w-0">
        <p className="text-foreground max-shell:text-[1.375rem] max-2xs:text-lg text-[1.75rem] leading-none font-bold tabular-nums max-sm:text-xl">{format.number(value, "integer")}</p>

        <p className="text-muted-foreground mt-1 truncate max-sm:mt-0.5 max-sm:text-xs max-sm:leading-tight">{label}</p>
      </div>
    </article>
  );
}
