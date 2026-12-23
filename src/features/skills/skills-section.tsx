"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { skillGroups, skillNotes } from "@/data/resume";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<(typeof skillGroups)[number]["id"]>(
    skillGroups[0].id,
  );
  const [activeSkill, setActiveSkill] = useState<string>(skillGroups[0].items[0]);

  const group = useMemo(
    () => skillGroups.find((item) => item.id === activeGroup) ?? skillGroups[0],
    [activeGroup],
  );

  return (
    <section id="skills" className="section-shell">
      <div className="page-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technology ecosystem"
          description="Only technologies listed on the resume or used in the documented projects."
        />

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {skillGroups.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === item.id}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm",
                activeGroup === item.id
                  ? "border-accent bg-accent text-[#0b0b0d]"
                  : "border-border bg-surface text-text-secondary hover:text-text",
              )}
              onClick={() => {
                setActiveGroup(item.id);
                setActiveSkill(item.items[0]);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface lg:grid lg:grid-cols-[1.25fr_0.75fr]">
          <div className="p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {group.items.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  className={cn(
                    "min-h-14 rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                    activeSkill === skill
                      ? "border-accent bg-accent/10 text-text"
                      : "border-border bg-bg-secondary text-text-secondary hover:border-accent/40 hover:text-text",
                  )}
                  onClick={() => setActiveSkill(skill)}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
          <aside className="border-t border-border bg-bg-secondary p-5 lg:border-l lg:border-t-0">
            <p className="section-kicker">Selected</p>
            <h3 className="mt-2 text-2xl font-semibold">{activeSkill}</h3>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              {skillNotes[activeSkill] ??
                `Listed under ${group.label.toLowerCase()} on the resume.`}
            </p>
            <p className="mt-3 text-xs leading-5 text-text-muted">
              No proficiency score is claimed for individual technologies.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
