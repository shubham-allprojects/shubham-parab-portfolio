"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import { architectureNodes } from "@/data/architecture";
import { ArchitectureMap, statusLabel } from "./architecture-map";

export function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState(architectureNodes[0]?.id ?? "");
  const selected = useMemo(
    () => architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[0],
    [selectedId],
  );

  return (
    <section id="architecture" className="section-shell section-band">
      <div className="page-container">
        <SectionHeading
          index="06"
          eyebrow="Architecture"
          title="NEXFLOW system map"
          description="Layered from the NEXFLOW repository. Planned or prepared pieces stay labeled as such."
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <figure className="architecture-stage">
            <Image
              src={siteConfig.architectureImage}
              alt="Isometric illustration of a full-stack architecture connecting React, Java, PostgreSQL, Docker, and AWS"
              width={819}
              height={614}
              className="relative z-10 mx-auto h-auto w-full object-contain p-4 sm:p-6"
              sizes="(max-width: 1024px) 100vw, 520px"
            />
            <figcaption className="relative z-10 border-t border-white/10 px-4 py-3 text-sm text-zinc-300 sm:px-5">
              Full-stack architecture overview
            </figcaption>
          </figure>

          <div className="architecture-stage">
            <Image
              src={siteConfig.gridImage}
              alt=""
              width={1024}
              height={512}
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
              sizes="100vw"
            />
            <div className="relative p-4 sm:p-5">
              <ArchitectureMap selectedId={selectedId} onSelect={setSelectedId} />
            </div>
          </div>
        </div>

        <aside className="mt-6 border-t border-border pt-6">
          <p className="section-kicker">{statusLabel[selected.status]}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{selected.label}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-text-secondary">
            {selected.responsibility}
          </p>
        </aside>
      </div>
    </section>
  );
}
