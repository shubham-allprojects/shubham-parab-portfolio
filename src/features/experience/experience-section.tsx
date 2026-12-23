"use client";

import { Building, CalendarDays } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { experience } from "@/data/resume";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [openId, setOpenId] = useState(experience[0]?.id ?? "");

  return (
    <section id="experience" className="section-shell px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Career timeline"
          description="Roles, dates, and responsibilities are taken from the supplied resume."
        />
        <ol className="relative mt-10 space-y-5 border-l border-border pl-6">
          {experience.map((entry) => {
            const open = openId === entry.id;
            return (
              <li key={entry.id} className="relative">
                <span className="absolute -left-[1.95rem] top-6 size-3 rounded-full bg-accent" />
                <article className="rounded-[1.5rem] border border-border bg-surface p-5">
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? "" : entry.id)}
                  >
                    <div>
                      <h3 className="text-xl font-semibold">{entry.company}</h3>
                      <p className="mt-1 flex items-center gap-2 text-sm text-text-secondary">
                        <Building className="size-4" aria-hidden="true" />
                        {entry.location}
                      </p>
                    </div>
                    <span className="text-sm text-accent">{open ? "Hide" : "Details"}</span>
                  </button>
                  <ul className="mt-4 space-y-2">
                    {entry.roles.map((role) => (
                      <li key={`${role.title}-${role.start}`} className="text-sm text-text-secondary">
                        <span className="font-medium text-text">{role.title}</span>
                        <span className="mt-1 flex items-center gap-2">
                          <CalendarDays className="size-4" aria-hidden="true" />
                          {role.start} – {role.end}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className={cn("grid transition-[grid-template-rows] duration-200", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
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
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
