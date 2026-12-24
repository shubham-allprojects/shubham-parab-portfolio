import { ChevronDown } from "lucide-react";
import { nexflowCaseStudy, type NexflowNoteKey } from "@/data/projects";

function NoteList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3 text-sm leading-7 text-text-secondary">
      {items.map((item) => (
        <li key={item} className="border-l border-accent/45 pl-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

function notesFor(key: NexflowNoteKey) {
  return nexflowCaseStudy[key];
}

export function CaseStudyNotesStatic() {
  const tabs = nexflowCaseStudy.noteTabs;
  const active = tabs[0];
  if (!active) {
    return null;
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold tracking-tight">Engineering notes</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">
        Open a topic for the documented objectives, decisions, and constraints.
      </p>
      <div className="tabs mt-5">
        <div className="tabs-list" role="tablist" aria-label="NEXFLOW engineering notes">
          {tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={entry.id === active.id}
              disabled
              className={entry.id === active.id ? "tabs-tab is-active" : "tabs-tab"}
            >
              {entry.label}
            </button>
          ))}
        </div>
        <div className="tabs-panel" role="tabpanel">
          <div className="accordion">
            {active.groups.map((group, index) => {
              const open = index === 0;
              return (
                <div key={group.id} className="accordion-item">
                  <h3>
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={open}
                      disabled
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={open ? "accordion-icon size-4 is-open" : "accordion-icon size-4"}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    className="accordion-panel"
                    data-open={open ? "true" : "false"}
                    aria-hidden={!open}
                  >
                    <div className="accordion-panel__inner">
                      <NoteList items={notesFor(group.itemsKey)} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
