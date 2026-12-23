"use client";

import { cn } from "@/lib/utils";

export type FilterChip = {
  id: string;
  label: string;
};

type FilterChipsProps = {
  items: readonly FilterChip[];
  value: string;
  onValueChange: (id: string) => void;
  label: string;
  className?: string;
};

export function FilterChips({
  items,
  value,
  onValueChange,
  label,
  className,
}: FilterChipsProps) {
  return (
    <div className={cn("filter-chips", className)} role="group" aria-label={label}>
      {items.map((item) => {
        const pressed = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            className={cn("filter-chip", pressed && "is-active")}
            aria-pressed={pressed}
            onClick={() => onValueChange(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
