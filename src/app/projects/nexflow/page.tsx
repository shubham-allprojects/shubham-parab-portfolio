import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { nexflowCaseStudy } from "@/data/projects";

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
    <section className="rounded-[1.5rem] border border-border bg-surface p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-text-secondary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function NexflowCaseStudyPage() {
  return (
    <article className="px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <ButtonLink href="/#projects" variant="ghost" className="px-0">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to projects
        </ButtonLink>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Project case study · Demo
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">NEXFLOW</h1>
        <p className="mt-4 text-lg leading-8 text-text-secondary">
          {nexflowCaseStudy.overview}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={siteConfig.nexflowDemo} external>
            View demonstration
            <ExternalLink className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5">
          <section className="rounded-[1.5rem] border border-border bg-surface p-6">
            <h2 className="text-xl font-semibold">Problem</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {nexflowCaseStudy.problem}
            </p>
          </section>
          <section className="rounded-[1.5rem] border border-border bg-surface p-6">
            <h2 className="text-xl font-semibold">Solution</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {nexflowCaseStudy.solution}
            </p>
          </section>
          <CaseList title="Product objectives" items={nexflowCaseStudy.objectives} />
          <CaseList
            title="Implemented features"
            items={nexflowCaseStudy.implementedFeatures}
          />
          <CaseList
            title="Documented, not yet implemented"
            items={nexflowCaseStudy.notYetImplemented}
          />
          <CaseList title="Architecture" items={nexflowCaseStudy.architectureNotes} />
          <CaseList
            title="Engineering decisions"
            items={nexflowCaseStudy.engineeringDecisions}
          />
          <CaseList title="Security considerations" items={nexflowCaseStudy.security} />
          <CaseList title="Challenges" items={nexflowCaseStudy.challenges} />
          <CaseList title="Development approach" items={nexflowCaseStudy.approach} />
          <CaseList title="Results and learnings" items={nexflowCaseStudy.learnings} />
        </div>
      </div>
    </article>
  );
}
