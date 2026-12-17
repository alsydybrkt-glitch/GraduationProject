import { Link } from "@/i18n/navigation";

import { LogoMark } from "./logo-mark";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-3 rounded-lg p-1">
      <span className="border-primary/30 bg-primary/10 group-hover:border-primary/60 group-hover:bg-primary/15 grid size-11 shrink-0 place-items-center rounded-xl border shadow-[0_0_24px_-10px_var(--glow)] transition-all duration-300">
        <LogoMark size={30} />
      </span>

      <BrandWordmark />
    </Link>
  );
}

export function BrandWordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="min-w-0">
      <b className="block text-[20px] leading-none font-extrabold tracking-[-0.04em]">
        Intelli<span className={inverted ? "text-sidebar-foreground" : "text-primary-bright"}>Scan</span>
      </b>
    </div>
  );
}
