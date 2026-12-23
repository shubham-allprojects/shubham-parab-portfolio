import { SectionHeading } from "@/components/shared/section-heading";
import { education, professionalSummary } from "@/data/resume";

export function AboutSection() {
  return (
    <section id="about" className="section-shell px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="About"
          title="Engineering with product context"
          description="I build full stack systems that stay maintainable after the first release."
        />
        <div className="space-y-5 text-base leading-7 text-text-secondary">
          <p>{professionalSummary}</p>
          <p>
            My work sits between interface quality and backend reliability: typed
            React and Next.js frontends, REST APIs, role-based access, and
            service-oriented enterprise applications.
          </p>
          <p>
            I care about clear ownership, honest system boundaries, and software
            that recruiters and engineering teams can inspect without marketing
            language.
          </p>
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Education
            </p>
            <p className="mt-2 font-medium text-text">{education.degree}</p>
            <p className="text-sm text-text-secondary">
              {education.school} · {education.year}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
