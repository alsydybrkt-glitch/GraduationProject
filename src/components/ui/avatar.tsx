import * as AvatarPrimitive from "@radix-ui/react-avatar";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

export const avatarClass = "grid size-8.5 shrink-0 place-items-center rounded-full bg-primary/18 text-xs font-bold text-danger-text";

export function Avatar({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Root>) {
  return <AvatarPrimitive.Root className={cn(avatarClass, className)} {...props} />;
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return <AvatarPrimitive.Fallback className={className} {...props} />;
}

/** Brand-gradient user avatar (topbar chip, profile). "avatar" is kept as a hook for the `.profbig` sizing context. */
export const userAvatarClass =
  "avatar grid size-9 flex-none place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,var(--primary-edge),var(--primary)_70%)] [&_.ico]:size-5";
