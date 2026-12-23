"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TooltipProps = {
  label: string;
  content: string;
  children: ReactNode;
  className?: string;
};

export function Tooltip({ label, content, children, className }: TooltipProps) {
  const tooltipId = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn("tooltip", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="tooltip-trigger"
        aria-label={label}
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        className="tooltip-content"
        hidden={!open}
      >
        {content}
      </span>
    </span>
  );
}
