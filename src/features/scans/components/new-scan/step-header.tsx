import { Icon, type IconName } from "@/components/ui/icon";
import { cardHeaderVariants } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export function StepHeader({ icon, title, description, divider = "mb-4" }: { icon: IconName; title: string; description: React.ReactNode; divider?: string }) {
  return (
    <>
      <div className={cn(cardHeaderVariants(), "justify-start")}>
        <span className="text-primary-bright text-[30px] flex">
          <Icon name={icon} />
        </span>
        <div>
          <h3 className="text-xl">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
      <hr className={cn("border-0 border-t border-border", divider === "mb-4" ? "mb-4.5 mt-0" : "mb-1 mt-3.5")} />
    </>
  );
}
