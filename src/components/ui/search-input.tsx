import { forwardRef, type ReactNode } from "react";

import { Icon } from "@/components/ui/icon";
import { Input, type InputProps } from "@/components/ui/input";

export interface SearchInputProps extends Omit<InputProps, "leading" | "type"> {
  /** Accessible name (required: the visible placeholder is not a label). */
  "aria-label": string;
  /** Keyboard hint rendered at the end, e.g. a <kbd>. */
  shortcut?: ReactNode;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput({ shortcut, trailing, ...props }, ref) {
  return <Input ref={ref} type="search" leading={<Icon name="search" />} trailing={trailing ?? shortcut} {...props} />;
});
