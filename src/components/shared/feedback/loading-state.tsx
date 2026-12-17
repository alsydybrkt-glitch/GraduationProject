import { useTranslations } from "next-intl";

import { Skeleton } from "@/components/ui/skeleton";
import { cardVariants } from "@/components/ui/card";

type Variant = "dash" | "list" | "cards" | "detail";

function Rows({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => (
    <div className="sk-row flex items-center gap-3.5 border-b border-border/50 py-3.5 last:border-b-0" key={i}>
      <Skeleton width="40px" height="40px" circle />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton width={i % 2 ? "55%" : "70%"} height="13px" />
        <Skeleton width="40%" height="11px" />
      </div>
      <Skeleton width="72px" height="24px" />
    </div>
  ));
}

/** Section skeletons that mirror the shape of the page they stand in for. */
export function LoadingState({ variant = "list" }: { variant?: Variant }) {
  const t = useTranslations("common.states");
  return (
    <div className="stack flex min-w-0 flex-col gap-3.5" role="status" aria-busy="true" aria-label={t("loadingLabel")}>
      <span className="sr-only">{t("loading")}</span>
      {variant === "dash" && (
        <>
          <div className="grid-cols-[repeat(auto-fit,minmax(210px,1fr))] max-shell:grid-cols-2 grid gap-3.5 max-sm:gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div className={cardVariants()} key={i}>
                <div className="flex items-center gap-3.5">
                  <Skeleton width="52px" height="52px" circle />
                  <div className="flex flex-1 flex-col gap-[9px]">
                    <Skeleton width="50%" height="22px" />
                    <Skeleton width="75%" height="12px" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid-cols-[repeat(auto-fit,minmax(290px,1fr))] grid gap-3.5 max-sm:gap-2.5">
            {[0, 1, 2].map((i) => (
              <div className={cardVariants()} key={i}>
                <Skeleton width="45%" height="16px" />
                <div className="mt-4">
                  <Skeleton height="170px" />
                </div>
              </div>
            ))}
          </div>
          <div className={cardVariants()}>
            <Skeleton width="30%" height="16px" />
            <Rows count={5} />
          </div>
        </>
      )}
      {variant === "list" && (
        <div className={cardVariants()}>
          <div className="mb-2.5 flex flex-wrap gap-2.5">
            <Skeleton width="min(100%,320px)" height="44px" />
            <Skeleton width="120px" height="44px" />
            <Skeleton width="120px" height="44px" />
          </div>
          <Rows count={7} />
        </div>
      )}
      {variant === "cards" && (
        <div className="grid-cols-[repeat(auto-fit,minmax(290px,1fr))] grid gap-3.5 max-sm:gap-2.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div className={cardVariants()} key={i}>
              <div className="flex justify-between">
                <Skeleton width="40%" height="16px" />
                <Skeleton width="60px" height="22px" />
              </div>
              <div className="my-4 flex flex-col gap-[9px]">
                <Skeleton width="85%" height="12px" />
                <Skeleton width="60%" height="12px" />
              </div>
              <Skeleton height="38px" />
            </div>
          ))}
        </div>
      )}
      {variant === "detail" && (
        <>
          <div className={cardVariants()}>
            <div className="flex flex-wrap items-center gap-[18px]">
              <Skeleton width="84px" height="84px" circle />
              <div className="flex min-w-[200px] flex-1 flex-col gap-2.5">
                <Skeleton width="50%" height="20px" />
                <Skeleton width="80%" height="12px" />
                <Skeleton width="35%" height="12px" />
              </div>
            </div>
          </div>
          <div className="grid-cols-[repeat(auto-fit,minmax(210px,1fr))] max-shell:grid-cols-2 grid gap-3.5 max-sm:gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div className={cardVariants()} key={i}>
                <Skeleton width="40%" height="12px" />
                <div className="mt-3">
                  <Skeleton width="55%" height="26px" />
                </div>
              </div>
            ))}
          </div>
          <div className={cardVariants()}>
            <Rows count={4} />
          </div>
        </>
      )}
    </div>
  );
}
