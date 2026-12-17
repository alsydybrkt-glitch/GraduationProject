/** Circular risk gauge. Set `--s` (0-10) inline; the conic gradient fills `--s * 10%`. "score" stays as a hook. */
export const scoreRingClass =
  "score grid size-32 place-items-center rounded-full text-center bg-[radial-gradient(circle,var(--surface-inset)_62%,transparent_63%),conic-gradient(var(--primary-bright)_calc(var(--s)*10%),rgb(var(--primary-rgb)/0.18)_0)] shadow-[0_0_36px_-8px_var(--glow)] max-sm:size-26! [&_b]:block [&_b]:text-[2rem] [&_b]:leading-none max-sm:[&_b]:text-[1.625rem] [&_small]:text-muted-foreground";

/** Browser-window illustration tile used next to the scanned URL. */
export const browserTileClass =
  "browser relative grid h-[84px] w-[104px] place-items-center rounded-md border border-border-danger bg-primary/10 text-primary-bright before:absolute before:start-2 before:top-2 before:size-1 before:rounded-full before:bg-primary-bright before:shadow-[8px_0_var(--primary-bright),16px_0_var(--primary-bright)] before:content-[''] [&_.ico]:mt-2 [&_.ico]:size-[38px] max-sm:h-[68px] max-sm:w-[84px] max-sm:[&_.ico]:size-[30px]";
