import { Building, CalendarDays, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { experience } from "@/data/resume";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <div className="page-container">
        <SectionHeading
          eyebrow="Experience"
          title="Career timeline"
          description="Roles, dates, and responsibilities are taken from the supplied resume."
        />
        <ol className="relative mt-8 space-y-4 border-l border-border pl-6">
          {experience.map((entry) => (
            <li key={entry.id} className="relative">
              <span className="absolute -left-[1.9rem] top-6 size-2.5 rounded-full bg-accent" />
              <article className="surface-card p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{entry.company}</h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-text-secondary">
                      <MapPin className="size-4" aria-hidden="true" />
                      {entry.location}
                    </p>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-accent">
                    <Building className="size-4" aria-hidden="true" />
                    {entry.roles.length} {entry.roles.length === 1 ? "role" : "roles"}
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {entry.roles.map((role) => (
                    <li key={`${role.title}-${role.start}`} className="text-sm">
                      <span className="font-medium text-text">{role.title}</span>
                      <span className="mt-1 flex items-center gap-2 text-text-secondary">
                        <CalendarDays className="size-4" aria-hidden="true" />
                        {role.start} – {role.end}
                      </span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-text-secondary">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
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
