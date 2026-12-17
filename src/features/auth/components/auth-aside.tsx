import { useTranslations } from "next-intl";

import { Logo } from "@/components/shared/branding/logo";
import { ProgressBar } from "@/components/shared/data-display/progress-bar";
import { Icon, type IconName } from "@/components/ui/icon";

import { cn } from "@/lib/utils/cn";

type Variant = "login" | "register";

type BulletKey = "login.bullets.fast" | "login.bullets.results" | "login.bullets.owasp" | "register.bullets.community" | "register.bullets.instant" | "register.bullets.secure";

type Bullet = {
  icon: IconName;
  key: BulletKey;
};

type AuthAsideProps = {
  variant: Variant;
};

const BULLETS: Record<Variant, Bullet[]> = {
  login: [
    { icon: "bolt", key: "login.bullets.fast" },
    { icon: "chart", key: "login.bullets.results" },
    { icon: "shieldcheck", key: "login.bullets.owasp" },
  ],
  register: [
    { icon: "users", key: "register.bullets.community" },
    { icon: "bolt", key: "register.bullets.instant" },
    { icon: "shieldcheck", key: "register.bullets.secure" },
  ],
};

const MENU_ITEMS = ["dashboard", "newScan", "scanHistory", "reports"] as const;

function DashboardPreview({ variant }: AuthAsideProps) {
  const t = useTranslations("auth.aside");
  const tn = useTranslations("navigation");

  const isRegister = variant === "register";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "border-border-strong relative w-full max-w-105 overflow-hidden rounded-xl border",
        "bg-[linear-gradient(160deg,var(--surface-raised),var(--surface-inset))]",
        "p-5 shadow-[0_30px_80px_-20px_var(--glow),0_0_0_6px_rgb(var(--overlay-rgb)/0.03)]",
        "ltr:transform-[perspective(1000px)_rotateY(8deg)]",
        "rtl:transform-[perspective(1000px)_rotateY(-8deg)]",
        "motion-reduce:transform-none",
        "max-sm:p-4",
      )}
    >
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1 space-y-1.5">
          {MENU_ITEMS.map((item, index) => (
            <div key={item} className={cn("text-muted-foreground rounded-lg px-3 py-2 text-xs", index === 0 && "bg-primary/20 text-text-strong font-medium")}>
              {tn(`items.${item}`)}
            </div>
          ))}
        </div>

        <div className="flex min-w-0 flex-[1.4] flex-col items-center">
          <svg viewBox="0 0 120 140" className="w-22.5 max-w-full" fill="none">
            <path d="M60 6 10 24v40c0 32 22 54 50 68 28-14 50-36 50-68V24z" fill="var(--surface-inset)" stroke="var(--primary-bright)" strokeWidth="7" />

            <rect x="38" y="58" width="44" height="36" rx="6" fill="var(--primary-bright)" />

            <path d="M46 58V48a14 14 0 0 1 28 0v10" stroke="var(--primary-bright)" strokeWidth="7" />
          </svg>

          {isRegister && (
            <div className="mt-3 w-full">
              <div className="text-muted-foreground mb-2 flex items-center justify-between gap-2 text-xs">
                <span>{t("scanning")}</span>
                <span dir="ltr">72%</span>
              </div>

              <ProgressBar value={72} label={t("scanning")} height={7} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AuthBenefits({ variant }: AuthAsideProps) {
  const t = useTranslations("auth.aside");

  return (
    <div className="grid grid-cols-3 gap-5 text-center">
      {BULLETS[variant].map(({ icon, key }) => (
        <div key={key} className="text-muted-foreground min-w-0">
          <div className="bg-primary/14 text-primary-bright mx-auto grid size-12 place-items-center rounded-pill">
            <Icon name={icon} />
          </div>

          <h3 className="text-foreground mt-3 mb-1 text-sm font-semibold">{t(`${key}.title`)}</h3>

          <p className="text-xs leading-relaxed">{t(`${key}.text`)}</p>
        </div>
      ))}
    </div>
  );
}

export function AuthAside({ variant }: AuthAsideProps) {
  const t = useTranslations("auth.aside");

  return (
    <aside className="max-shell:hidden flex min-w-0 flex-col justify-center text-start">
      <div className="mb-9 w-fit self-start" dir="ltr">
        <Logo />
      </div>

      <div>
        <h1 className="[&_span]:text-primary-bright mb-4 text-[clamp(34px,5vw,52px)] leading-[1.08] font-extrabold tracking-[-0.03em]">
          {t.rich(`${variant}.title`, {
            highlight: (chunks) => <span>{chunks}</span>,
          })}
        </h1>

        <p className="max-w-auth text-text-soft text-lg leading-relaxed">{t(`${variant}.text`)}</p>
      </div>

      <div className="mt-9">
        <DashboardPreview variant={variant} />
      </div>

      <div className="mt-10">
        <AuthBenefits variant={variant} />
      </div>
    </aside>
  );
}
