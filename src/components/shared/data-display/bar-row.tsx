/** Class strings for the horizontal bar row (label, track + fill, value). Compose them in markup so each row can add its own inline fill width/colour. */
export const barRowClass = "hbar my-[9px] flex items-center gap-3 max-sm:my-[7px] max-sm:gap-2";
export const barRowLabelClass = "t min-w-0 flex-[0_0_150px] overflow-hidden text-ellipsis whitespace-nowrap max-sm:basis-[118px] max-sm:text-sm max-2xs:basis-24";
export const barRowTrackClass =
  "b h-[9px] flex-1 overflow-hidden rounded-[9px] bg-surface-raised [&_i]:block [&_i]:h-full [&_i]:rounded-[9px] [&_i]:bg-linear-to-r [&_i]:from-primary [&_i]:to-primary-bright";
export const barRowValueClass = "n w-7 text-end tabular-nums";
