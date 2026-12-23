import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { resumeProjects } from "@/data/resume";
import { NexflowPreview } from "./nexflow-preview";

export function ProjectsSection() {
  const dms = resumeProjects.find((project) =>
    project.name.startsWith("DMS Workflow"),
  );

  return (
    <section id="projects" className="section-shell px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="NEXFLOW and the UVXCEL website are the primary showcases. DMS is listed because it appears on the resume."
        />

        <div className="mt-10 space-y-6">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-[var(--shadow)]"
            >
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-64 bg-[#050507]">
                  {project.slug === "nexflow" ? (
                    <NexflowPreview />
                  ) : (
                    <Image
                      src={project.preview.src}
                      alt={project.preview.alt}
                      width={project.preview.width}
                      height={project.preview.height}
                      className="h-full w-full object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 560px"
                    />
                  )}
                </div>
                <div className="p-6 sm:p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{project.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {project.summary}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-text-muted">
                    {project.contribution}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>• {highlight}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <ButtonLink
                        key={link.href}
                        href={link.href}
                        external={link.external}
                        variant={link.external ? "primary" : "secondary"}
                      >
                        {link.label}
                        {link.external ? (
                          <ExternalLink className="size-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="size-4" aria-hidden="true" />
                        )}
                      </ButtonLink>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {dms ? (
          <aside className="mt-6 rounded-[1.5rem] border border-border bg-bg-secondary p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Also on the resume
            </p>
            <h3 className="mt-2 text-xl font-semibold">{dms.name}</h3>
            <p className="mt-2 text-sm leading-7 text-text-secondary">{dms.summary}</p>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
