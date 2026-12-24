"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const options = [
  { value: "dark", label: "Dark", icon: Moon },
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "System", icon: Monitor },
] as const;

function subscribe() {
  return () => undefined;
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  if (!mounted) {
    return (
      <div
        className="h-11 rounded-full border border-border bg-surface"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={cn(
        "inline-flex rounded-full border border-border bg-surface p-1",
        compact ? "w-full justify-between" : "",
      )}
      role="radiogroup"
      aria-label="Color theme"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const selected = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${option.label} theme`}
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs transition-colors",
              selected
                ? "bg-accent text-[#0b0b0d]"
                : "text-text-secondary hover:text-text",
            )}
            onClick={() => setTheme(option.value)}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {compact ? option.label : null}
          </button>
        );
      })}
    </div>
  );
}
