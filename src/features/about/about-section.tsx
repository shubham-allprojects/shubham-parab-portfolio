import { SectionHeading } from "@/components/shared/section-heading";
import { education, professionalSummary } from "@/data/resume";

const focus = [
  ["Frontend", "Typed React and Next.js interfaces with accessible interaction."],
  ["Backend", "REST APIs, Java, Spring Boot, Node.js, and PostgreSQL."],
  ["Enterprise", "RBAC, workflows, and service-oriented application delivery."],
] as const;

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="page-container grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="About"
            title="Engineering with product context"
            description="I build full stack systems that stay maintainable after the first release."
          />
          <div className="mt-6 grid gap-3">
            {focus.map(([title, detail]) => (
              <div key={title} className="surface-card px-4 py-3">
                <p className="text-sm font-semibold text-text">{title}</p>
                <p className="mt-1 text-sm leading-6 text-text-secondary">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-base leading-7 text-text-secondary">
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
          <div className="surface-card p-5">
            <p className="section-kicker">Education</p>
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
