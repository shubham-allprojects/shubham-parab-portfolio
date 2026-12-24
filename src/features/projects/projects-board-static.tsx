import {
  projectCategories,
  projects,
} from "@/data/projects";
import { FeaturedProjectCard, SecondaryProjectCard } from "./project-cards";

export function ProjectsBoardStatic() {
  const filters = [
    { id: "all", label: "All" },
    ...projectCategories.filter((category) =>
      projects.some((project) => project.category === category.id),
    ),
  ];
  const featured = projects.filter((project) => project.featured);
  const secondary = projects.filter((project) => !project.featured);

  if (projects.length === 0) {
    return (
      <p className="mt-6 text-sm text-text-muted">
        Project entries will appear here as they are added.
      </p>
    );
  }

  return (
    <div>
      <div className="filter-chips mt-6" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === "all" ? "filter-chip is-active" : "filter-chip"}
            aria-pressed={item.id === "all"}
            disabled
          >
            {item.label}
          </button>
        ))}
      </div>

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
