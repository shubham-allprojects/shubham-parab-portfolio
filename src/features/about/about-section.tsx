import { SectionHeading } from "@/components/shared/section-heading";
import { education, professionalSummary } from "@/data/resume";

const focus = [
  ["01", "Frontend", "Typed React and Next.js interfaces with accessible interaction."],
  ["02", "Backend", "REST APIs, Java, Spring Boot, Node.js, and PostgreSQL."],
  ["03", "Enterprise", "RBAC, workflows, and service-oriented application delivery."],
] as const;

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-band">
      <div className="page-container grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
        <div>
          <SectionHeading
            index="02"
            eyebrow="About"
            title="Engineering with product context"
            description="I build full stack systems that stay maintainable after the first release."
          />
          <ol className="mt-6 space-y-0">
            {focus.map(([index, title, detail]) => (
              <li
                key={title}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-border py-4"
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
        </div>

        <div className="space-y-5 text-base leading-8 text-text-secondary">
          <p className="text-lg leading-8 text-text">{professionalSummary}</p>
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
          <div className="border-t border-border pt-5">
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
