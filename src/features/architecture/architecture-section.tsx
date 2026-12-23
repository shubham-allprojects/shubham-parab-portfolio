"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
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

export function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState(architectureNodes[0]?.id ?? "");
  const selected = useMemo(
    () => architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[0],
    [selectedId],
  );

  return (
    <section id="architecture" className="section-shell px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Architecture"
          title="NEXFLOW system map"
          description="This diagram follows the NEXFLOW repository. Planned or prepared pieces are labeled as such."
        />

        <div
          className="mt-8 overflow-x-auto rounded-[1.5rem] border border-border bg-surface p-4"
          tabIndex={0}
          role="region"
          aria-label="NEXFLOW request flow diagram"
        >
          <svg
            viewBox="0 0 760 120"
            role="img"
            aria-label="NEXFLOW request flow from the Next.js client through the API gateway to services and PostgreSQL"
            className="h-auto w-full min-w-[36rem] text-text"
          >
            {[
              ["Client", 20],
              ["Gateway", 200],
              ["Services", 380],
              ["PostgreSQL", 560],
            ].map(([label, x], index) => (
              <g key={label}>
                {index < 3 ? (
                  <path
                    d={`M${Number(x) + 140} 60 H${Number(x) + 180}`}
                    className="stroke-accent"
                    strokeWidth="2"
                    fill="none"
                  />
                ) : null}
                <rect
                  x={x}
                  y="28"
                  width="140"
                  height="64"
                  rx="16"
                  className="fill-bg-secondary stroke-border"
                />
                <text
                  x={Number(x) + 70}
                  y="66"
                  textAnchor="middle"
                  className="fill-text text-[14px]"
                >
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-5">
            {architectureGroups.map((group) => (
              <div key={group.id} className="rounded-[1.5rem] border border-border bg-surface p-4">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {architectureNodes
                    .filter((node) => node.group === group.id)
                    .map((node) => (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        className={cn(
                          "rounded-2xl border px-3 py-2 text-left text-sm transition-colors",
                          selectedId === node.id
                            ? "border-accent bg-accent/10 text-text"
                            : "border-border bg-bg-secondary text-text-secondary hover:text-text",
                        )}
                      >
                        <span className="block font-medium">{node.label}</span>
                        <span className="mt-1 block text-xs text-text-muted">
                          {statusLabel[node.status]}
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-[1.5rem] border border-border bg-bg-secondary p-6 lg:sticky lg:top-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {statusLabel[selected.status]}
            </p>
            <h3 className="mt-3 text-2xl font-semibold">{selected.label}</h3>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {selected.responsibility}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
