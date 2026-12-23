import { ArrowRight, Download, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { heroFacts, professionalSummary } from "@/data/resume";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  return (
    <section id="home" className="section-shell hero-stage px-0">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow glow-drift" aria-hidden="true" />

      <div className="page-container relative grid items-start gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.92fr)] lg:gap-x-12">
        <div className="contents lg:col-start-1 lg:flex lg:max-w-2xl lg:flex-col">
          <div className="reveal max-w-2xl">
            <p className="availability-pill">
              Open to Full Stack Developer and Java + React roles
            </p>
            <p className="section-kicker mt-5">Full Stack Engineer</p>
            <h1 className="display-title mt-3 text-text">{siteConfig.name}</h1>
            <p className="editorial-lead mt-5">
              Building scalable digital products through modern frontend engineering,
              backend development, and thoughtful software architecture.
            </p>
          </div>

          <div className="reveal order-2 max-w-2xl lg:order-none lg:mt-5">
            <p className="max-w-xl text-sm leading-7 text-text-muted">
              {professionalSummary}
            </p>
            <p className="hero-capabilities mt-4">
              Full stack development, scalable architecture, secure systems, and
              enterprise delivery.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink href="/#projects" magnetic>
                View projects
                <ArrowRight className="project-arrow size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={siteConfig.resumePath}
                download={siteConfig.resumeFileName}
                variant="secondary"
                magnetic
              >
                <Download className="size-4" aria-hidden="true" />
                Download resume
              </ButtonLink>
              <ButtonLink href="/#contact" variant="ghost" magnetic>
                <Mail className="size-4" aria-hidden="true" />
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="order-3 w-full self-start lg:order-none lg:col-start-2 lg:row-start-1 lg:justify-self-end">
          <HeroVisual />
        </div>
      </div>

      <div className="page-container relative mt-8">
        <dl className="stat-rail glass-card glass-card-interactive">
          {heroFacts.map(([value, label]) => (
            <div key={label} className="min-w-0">
              <dt className="text-xs uppercase tracking-[0.14em] text-text-muted">
                {label}
              </dt>
              <dd className="mt-1.5 text-lg font-semibold tracking-tight text-text">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
