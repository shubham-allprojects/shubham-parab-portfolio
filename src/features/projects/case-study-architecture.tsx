"use client";

import { useMemo, useState } from "react";
import { architectureNodes } from "@/data/architecture";
import { ArchitectureMap, statusLabel } from "@/features/architecture/architecture-map";

export function CaseStudyArchitecture() {
  const [selectedId, setSelectedId] = useState(architectureNodes[0]?.id ?? "");
  const selected = useMemo(
    () => architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[0],
    [selectedId],
  );

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold tracking-tight">System architecture</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">
        The map below follows the documented NEXFLOW service split. Prepared and
        planned pieces stay labeled so they are not read as completed production
        infrastructure.
      </p>
      <div className="architecture-stage mt-6 p-4 sm:p-5">
        <ArchitectureMap selectedId={selectedId} onSelect={setSelectedId} />
      </div>
      <aside className="mt-5 border-t border-border pt-5">
        <p className="section-kicker">{statusLabel[selected.status]}</p>
        <h3 className="mt-2 text-xl font-semibold">{selected.label}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-text-secondary">
          {selected.responsibility}
        </p>
      </aside>
    </section>
  );
}
