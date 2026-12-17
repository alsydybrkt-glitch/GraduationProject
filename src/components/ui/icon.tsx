import { createElement } from "react";

import { cn } from "@/lib/utils/cn";

import { ICON_DATA, type IconName } from "./icon-data";

/** Icons that point in a reading direction and must flip in RTL. */
const MIRRORED = new Set<string>(["arrowR", "arrowL", "chevR", "chevL"]);

interface IconProps {
  name: IconName;
  /** "sm" renders the compact size used in pills and chips. */
  size?: "sm";
  className?: string;
  title?: string;
  /** Drops the outer circle of play/target style icons. */
  bare?: boolean;
}

export function Icon({ name, size, className, title, bare }: IconProps) {
  const primitives = (ICON_DATA[name] ?? []).filter(([tag, attrs]) => !(bare && tag === "circle" && attrs.r === "9"));
  return (
    <svg
      className={cn("ico", size === "sm" && "sm size-3", MIRRORED.has(name) && "mir", className)}
      viewBox="0 0 24 24"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      {primitives.map(([tag, attrs], index) => createElement(tag, { key: index, ...attrs }))}
    </svg>
  );
}

export type { IconName };
