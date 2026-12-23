import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";
import { ThemeImage } from "@/components/shared/theme-image";
import { ButtonLink } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { ProjectPreviewFrame } from "./nexflow-preview";

function StackChips({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) {
    return null;
  }

  return (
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
            <ArrowRight className="project-arrow size-4" aria-hidden="true" />
          )}
        </ButtonLink>
      ))}
    </div>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="project-card glass-card glass-card-clip glass-card-interactive mt-6"
      data-reveal=""
      data-spotlight="true"
    >
      <RevealOnScroll />
      {project.preview ? (
        <ProjectPreviewFrame
          preview={project.preview}
          label={project.previewFrameLabel ?? `${project.name} preview`}
          caption={project.previewCaption}
        />
      ) : null}
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="section-kicker">{project.eyebrow}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-4 text-base leading-7 text-text-secondary">{project.summary}</p>
          <p className="mt-3 text-sm leading-7 text-text-muted">{project.contribution}</p>
        </div>
        <div>
          {project.highlights.length > 0 ? (
            <ul className="space-y-2 text-sm leading-6 text-text-secondary">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="border-l border-accent/50 pl-3">
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
          <StackChips items={project.stack} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function SecondaryProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="project-card glass-card glass-card-clip glass-card-interactive grid items-center gap-5 p-5"
      data-reveal=""
      data-spotlight="true"
    >
      <RevealOnScroll />
      {project.preview ? (
        <BrowserFrame label={project.name}>
          <Image
            src={project.preview.src}
            alt={project.preview.alt}
            width={project.preview.width}
            height={project.preview.height}
            className="aspect-[16/10] h-auto w-full object-cover object-top"
            sizes="(max-width: 768px) 100vw, 520px"
          />
        </BrowserFrame>
      ) : null}
      {project.visual ? (
        <figure className="dms-visual">
          <div className="illustration-mask">
            <ThemeImage
              asset={project.visual.asset}
              alt={project.visual.alt}
              width={project.visual.width}
              height={project.visual.height}
              className="illustration-blend h-auto w-full object-contain"
              sizes="(max-width: 768px) 92vw, 420px"
            />
          </div>
        </figure>
      ) : null}
      <div>
        <p className="section-kicker">{project.eyebrow}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-3 text-sm leading-7 text-text-secondary">{project.summary}</p>
        {project.preview ? (
          <p className="mt-2 text-sm leading-7 text-text-muted">{project.contribution}</p>
        ) : null}
        <StackChips items={project.stack} />
        <ProjectLinks project={project} />
        {project.unpublishedNote ? (
          <p className="mt-3 text-xs text-text-muted">{project.unpublishedNote}</p>
        ) : null}
      </div>
    </article>
  );
}
