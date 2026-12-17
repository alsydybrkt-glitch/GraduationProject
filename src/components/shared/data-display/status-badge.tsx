import { useTranslations } from "next-intl";

import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/icon";
import type { ScanStatus } from "@/features/scans/types/scan.types";

const STATUS_STYLE: Record<ScanStatus, { variant: BadgeVariant; icon: IconName }> = {
  Completed: { variant: "success", icon: "check" },
  Running: { variant: "brand", icon: "pulse" },
  Failed: { variant: "neutral", icon: "x" },
};

export function StatusBadge({ status, className }: { status: ScanStatus; className?: string }) {
  const t = useTranslations("common.status");
  const style = STATUS_STYLE[status];
  return (
    <Badge variant={style.variant} className={className}>
      <Icon name={style.icon} size="sm" />
      {t(status)}
    </Badge>
  );
}
