"use client";

import { useState } from "react";
import { AdaptiveAccordion } from "@/components/ui/adaptive-accordion";
import { Tabs } from "@/components/ui/tabs";
import { nexflowCaseStudy, type NexflowNoteKey } from "@/data/projects";

function NoteList({ items }: { items: readonly string[] }) {
  if (items.length === 0) {
    return null;
  }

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

export function CaseStudyNotes() {
  const tabs = nexflowCaseStudy.noteTabs;
  const [tab, setTab] = useState<string>(tabs[0]?.id ?? "");
  const tabCount: number = tabs.length;

  if (tabCount === 0) {
    return null;
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold tracking-tight">Engineering notes</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">
        Open a topic for the documented objectives, decisions, and constraints.
      </p>
      <Tabs
        className="mt-5"
        label="NEXFLOW engineering notes"
        value={tab}
        onValueChange={setTab}
        items={tabs.map((entry) => ({
          id: entry.id,
          label: entry.label,
          content: (
            <AdaptiveAccordion
              defaultOpenIds={entry.groups[0] ? [entry.groups[0].id] : []}
              items={entry.groups.map((group) => ({
                id: group.id,
                title: group.title,
                content: <NoteList items={notesFor(group.itemsKey)} />,
              }))}
            />
          ),
        }))}
      />
    </section>
  );
}
