import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";

import { LogoMark } from "@/components/shared/branding/logo-mark";
import { Icon, type IconName } from "@/components/ui/icon";

interface FullPageStateProps {
  /** Large code shown above the title (404, 500, 403). Omit to show the icon instead. */
  code?: string;
  icon: IconName;
  title: string;
  description: string;
  extra?: ReactNode;
  actions: ReactNode;
}

/** Standalone state page: 404, 500, forbidden, session expired. */
export function FullPageState({ code, icon, title, description, extra, actions }: FullPageStateProps) {
  return (
    <div className="fullstate grid min-h-[calc(100vh-32px)] place-items-center py-6 text-center">
      <div className="in flex max-w-[460px] flex-col items-center gap-3.5">
        <Link href="/">
          <LogoMark size={46} />
        </Link>
        {code ? (
          <div className="big font-mono text-[clamp(72px,22vw,120px)] font-extrabold leading-none text-primary-bright [text-shadow:0_0_40px_var(--glow)]" aria-hidden="true">
            {code}
          </div>
        ) : (
          <span className="ico text-primary-bright flex text-[54px]">
            <Icon name={icon} />
          </span>
        )}
        <h1 className="text-2xl">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
        {extra}
        <div className="btnrow flex flex-wrap justify-center gap-2.5 max-sm:[&>.btn]:flex-[1_1_100%] max-sm:[&>div]:flex-[1_1_100%] max-sm:[&_.btn]:min-w-0!">{actions}</div>
      </div>
    </div>
  );
}
