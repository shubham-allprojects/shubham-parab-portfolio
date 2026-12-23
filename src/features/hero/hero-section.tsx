import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { professionalSummary } from "@/data/resume";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  return (
    <section id="home" className="section-shell px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">
            Full Stack Engineer
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-text sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {siteConfig.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-text-secondary">
            Building scalable digital products through modern frontend engineering,
            backend development, and thoughtful software architecture.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-text-muted">
            {professionalSummary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ["4.3+", "Years of experience"],
              ["React + Java", "Full stack delivery"],
              ["Enterprise", "RBAC and workflows"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-border bg-surface px-4 py-3">
                <dt className="text-xs text-text-muted">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-text">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-5">
          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-[var(--shadow)]">
            <Image
              src={siteConfig.profileImage}
              alt="Portrait of Shubham Parab"
              width={889}
              height={1024}
              priority
              className="h-[28rem] w-full object-cover object-[center_18%]"
              sizes="(max-width: 1024px) 100vw, 420px"
            />
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
