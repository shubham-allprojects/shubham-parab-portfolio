"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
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

  function selectGroup(id: (typeof skillGroups)[number]["id"]) {
    const next = skillGroups.find((item) => item.id === id) ?? skillGroups[0];
    setActiveGroup(next.id);
    setActiveSkill(next.items[0]);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = skillGroups.findIndex((item) => item.id === activeGroup);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectGroup(skillGroups[(index + 1) % skillGroups.length].id);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectGroup(skillGroups[(index - 1 + skillGroups.length) % skillGroups.length].id);
    }
  }

  return (
    <section id="skills" className="section-shell">
      <div className="page-container">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="Technology ecosystem"
          description="Only technologies listed on the resume or used in the documented projects."
        />

        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Skill categories"
          onKeyDown={onTabKeyDown}
        >
          {skillGroups.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === item.id}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm transition-colors",
                activeGroup === item.id
                  ? "border-accent bg-accent text-[#0b0b0d]"
                  : "border-border bg-transparent text-text-secondary hover:border-accent/40 hover:text-text",
              )}
              onClick={() => selectGroup(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <aside className="border-t border-border pt-6 lg:sticky lg:top-8">
            <p className="section-kicker">Selected</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight">{activeSkill}</h3>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              {skillNotes[activeSkill] ??
                `Listed under ${group.label.toLowerCase()} on the resume.`}
            </p>
            <p className="mt-4 text-xs leading-5 text-text-muted">
              No proficiency score is claimed for individual technologies.
            </p>
          </aside>

          <div
            role="tabpanel"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {group.items.map((skill) => (
              <button
                key={skill}
                type="button"
                className={cn(
                  "min-h-16 rounded-[var(--radius-md)] border px-4 py-3 text-left text-sm transition-[border-color,background-color,transform] duration-200",
                  activeSkill === skill
                    ? "border-accent bg-accent/10 text-text"
                    : "border-border bg-surface text-text-secondary hover:border-accent/40 hover:text-text",
                )}
                onClick={() => setActiveSkill(skill)}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
