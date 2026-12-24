import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { NexflowLogo } from "@/components/shared/nexflow-logo";
import { ButtonLink } from "@/components/ui/button";
import { CaseStudyArchitectureLoader } from "@/features/projects/case-study-architecture-loader";
import { CaseStudyArchitectureStatic } from "@/features/projects/case-study-architecture-static";
import { StatusPanel } from "@/features/projects/case-study-lists";
import { CaseStudyNotesLoader } from "@/features/projects/case-study-notes-loader";
import { CaseStudyNotesStatic } from "@/features/projects/case-study-notes-static";
import { ScreenshotGalleryLoader } from "@/features/projects/screenshot-gallery-loader";
import { ScreenshotGalleryStatic } from "@/features/projects/screenshot-gallery-static";
import { nexflowCaseStudy, nexflowScreenshots, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "NEXFLOW case study",
  description:
    "Case study for NEXFLOW, a multi-tenant enterprise workflow automation and business operations platform.",
  alternates: {
    canonical: "/projects/nexflow",
  },
};

export default function NexflowCaseStudyPage() {
  const project = projects.find((item) => item.slug === "nexflow");

  return (
    <article className="section-shell case-study-shell case-study-stage" data-defer-atmosphere="">
      <div className="page-container relative max-w-5xl">
        <ButtonLink href="/#projects" variant="ghost" padding="none">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to projects
        </ButtonLink>

        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Project case study · Demo</p>
            <div className="mt-3">
              <NexflowLogo preload />
            </div>
            <h1 className="display-title mt-4">NEXFLOW</h1>
            <p className="editorial-lead mt-4">{nexflowCaseStudy.overview}</p>
          </div>
          <ButtonLink href={siteConfig.nexflowDemo} external magnetic>
            View demonstration
            <ExternalLink className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {project?.preview ? (
          <figure className="mt-8">
            <BrowserFrame label="NEXFLOW demonstration">
              <Image
                src={project.preview.src}
                alt={project.preview.alt}
                width={project.preview.width}
                height={project.preview.height}
                preload
                fetchPriority="high"
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </BrowserFrame>
            <figcaption className="mt-3 text-sm text-text-muted">
              Dark-theme dashboard from the product demonstration.
            </figcaption>
          </figure>
        ) : null}

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Problem and context</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {nexflowCaseStudy.problem}
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Product objective</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {nexflowCaseStudy.solution}
            </p>
          </section>
        </div>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight">Product screens</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">
            These screenshots are taken from the NEXFLOW product demonstration. The
            workspace shown is demo data and is not presented as production metrics.
            Select a screen to enlarge it.
          </p>
          <ScreenshotGalleryLoader
            screenshots={nexflowScreenshots}
            label="NEXFLOW product screens"
            fallback={
              <ScreenshotGalleryStatic
                screenshots={nexflowScreenshots}
                label="NEXFLOW product screens"
              />
            }
          />
        </section>

        <CaseStudyArchitectureLoader fallback={<CaseStudyArchitectureStatic />} />

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <StatusPanel
            title="Implemented features"
            items={nexflowCaseStudy.implementedFeatures}
            tone="implemented"
          />
          <StatusPanel
            title="Documented, not yet implemented"
            items={nexflowCaseStudy.notYetImplemented}
            tone="planned"
          />
        </div>

        <CaseStudyNotesLoader fallback={<CaseStudyNotesStatic />} />

        {project ? (
          <div className="mt-8 border-t border-border pt-6">
            <p className="section-kicker">Technology stack</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
