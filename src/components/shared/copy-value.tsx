"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { copyText } from "@/lib/clipboard";

type CopyValueProps = {
  href: string;
  value: string;
  label: string;
  icon: ReactNode;
};

export function CopyValue({ href, value, label, icon }: CopyValueProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") {
      return;
    }

    const timer = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    const copied = await copyText(value);
    setStatus(copied ? "copied" : "failed");
  }

  return (
    <div className="flex min-h-12 items-center gap-3 border-t border-border text-sm">
      <a href={href} className="flex min-h-12 flex-1 items-center gap-3 hover:text-accent">
        {icon}
        {value}
      </a>
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs text-text-muted hover:text-accent"
        onClick={() => void handleCopy()}
        aria-label={status === "copied" ? `${label} copied` : `Copy ${label}`}
      >
        {status === "copied" ? (
          <>
            <Check className="size-3.5" aria-hidden="true" />
            Copied!
          </>
        ) : status === "failed" ? (
          "Copy failed"
        ) : (
          <>
            <Copy className="size-3.5" aria-hidden="true" />
            Copy
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${label} copied`
          : status === "failed"
            ? `${label} could not be copied`
            : ""}
      </span>
    </div>
  );
}
