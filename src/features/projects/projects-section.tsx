import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { resumeProjects } from "@/data/resume";
import { NexflowPreview } from "./nexflow-preview";

export function ProjectsSection() {
  const flagship = projects.find((project) => project.slug === "nexflow");
  const uvxcel = projects.find((project) => project.slug === "uvxcel");
  const dms = resumeProjects.find((project) =>
    project.name.startsWith("DMS Workflow"),
  );

  return (
    <section id="projects" className="section-shell">
      <div className="page-container">
        <SectionHeading
          index="05"
          eyebrow="Projects"
          title="Selected work"
          description="NEXFLOW is the flagship engineering project. UVXCEL is the live website. DMS is listed because it appears on the resume."
        />

        {flagship ? (
          <article className="mt-6 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[var(--shadow)]">
            <NexflowPreview />
            <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="section-kicker">{flagship.eyebrow}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">
                  {flagship.name}
                </h3>
                <p className="mt-4 text-base leading-7 text-text-secondary">
                  {flagship.summary}
                </p>
                <p className="mt-3 text-sm leading-7 text-text-muted">
                  {flagship.contribution}
                </p>
              </div>
              <div>
                <ul className="space-y-2 text-sm leading-6 text-text-secondary">
                  {flagship.highlights.map((highlight) => (
                    <li key={highlight} className="border-l border-accent/50 pl-3">
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {flagship.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {flagship.links.map((link) => (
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
        ) : null}

        {uvxcel ? (
          <article className="mt-8 grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="order-2 lg:order-1">
              <p className="section-kicker">{uvxcel.eyebrow}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                {uvxcel.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {uvxcel.summary}
              </p>
              <p className="mt-2 text-sm leading-7 text-text-muted">
                {uvxcel.contribution}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {uvxcel.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                {uvxcel.links.map((link) => (
                  <ButtonLink key={link.href} href={link.href} external={link.external}>
                    {link.label}
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </ButtonLink>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <BrowserFrame label="uvxcel.com">
                <Image
                  src={uvxcel.preview.src}
                  alt={uvxcel.preview.alt}
                  width={uvxcel.preview.width}
                  height={uvxcel.preview.height}
                  className="aspect-[16/10] h-auto w-full object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
              </BrowserFrame>
            </div>
          </article>
        ) : null}

        {dms ? (
          <aside className="mt-8 border-t border-border pt-6">
            <p className="section-kicker">Also on the resume</p>
            <h3 className="mt-2 text-xl font-semibold">{dms.name}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-text-secondary">
              {dms.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {dms.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-text-muted">
              No public demo or source-code link is published for this project.
            </p>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
