"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type DisclosureProps = {
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
};

export function Disclosure({
  summary,
  children,
  defaultOpen = false,
  className,
}: DisclosureProps) {
  const panelId = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={cn("disclosure", className)}>
      <button
        type="button"
        className="disclosure-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{summary}</span>
        <ChevronDown
          className={cn("accordion-icon size-4", open && "is-open")}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        aria-hidden={!open}
        inert={!open}
        className="accordion-panel"
        data-open={open ? "true" : "false"}
      >
        <div className="accordion-panel__inner">{children}</div>
      </div>
    </div>
  );
}
