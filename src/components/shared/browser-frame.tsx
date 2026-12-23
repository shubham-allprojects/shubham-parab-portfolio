import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export function BrowserFrame({ label, children, className }: BrowserFrameProps) {
  return (
    <div className={cn("browser-frame", className)}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="size-2 rounded-full bg-zinc-500" />
        <span className="size-2 rounded-full bg-zinc-500" />
        <span className="size-2 rounded-full bg-zinc-500" />
        <span className="ml-2 truncate font-mono text-[11px] text-zinc-400">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}
