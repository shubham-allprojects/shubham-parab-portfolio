"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { skillGroups } from "@/data/resume";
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
    <section id="skills" className="section-shell px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technology ecosystem"
          description="Only technologies listed on the resume or used in the documented projects."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {skillGroups.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cn(
                "rounded-full border px-4 py-2 text-sm",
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

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.5rem] border border-border bg-surface p-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {group.items.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  className={cn(
                    "rounded-2xl border px-4 py-5 text-left text-sm transition-colors",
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
          <aside className="rounded-[1.5rem] border border-border bg-bg-secondary p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Selected
            </p>
            <h3 className="mt-3 text-2xl font-semibold">{activeSkill}</h3>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Listed under {group.label.toLowerCase()} on the resume. No proficiency
              score is claimed.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
