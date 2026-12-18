"use client";

import { useFormatter } from "next-intl";

import { Icon, type IconName } from "@/components/ui/icon";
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
      icon: "bg-primary/10 text-primary",
      border: "border-primary/10",
    },
    success: {
      icon: "bg-success/10 text-success",
      border: "border-success/10",
    },
    warning: {
      icon: "bg-warning/10 text-warning",
      border: "border-warning/10",
    },
    info: {
      icon: "bg-info/10 text-info",
      border: "border-info/10",
    },
    danger: {
      icon: "bg-danger/10 text-danger",
      border: "border-danger/10",
    },
  };

  return (
    <article className={cn("bg-card flex min-w-0 items-center gap-4 rounded-xl border p-4", "hover:border-primary/25 transition-colors duration-200", variants[variant].border)}>
      <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", variants[variant].icon)}>
        <Icon name={icon} className="size-5" />
      </div>

      <div className="min-w-0">
        <p className="text-foreground text-xl font-bold tabular-nums">{format.number(value, "integer")}</p>

        <p className="text-muted-foreground mt-0.5 truncate text-xs font-medium">{label}</p>
      </div>
    </article>
  );
}
