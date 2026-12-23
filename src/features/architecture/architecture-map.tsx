"use client";

import { useEffect, useState } from "react";
import { FilterChips } from "@/components/ui/filter-chips";
import { Tooltip } from "@/components/ui/tooltip";
import {
  architectureGroups,
  architectureNodes,
  architectureStatusHelp,
  architectureStatusLabel,
} from "@/data/architecture";
import { cn } from "@/lib/utils";

const statusLabel = architectureStatusLabel;
const statusHelp = architectureStatusHelp;

type ArchitectureMapProps = {
  selectedId: string;
  onSelect: (id: string, options?: { scroll?: boolean }) => void;
};

export function ArchitectureMap({ selectedId, onSelect }: ArchitectureMapProps) {
  const [layer, setLayer] = useState("all");
  const visibleGroups =
    layer === "all"
      ? architectureGroups
      : architectureGroups.filter((group) => group.id === layer);
  useEffect(() => {
    const visibleNodes =
      layer === "all"
        ? architectureNodes
        : architectureNodes.filter((node) => node.group === layer);

    if (visibleNodes.some((node) => node.id === selectedId)) {
      return;
    }

    const nextNode = visibleNodes[0];
    if (nextNode) {
      onSelect(nextNode.id, { scroll: false });
    }
  }, [layer, onSelect, selectedId]);

  return (
    <div className="architecture-map space-y-3">
      <ul className="flex flex-wrap gap-3 text-xs text-text-secondary">
        {(
          [
            ["implemented", "bg-accent"],
            ["prepared", "bg-amber-500"],
            ["planned", "bg-text-muted"],
          ] as const
        ).map(([status, color]) => (
          <li key={status}>
            <Tooltip
              label={`${statusLabel[status]} status`}
              content={statusHelp[status]}
            >
              <span className="inline-flex items-center gap-2">
                <span className={cn("size-2 rounded-full", color)} />
                {statusLabel[status]}
              </span>
            </Tooltip>
          </li>
        ))}
      </ul>

      <FilterChips
        items={[
          { id: "all", label: "All layers" },
          ...architectureGroups.map((group) => ({
            id: group.id,
            label: group.label,
          })),
        ]}
        value={layer}
        onValueChange={setLayer}
        label="Filter architecture layers"
      />

      {visibleGroups.map((group, index) => (
        <div key={group.id}>
          {index > 0 ? (
            <div className="mx-auto mb-3 h-4 w-px bg-accent/70" aria-hidden="true" />
          ) : null}
          <div className="glass-card glass-card-nested p-3">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
              {group.label}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
              {architectureNodes
                .filter((node) => node.group === group.id)
                .map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={selectedId === node.id}
                    aria-controls="architecture-details"
                    onClick={() => onSelect(node.id)}
                    className={cn(
                      "glass-card glass-card-compact glass-card-interactive min-h-12 px-3 py-2 text-left text-sm",
                      selectedId === node.id
                        ? "glass-card-selected text-text"
                        : "text-text-secondary hover:text-text",
                    )}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          node.status === "implemented" && "bg-accent",
                          node.status === "prepared" && "bg-amber-500",
                          node.status === "planned" && "bg-text-muted",
                        )}
                        aria-hidden="true"
                      />
                      {node.label}
                    </span>
                    <span className="mt-1 block text-xs text-text-muted">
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
