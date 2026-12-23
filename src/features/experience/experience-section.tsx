import { RevealList } from "@/components/shared/scroll-reveal-root";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tooltip } from "@/components/ui/tooltip";
import { experience, experienceTermHelp } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell section-band experience-stage" data-defer-atmosphere="">
      <div className="page-container">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Career timeline"
          description="Roles, dates, and responsibilities are taken from the supplied resume."
        />

        {experience.length === 0 ? (
          <p className="mt-6 text-sm text-text-muted">
            Experience entries will appear here as they are added.
          </p>
        ) : (
          <RevealList className="timeline-rail mt-6 space-y-5">
            {experience.map((entry) => (
              <li key={entry.id} className="timeline-node">
                <article className="glass-card p-4 sm:p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                        {entry.roles[entry.roles.length - 1]?.start} – {entry.roles[0]?.end}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight">
                        {entry.company}
                      </h3>
                      <p className="mt-1 text-sm text-text-muted">{entry.location}</p>
                    </div>
                    <p className="text-sm text-text-secondary">
                      {entry.roles.length} {entry.roles.length === 1 ? "role" : "roles"}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2">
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

                  <ul className="mt-4 space-y-1.5 text-sm leading-6 text-text-secondary">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="pl-4">
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.technologies.map((tech) => {
                      const help = experienceTermHelp[tech];
                      const chip = (
                        <span className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary">
                          {tech}
                        </span>
                      );

                      return help ? (
                        <Tooltip key={tech} label={`What ${tech} means`} content={help}>
                          {chip}
                        </Tooltip>
                      ) : (
                        <span key={tech}>{chip}</span>
                      );
                    })}
                  </div>
                </article>
              </li>
            ))}
          </RevealList>
        )}
      </div>
    </section>
  );
}
