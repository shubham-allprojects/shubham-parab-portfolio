"use client";

import {
  architectureGroups,
  architectureNodes,
  type ArchitectureNode,
} from "@/data/architecture";
import { cn } from "@/lib/utils";

const statusLabel: Record<ArchitectureNode["status"], string> = {
  implemented: "Implemented",
  prepared: "Prepared locally",
  planned: "Planned",
};

type ArchitectureMapProps = {
  selectedId: string;
  onSelect: (id: string) => void;
};

export function ArchitectureMap({ selectedId, onSelect }: ArchitectureMapProps) {
  return (
    <div className="space-y-3">
      <ul className="flex flex-wrap gap-3 text-xs text-zinc-300">
        <li className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-orange-400" />
          Implemented
        </li>
        <li className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-amber-200" />
          Prepared locally
        </li>
        <li className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-zinc-500" />
          Planned
        </li>
      </ul>

      {architectureGroups.map((group, index) => (
        <div key={group.id}>
          {index > 0 ? (
            <div className="mx-auto mb-3 h-4 w-px bg-orange-400/70" aria-hidden="true" />
          ) : null}
          <div className="rounded-xl border border-white/10 bg-black/45 p-3 sm:p-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              {group.label}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
              {architectureNodes
                .filter((node) => node.group === group.id)
                .map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => onSelect(node.id)}
                    className={cn(
                      "min-h-14 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                      selectedId === node.id
                        ? "border-orange-400 bg-orange-400/15 text-white"
                        : "border-white/10 bg-white/5 text-zinc-200 hover:border-orange-400/50",
                    )}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          node.status === "implemented" && "bg-orange-400",
                          node.status === "prepared" && "bg-amber-200",
                          node.status === "planned" && "bg-zinc-500",
                        )}
                        aria-hidden="true"
                      />
                      {node.label}
                    </span>
                    <span className="mt-1 block text-xs text-zinc-400">
                      {statusLabel[node.status]}
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export { statusLabel };
