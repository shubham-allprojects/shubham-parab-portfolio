import { ArrowRight, Download, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { professionalSummary } from "@/data/resume";
import { HeroVisual } from "./hero-visual";

const facts = [
  ["4.3+", "Years of experience"],
  ["React + Java", "Full stack delivery"],
  ["Enterprise", "RBAC and workflows"],
] as const;

export function HeroSection() {
  return (
    <section id="home" className="section-shell hero-stage px-0 pb-16 pt-8 lg:pt-10">
      <div className="page-container relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.92fr)] lg:gap-16">
        <div className="reveal max-w-xl">
          <p className="section-kicker">Full Stack Engineer</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 text-lg leading-8 text-text-secondary">
            Building scalable digital products through modern frontend engineering,
            backend development, and thoughtful software architecture.
          </p>
          <p className="mt-3 text-sm leading-7 text-text-muted">{professionalSummary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/#projects">
              View projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={siteConfig.resumePath}
              download={siteConfig.resumeFileName}
              variant="secondary"
            >
              <Download className="size-4" aria-hidden="true" />
              Download resume
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              <Mail className="size-4" aria-hidden="true" />
              Get in touch
            </ButtonLink>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-2">
            {facts.map(([value, label]) => (
              <div key={label} className="surface-card px-3 py-3">
                <dt className="text-xs text-text-muted">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-text">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal w-full lg:justify-self-end">
          <HeroVisual />
        </div>
      </div>

    </section>
  );
}
