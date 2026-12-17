import type { FieldPath, UseFormRegister } from "react-hook-form";

import { fieldVariants } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

import type { SettingsFormValues } from "../schemas/settings.schema";

interface SettingsSelectProps {
  name: FieldPath<SettingsFormValues>;
  label: string;
  options: {
    value: string;
    label: string;
  }[];
  register: UseFormRegister<SettingsFormValues>;
}

export function SettingsSelect({ name, label, options, register }: SettingsSelectProps) {
  return (
    <label className={cn(fieldVariants(), "h-11 min-w-55")}>
      <select aria-label={label} {...register(name)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
