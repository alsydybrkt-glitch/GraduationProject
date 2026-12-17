import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

type WizardStep = 1 | 2 | 3;
type StepState = "active" | "completed" | "upcoming";

const STEPS = ["setup", "config", "review"] as const;

const STEP_STYLES: Record<
  StepState,
  {
    item: string;
    indicator: string;
    connector: string;
    label: string;
  }
> = {
  active: {
    item: "text-foreground",
    indicator: "border-primary-bright bg-primary text-primary-foreground shadow-[0_0_12px_var(--primary-bright)]",
    connector: "before:bg-primary-bright",
    label: "text-foreground",
  },

  completed: {
    item: "text-muted-foreground",
    indicator: "border-primary bg-primary text-primary-foreground",
    connector: "before:bg-primary",
    label: "text-muted-foreground",
  },

  upcoming: {
    item: "text-muted-foreground",
    indicator: "border-control-off bg-surface-inset text-muted-foreground",
    connector: "before:bg-control-off",
    label: "text-muted-foreground",
  },
};

function getStepState(currentStep: WizardStep, step: WizardStep): StepState {
  if (step === currentStep) return "active";
  if (step < currentStep) return "completed";

  return "upcoming";
}

export function WizardSteps({ step }: { step: WizardStep }) {
  const t = useTranslations("scans.wizard.steps");

  return (
    <nav aria-label={t("label")} className="mx-auto mb-8 w-full max-w-[720px] px-2">
      <ol className="grid grid-cols-3">
        {STEPS.map((label, index) => {
          const stepNumber = (index + 1) as WizardStep;
          const state = getStepState(step, stepNumber);
          const styles = STEP_STYLES[state];

          return (
            <li
              key={label}
              aria-current={state === "active" ? "step" : undefined}
              className={cn(
                "relative flex flex-col items-center text-center",
                "before:absolute before:start-0 before:top-[21px]",
                "before:h-[2px] before:w-full before:content-['']",
                "before:-translate-x-1/2 rtl:before:translate-x-1/2",
                "first:before:hidden",
                styles.item,
                styles.connector,
              )}
            >
              <span
                className={cn(
                  "relative z-10 grid size-11 place-items-center",
                  "rounded-full border-2",
                  "text-sm font-bold",
                  "transition-all duration-300 ease-out",
                  "max-sm:size-9 max-sm:text-xs",
                  styles.indicator,
                )}
              >
                {state === "completed" ? <Icon name="check" aria-hidden="true" className="size-5 max-sm:size-4" /> : stepNumber}
              </span>

              <span className={cn("mt-3 text-sm leading-5 font-semibold", "transition-colors duration-300", "max-sm:mt-2 max-sm:text-xs", styles.label)}>{t(label)}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
