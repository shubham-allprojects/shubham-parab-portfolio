"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechMark } from "@/components/shared/tech-mark";
import { ThemeImage } from "@/components/shared/theme-image";
import { siteConfig } from "@/config/site";
import { skillGroups, skillNotes } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const firstGroup = skillGroups[0];
  const [activeGroup, setActiveGroup] = useState(firstGroup?.id ?? "");
  const [activeSkill, setActiveSkill] = useState(firstGroup?.items[0] ?? "");
  const detailBodyRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const group = useMemo(
    () => skillGroups.find((item) => item.id === activeGroup) ?? firstGroup,
    [activeGroup, firstGroup],
  );

  useEffect(() => {
    if (detailBodyRef.current) {
      detailBodyRef.current.scrollTop = 0;
    }
  }, [activeSkill]);

  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.scrollTop = 0;
    }
  }, [activeGroup]);

  function selectGroup(id: string) {
    const next = skillGroups.find((item) => item.id === id) ?? firstGroup;
    if (!next) {
      return;
    }
    setActiveGroup(next.id);
    setActiveSkill(next.items[0] ?? "");
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (skillGroups.length === 0) {
      return;
    }
    const index = skillGroups.findIndex((item) => item.id === activeGroup);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = skillGroups[(index + 1) % skillGroups.length];
      if (next) {
        selectGroup(next.id);
      }
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next =
        skillGroups[(index - 1 + skillGroups.length) % skillGroups.length];
      if (next) {
        selectGroup(next.id);
      }
    }
  }

  return (
    <section id="skills" className="section-shell skills-stage" data-defer-atmosphere="">
      <div className="page-container relative">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="Technology ecosystem"
          description="Only technologies listed on the resume or used in the documented projects."
        />

        <figure className="skills-visual mt-5">
          <div className="illustration-mask">
            <ThemeImage
              asset={siteConfig.visuals.skillsConstellation}
              alt="Abstract constellation of connected technology nodes"
              width={1280}
              height={720}
              className="illustration-blend mx-auto h-auto w-full max-w-md object-contain"
              sizes="(max-width: 1024px) 72vw, 420px"
            />
          </div>
        </figure>

        {skillGroups.length === 0 || !group ? (
          <p className="mt-6 text-sm text-text-muted">
            Skill groups will appear here as they are added.
          </p>
        ) : (
          <>
            {skillGroups.length > 1 ? (
              <div
                className="mt-5 flex flex-wrap gap-2"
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
                        : "border-border bg-surface/70 text-text-secondary hover:border-accent/40 hover:text-text",
                    )}
                    onClick={() => selectGroup(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="skills-board mt-6 grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
              <aside className="skills-detail glass-card p-5">
                <p className="section-kicker">Selected</p>
                <div className="mt-4 flex items-center gap-3">
                  <TechMark name={activeSkill} />
                  <h3 className="text-3xl font-semibold tracking-tight">{activeSkill}</h3>
                </div>
                <div
                  ref={detailBodyRef}
                  className="skills-detail__body panel-scroll"
                  tabIndex={0}
                  aria-label={`${activeSkill} details`}
                >
                  <div key={activeSkill} className="panel-swap">
                    <p className="text-sm leading-7 text-text-secondary">
                      {skillNotes[activeSkill] ??
                        `Listed under ${group.label.toLowerCase()} on the resume.`}
                    </p>
                    <p className="mt-4 text-xs leading-5 text-text-muted">
                      No proficiency score is claimed for individual technologies.
                    </p>
                  </div>
                </div>
              </aside>

              <div
                ref={gridRef}
                role="tabpanel"
                className="skills-grid panel-scroll grid grid-cols-2 gap-2 sm:grid-cols-3"
              >
                {group.items.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    className={cn(
                      "glass-card glass-card-compact glass-card-interactive flex min-h-16 items-center gap-3 px-3 py-3 text-left text-sm",
                      activeSkill === skill
                        ? "glass-card-selected text-text"
                        : "text-text-secondary hover:text-text",
                    )}
                    onClick={() => setActiveSkill(skill)}
                  >
                    <TechMark name={skill} />
                    <span>{skill}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
