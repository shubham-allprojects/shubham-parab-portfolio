import { SectionHeading } from "@/components/shared/section-heading";
import { experience } from "@/data/resume";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell section-band">
      <div className="page-container">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Career timeline"
          description="Roles, dates, and responsibilities are taken from the supplied resume."
        />

        <ol className="mt-8 space-y-8">
          {experience.map((entry) => (
            <li
              key={entry.id}
              className="grid gap-5 border-t border-border pt-6 lg:grid-cols-[13rem_1fr] lg:gap-10"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {entry.roles[entry.roles.length - 1]?.start} – {entry.roles[0]?.end}
                </p>
                <p className="mt-2 text-sm text-text-muted">{entry.location}</p>
              </div>

              <article>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <h3 className="text-2xl font-semibold tracking-tight">{entry.company}</h3>
                  <p className="text-sm text-text-secondary">
                    {entry.roles.length} {entry.roles.length === 1 ? "role" : "roles"}
                  </p>
                </div>

                <ul className="mt-5 space-y-3">
                  {entry.roles.map((role) => (
                    <li
                      key={`${role.title}-${role.start}`}
                      className="flex flex-col gap-1 border-l border-accent/50 pl-4 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <span className="font-medium text-text">{role.title}</span>
                      <span className="text-sm text-text-secondary">
                        {role.start} – {role.end}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 space-y-2 text-sm leading-7 text-text-secondary">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="pl-4">
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
