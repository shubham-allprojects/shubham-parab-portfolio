import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NexflowLogo } from "@/components/shared/nexflow-logo";
import { ButtonLink } from "@/components/ui/button";
import { architectureGroups, architectureNodes } from "@/data/architecture";
import { nexflowCaseStudy, nexflowScreenshots, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "NEXFLOW case study",
  description:
    "Case study for NEXFLOW, a multi-tenant enterprise workflow automation and business operations platform.",
  alternates: {
    canonical: "/projects/nexflow",
  },
};

function CaseList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <section className="surface-card p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-text-secondary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function NexflowCaseStudyPage() {
  const project = projects.find((item) => item.slug === "nexflow");

  return (
    <article className="section-shell">
      <div className="page-container max-w-5xl">
        <ButtonLink href="/#projects" variant="ghost" className="px-0">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to projects
        </ButtonLink>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Project case study · Demo</p>
            <div className="mt-3">
              <NexflowLogo />
            </div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">NEXFLOW</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-text-secondary">
              {nexflowCaseStudy.overview}
            </p>
          </div>
          <ButtonLink href={siteConfig.nexflowDemo} external>
            View demonstration
            <ExternalLink className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {project ? (
          <figure className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-black">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="size-2 rounded-full bg-zinc-500" />
              <span className="size-2 rounded-full bg-zinc-500" />
              <span className="size-2 rounded-full bg-zinc-500" />
              <span className="ml-2 truncate font-mono text-[11px] text-zinc-400">
                NEXFLOW demonstration
              </span>
            </div>
            <Image
              src={project.preview.src}
              alt={project.preview.alt}
              width={project.preview.width}
              height={project.preview.height}
              preload
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 960px"
            />
            <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-zinc-400">
              Dark-theme dashboard from the product demonstration.
            </figcaption>
          </figure>
        ) : null}

        <section className="mt-8">
          <h2 className="text-lg font-semibold">Product screens</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-text-secondary">
            These screenshots are taken from the NEXFLOW product demonstration. The
            workspace shown is demo data and is not presented as production metrics.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {nexflowScreenshots.map((screenshot) => (
              <figure
                key={screenshot.src}
                className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
              >
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  className="h-auto w-full"
                  sizes="(max-width: 768px) 100vw, 480px"
                />
                <figcaption className="border-t border-border px-4 py-3 text-sm text-text-secondary">
                  {screenshot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <section className="surface-card p-5">
            <h2 className="text-lg font-semibold">Problem and context</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {nexflowCaseStudy.problem}
            </p>
          </section>
          <section className="surface-card p-5">
            <h2 className="text-lg font-semibold">Product objective</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {nexflowCaseStudy.solution}
            </p>
          </section>
        </div>

        <section className="surface-card mt-4 p-5">
          <h2 className="text-lg font-semibold">Architecture</h2>
          <div className="mt-4 grid items-start gap-3 md:grid-cols-2 xl:grid-cols-5">
            {architectureGroups.map((group) => (
              <div key={group.id} className="rounded-xl border border-border bg-bg-secondary p-3">
                <p className="section-kicker">{group.label}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-text-secondary">
                  {architectureNodes
                    .filter((node) => node.group === group.id)
                    .map((node) => (
                      <li key={node.id}>
                        {node.label}
                        <span className="mt-0.5 block text-xs text-text-muted">
                          {node.status === "implemented"
                            ? "Implemented"
                            : node.status === "prepared"
                              ? "Prepared locally"
                              : "Planned"}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <CaseList title="Product objectives" items={nexflowCaseStudy.objectives} />
          <CaseList
            title="Implemented features"
            items={nexflowCaseStudy.implementedFeatures}
          />
          <CaseList
            title="Documented, not yet implemented"
            items={nexflowCaseStudy.notYetImplemented}
          />
          <CaseList title="Architecture notes" items={nexflowCaseStudy.architectureNotes} />
          <CaseList
            title="Technology decisions"
            items={nexflowCaseStudy.engineeringDecisions}
          />
          <CaseList title="Security considerations" items={nexflowCaseStudy.security} />
          <CaseList title="Engineering challenges" items={nexflowCaseStudy.challenges} />
          <CaseList title="Development approach" items={nexflowCaseStudy.approach} />
        </div>

        <CaseList title="Results and learnings" items={nexflowCaseStudy.learnings} />

        {project ? (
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
        ) : null}
      </div>
    </article>
  );
}
