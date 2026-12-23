"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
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
    <section id="architecture" className="section-shell">
      <div className="page-container">
        <SectionHeading
          eyebrow="Architecture"
          title="NEXFLOW system map"
          description="Layered from the NEXFLOW repository. Planned or prepared pieces stay labeled as such."
        />

        <figure className="architecture-stage mt-6">
          <Image
            src={siteConfig.architectureImage}
            alt="Isometric illustration of a full-stack architecture connecting React, Java, PostgreSQL, Docker, and AWS"
            width={819}
            height={614}
            className="relative z-10 mx-auto h-auto w-full max-w-3xl object-contain p-4 sm:p-6"
            sizes="(max-width: 1024px) 100vw, 768px"
          />
          <figcaption className="relative z-10 border-t border-white/10 px-4 py-3 text-sm text-zinc-300 sm:px-5">
            Full-stack architecture overview
          </figcaption>
        </figure>

        <div className="architecture-stage mt-4">
          <Image
            src={siteConfig.gridImage}
            alt=""
            width={1024}
            height={512}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
            sizes="100vw"
          />
          <div className="relative space-y-2 p-4 sm:p-5">
            {architectureGroups.map((group, index) => (
              <div key={group.id}>
                {index > 0 ? (
                  <div className="mx-auto mb-2 h-3 w-px bg-orange-400/70" aria-hidden="true" />
                ) : null}
                <div className="rounded-xl border border-white/10 bg-black/45 p-3">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    {group.label}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                    {architectureNodes
                      .filter((node) => node.group === group.id)
                      .map((node) => (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          className={cn(
                            "min-h-11 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                            selectedId === node.id
                              ? "border-orange-400 bg-orange-400/15 text-white"
                              : "border-white/10 bg-white/5 text-zinc-200 hover:border-orange-400/50",
                          )}
                        >
                          <span className="block font-medium">{node.label}</span>
                          <span className="mt-0.5 block text-xs text-zinc-400">
                            {statusLabel[node.status]}
                          </span>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="surface-card mt-4 p-5">
          <p className="section-kicker">{statusLabel[selected.status]}</p>
          <h3 className="mt-2 text-2xl font-semibold">{selected.label}</h3>
          <p className="mt-2 text-sm leading-7 text-text-secondary">
            {selected.responsibility}
          </p>
        </aside>
      </div>
    </section>
  );
}
