import { useTranslations } from "next-intl";

import { cardVariants } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

const POINTS = ["detect", "owasp", "reports", "ai"] as const;
const TIPS = ["url", "type", "sub", "auth"] as const;

const PANEL_STYLES = {
  container: ["flex flex-col gap-4", "p-5 max-sm:gap-3.5 max-sm:p-4"].join(" "),

  illustration: [
    "relative flex items-center justify-center",
    "min-h-[140px] overflow-hidden",
    "rounded-xl",
    "bg-[radial-gradient(circle_at_50%_45%,var(--glow),transparent_68%)]",
  ].join(" "),

  title: ["text-lg font-semibold tracking-tight", "text-foreground"].join(" "),

  points: ["flex list-none flex-col gap-3 p-0", "[&_li]:flex [&_li]:items-start [&_li]:gap-3", "[&_li]:text-sm [&_li]:leading-relaxed"].join(" "),

  pointIcon: ["mt-0.5 size-5 shrink-0", "rounded-full bg-primary p-1", "text-primary-foreground", "[stroke-width:3]"].join(" "),

  tip: ["mt-1 rounded-field", "border border-border", "bg-primary/5", "p-3.5", "max-sm:p-3"].join(" "),

  tipTitle: ["flex items-center gap-2", "text-sm font-semibold text-foreground"].join(" "),

  tipIcon: "flex shrink-0 text-primary-bright",

  tipList: ["mt-3 flex list-disc flex-col gap-2", "ps-5 text-sm leading-relaxed", "text-text-soft marker:text-primary-bright"].join(" "),
} as const;

function SecurityIllustration() {
  return (
    <div className={PANEL_STYLES.illustration}>
      <svg width="104" height="122" viewBox="0 0 120 140" fill="none" aria-hidden="true" focusable="false" className="relative z-10">
        <path d="M60 6 10 24v40c0 32 22 54 50 68 28-14 50-36 50-68V24z" fill="var(--surface-inset)" stroke="var(--primary-bright)" strokeWidth="6" strokeLinejoin="round" />

        <rect x="38" y="58" width="44" height="36" rx="6" fill="var(--primary-bright)" />

        <path d="M46 58V48a14 14 0 0 1 28 0v10" stroke="var(--primary-bright)" strokeWidth="7" strokeLinecap="round" />

        <circle cx="60" cy="75" r="3" fill="var(--primary-foreground)" />

        <path d="M60 78v7" stroke="var(--primary-foreground)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function SecurityPoints({ translate }: { translate: ReturnType<typeof useTranslations<"scans.wizard.info">> }) {
  return (
    <ul className={PANEL_STYLES.points}>
      {POINTS.map((point) => (
        <li key={point}>
          <Icon name="check" className={PANEL_STYLES.pointIcon} aria-hidden="true" />

          <span>{translate(`points.${point}`)}</span>
        </li>
      ))}
    </ul>
  );
}

function SecurityTips({ translate }: { translate: ReturnType<typeof useTranslations<"scans.wizard.info">> }) {
  return (
    <section className={PANEL_STYLES.tip}>
      <h4 className={PANEL_STYLES.tipTitle}>
        <span className={PANEL_STYLES.tipIcon}>
          <Icon name="bulb" aria-hidden="true" />
        </span>

        {translate("tipsTitle")}
      </h4>

      <ul className={PANEL_STYLES.tipList}>
        {TIPS.map((tip) => (
          <li key={tip}>{translate(`tips.${tip}`)}</li>
        ))}
      </ul>
    </section>
  );
}

export function ScanInfoPanel() {
  const t = useTranslations("scans.wizard.info");

  return (
    <aside className={cn(cardVariants(), PANEL_STYLES.container)}>
      <SecurityIllustration />

      <h3 className={PANEL_STYLES.title}>{t("title")}</h3>

      <SecurityPoints translate={t} />

      <SecurityTips translate={t} />
    </aside>
  );
}
