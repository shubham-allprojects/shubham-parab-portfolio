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
    <section id="home" className="section-shell hero-stage px-0">
      <div className="page-container relative z-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(18rem,0.88fr)] lg:gap-x-14">
        <div className="contents lg:col-start-1 lg:flex lg:max-w-2xl lg:flex-col">
          <div className="reveal max-w-2xl">
            <p className="section-kicker">Full Stack Engineer</p>
            <h1 className="display-title mt-4 text-text">{siteConfig.name}</h1>
            <p className="editorial-lead mt-5">
              Building scalable digital products through modern frontend engineering,
              backend development, and thoughtful software architecture.
            </p>
          </div>

          <div className="reveal order-3 max-w-2xl lg:order-none lg:mt-5">
            <p className="max-w-xl text-sm leading-7 text-text-muted">
              {professionalSummary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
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
            <dl className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
              {facts.map(([value, label]) => (
                <div key={label}>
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
        </div>

        <div className="reveal reveal-delay order-2 w-full self-start lg:order-none lg:col-start-2 lg:row-start-1 lg:justify-self-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
