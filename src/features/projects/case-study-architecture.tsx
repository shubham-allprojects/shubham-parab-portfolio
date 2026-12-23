"use client";

import { ThemeImage } from "@/components/shared/theme-image";
import { siteConfig } from "@/config/site";
import { ArchitectureDetails } from "@/features/architecture/architecture-details";
import { ArchitectureMap } from "@/features/architecture/architecture-map";
import { useArchitectureSelection } from "@/features/architecture/use-architecture-selection";

export function CaseStudyArchitecture() {
  const { selectedId, selected, detailsRef, highlightCount, selectNode } =
    useArchitectureSelection();

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold tracking-tight">System architecture</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">
        The map below follows the documented NEXFLOW service split. Prepared and
        planned pieces stay labeled so they are not read as completed production
        infrastructure.
      </p>
      <figure className="architecture-visual mt-6">
        <div className="illustration-mask">
          <ThemeImage
            asset={siteConfig.visuals.nexflowArchitecture}
            alt="Top-down illustration of the NEXFLOW tenant boundary, gateway, services, and data spine"
            width={1280}
            height={720}
            className="illustration-blend h-auto w-full object-contain"
            sizes="(max-width: 1024px) 100vw, 960px"
          />
        </div>
        <figcaption className="px-1 pt-3 text-sm text-text-secondary">
          Visual overview of the documented service split. Interactive status labels remain the source of implementation truth.
        </figcaption>
      </figure>
      <div
        className="architecture-stage glass-card glass-card-clip mt-6 p-4 sm:p-5"
        data-spotlight="true"
      >
        <ArchitectureMap selectedId={selectedId} onSelect={selectNode} />
      </div>
      <ArchitectureDetails
        selected={selected}
        detailsRef={detailsRef}
        highlightCount={highlightCount}
        titleClassName="text-xl"
        className="mt-6"
      />
    </section>
  );
}
