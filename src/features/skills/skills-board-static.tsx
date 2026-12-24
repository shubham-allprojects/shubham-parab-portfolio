import { TechMark } from "@/components/shared/tech-mark";
import { skillGroups, skillNotes } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsBoardStatic() {
  const group = skillGroups[0];
  const activeSkill = group?.items[0] ?? "";

  if (!group || !activeSkill) {
    return (
      <p className="mt-6 text-sm text-text-muted">
        Skill groups will appear here as they are added.
      </p>
    );
  }

  return (
    <>
      {skillGroups.length > 1 ? (
        <div
          className="mt-5 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          {skillGroups.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === group.id}
              disabled
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm transition-colors",
                item.id === group.id
                  ? "border-accent bg-accent text-[#0b0b0d]"
                  : "border-border bg-surface/70 text-text-secondary",
              )}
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
            className="skills-detail__body panel-scroll"
            tabIndex={0}
            aria-label={`${activeSkill} details`}
          >
            <div className="panel-swap">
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
          role="tabpanel"
          className="skills-grid panel-scroll grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {group.items.map((skill) => (
            <button
              key={skill}
              type="button"
              disabled
              className={cn(
                "glass-card glass-card-compact glass-card-interactive flex min-h-16 items-center gap-3 px-3 py-3 text-left text-sm",
                activeSkill === skill
                  ? "glass-card-selected text-text"
                  : "text-text-secondary",
              )}
            >
              <TechMark name={skill} />
              <span>{skill}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
