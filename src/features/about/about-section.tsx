import Image from "next/image";
import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";
import { SectionHeading } from "@/components/shared/section-heading";
import { Disclosure } from "@/components/ui/disclosure";
import { siteConfig } from "@/config/site";
import {
  aboutApproach,
  aboutFocus,
  education,
  professionalSummary,
} from "@/data/resume";

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-band about-stage" data-defer-atmosphere="">
      <div className="page-container relative z-10 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-12">
        <div>
          <SectionHeading
            index="02"
            eyebrow="About"
            title="Engineering with product context"
            description="I build full stack systems that stay maintainable after the first release."
          />

          <figure
            className="portrait-frame glass-card glass-card-clip mt-6 max-w-sm"
            data-reveal=""
            data-spotlight="true"
          >
            <RevealOnScroll />
            <div className="relative aspect-[4/5] bg-bg-secondary">
              <Image
                src={siteConfig.profileImage}
                alt="Portrait of Shubham Parab"
                fill
                className="object-cover object-[center_12%]"
                sizes="(max-width: 640px) 84vw, 360px"
              />
              <div aria-hidden="true" className="portrait-vignette" />
            </div>
            <figcaption className="flex items-end justify-between gap-3 border-t border-border px-4 py-3">
              <div>
                <p className="text-sm font-semibold tracking-tight text-text">
                  {siteConfig.name}
                </p>
                <p className="mt-0.5 text-xs text-text-muted">Full Stack Engineer</p>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                India
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="space-y-5 text-base leading-8 text-text-secondary">
          <p className="text-lg leading-8 text-text">{professionalSummary}</p>

          <Disclosure summary="Working approach">
            <div className="space-y-4 text-sm leading-7 text-text-secondary">
              {aboutApproach.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Disclosure>

          <ol className="space-y-0">
            {aboutFocus.map(([index, title, detail]) => (
              <li
                key={title}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-border py-3"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-accent">
                  {index}
                </span>
                <div>
                  <p className="text-sm font-semibold text-text">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-text-secondary">{detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="border-t border-border pt-4">
            <p className="section-kicker">Education</p>
            <p className="mt-2 text-base font-medium text-text">{education.degree}</p>
            <p className="mt-1 text-sm text-text-secondary">
              {education.school} · {education.year}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
