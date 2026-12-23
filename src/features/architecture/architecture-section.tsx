"use client";

import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";
import { SectionHeading } from "@/components/shared/section-heading";
import { ThemeImage } from "@/components/shared/theme-image";
import { siteConfig } from "@/config/site";
import { ArchitectureDetails } from "./architecture-details";
import { ArchitectureMap } from "./architecture-map";
import { ArchitectureNotes, ArchitectureSupport } from "./architecture-support";
import { useArchitectureSelection } from "./use-architecture-selection";

export function ArchitectureSection() {
  const { selectedId, selected, detailsRef, highlightCount, selectNode } =
    useArchitectureSelection();

  return (
    <section id="architecture" className="section-shell">
      <div className="page-container">
        <SectionHeading
          index="06"
          eyebrow="Architecture"
          title="NEXFLOW system map"
          description="Layered from the NEXFLOW repository. Planned or prepared pieces stay labeled as such."
        />

        <div className="architecture-board mt-6" data-reveal="">
          <RevealOnScroll />
          <div className="architecture-aside">
            <figure className="architecture-visual">
              <div className="illustration-mask">
                <ThemeImage
                  asset={siteConfig.visuals.architectureSystem}
                  alt="Isometric illustration of a layered enterprise system with client, gateway, services, and data stores"
                  width={1280}
                  height={720}
                  className="illustration-blend mx-auto h-auto w-full max-w-lg object-contain"
                  sizes="(max-width: 1024px) 92vw, 480px"
                />
              </div>
              <figcaption className="px-1 pt-3 text-sm text-text-secondary">
                Full-stack architecture overview. Workflow, Kafka, Redis, and AWS remain labeled by their documented status in the map.
              </figcaption>
            </figure>

            <div className="architecture-aside__support">
              <ArchitectureDetails
                selected={selected}
                detailsRef={detailsRef}
                highlightCount={highlightCount}
              />
              <ArchitectureSupport selected={selected} />
            </div>
          </div>

          <div
            className="architecture-stage glass-card glass-card-clip"
            data-spotlight="true"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.14),transparent_42%)]"
            />
            <div className="architecture-stage__body p-4 sm:p-5">
              <ArchitectureMap selectedId={selectedId} onSelect={selectNode} />
            </div>
          </div>
        </div>
        <ArchitectureNotes />
      </div>
    </section>
  );
}
