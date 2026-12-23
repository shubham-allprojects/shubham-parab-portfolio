"use client";

import { useMemo, useState } from "react";
import { FilterChips } from "@/components/ui/filter-chips";
import {
  projectCategories,
  projects,
  type Project,
} from "@/data/projects";
import { FeaturedProjectCard, SecondaryProjectCard } from "./project-cards";

export function ProjectsBoard() {
  const filters = useMemo(
    () => [
      { id: "all", label: "All" },
      ...projectCategories.filter((category) =>
        projects.some((project) => project.category === category.id),
      ),
    ],
    [],
  );
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );
  const featured = visible.filter((project) => project.featured);
  const secondary = visible.filter((project) => !project.featured);

  if (projects.length === 0) {
    return (
      <p className="mt-6 text-sm text-text-muted">
        Project entries will appear here as they are added.
      </p>
    );
  }

  return (
    <div>
      <FilterChips
        className="mt-6"
        items={filters}
        value={filter}
        onValueChange={setFilter}
        label="Filter projects"
      />

      {visible.length === 0 ? (
        <p className="mt-6 text-sm text-text-muted">
          No projects match this filter.
        </p>
      ) : null}

      {featured.map((project) => (
        <FeaturedProjectCard key={project.slug} project={project} />
      ))}

      {secondary.length > 0 ? (
        <div className={secondary.length > 1 ? "project-showcase mt-6" : "mt-6"}>
          {secondary.map((project) => (
            <SecondaryProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export type { Project };
