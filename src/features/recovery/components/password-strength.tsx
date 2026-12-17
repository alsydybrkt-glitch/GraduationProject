"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import { passwordScore } from "../schemas/recovery.schema";

export function PasswordStrength({ value }: { value: string }) {
  const t = useTranslations("auth.reset");
  const score = passwordScore(value);
  return (
    <div className="strength mt-2 flex gap-1" role="img" aria-label={t("strength", { score })}>
      {[0, 1, 2, 3].map((index) => (
        <i key={index} className={cn("h-1 flex-1 rounded-[9px] bg-surface-raised", index < score && "bg-primary-bright")} />
      ))}
    </div>
  );
}
