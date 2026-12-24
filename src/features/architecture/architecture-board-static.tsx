import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";
import { ThemeImage } from "@/components/shared/theme-image";
import { siteConfig } from "@/config/site";
import {
  architectureGroups,
  architectureNodes,
  architectureStatusLabel,
} from "@/data/architecture";
import { ArchitectureSupport } from "./architecture-support";

export function ArchitectureBoardStatic() {
  const selected = architectureNodes[0];
  if (!selected) {
    return null;
  }

  return (
    <div className="architecture-board mt-6" data-reveal="">
      <RevealOnScroll />
      <div className="architecture-aside">
        <figure className="architecture-visual">
          <div className="illustration-mask">
            <ThemeImage
              asset={siteConfig.visuals.architectureSystem}
              alt="Isometric illustration of a layered enterprise system with client, gateway, services, and data stores"
              width={1280}
              height={720}
              className="illustration-blend mx-auto h-auto w-full max-w-lg object-contain"
              sizes="(max-width: 1024px) 92vw, 480px"
            />
          </div>
          <figcaption className="px-1 pt-3 text-sm text-text-secondary">
            Full-stack architecture overview. Workflow, Kafka, Redis, and AWS remain labeled by their documented status in the map.
          </figcaption>
        </figure>

        <div className="architecture-aside__support">
          <aside
            id="architecture-details"
            className="architecture-details glass-card p-5"
          >
            <p className="section-kicker">{architectureStatusLabel[selected.status]}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              {selected.label}
            </h3>
            <div
              className="architecture-details__body panel-scroll"
              tabIndex={0}
              aria-label={`${selected.label} details`}
            >
              <p className="panel-swap max-w-3xl text-sm leading-7 text-text-secondary">
                {selected.responsibility}
              </p>
            </div>
          </aside>
          <ArchitectureSupport selected={selected} />
        </div>
      </div>

      <div
        className="architecture-stage glass-card glass-card-clip"
        data-spotlight="true"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.14),transparent_42%)]"
        />
        <div className="architecture-stage__body p-4 sm:p-5">
          <div className="architecture-map space-y-3">
            <ul className="flex flex-wrap gap-3 text-xs text-text-secondary">
              {(
                [
                  ["implemented", "bg-accent"],
                  ["prepared", "bg-amber-500"],
                  ["planned", "bg-text-muted"],
                ] as const
              ).map(([status, color]) => (
                <li key={status}>
                  <span className="inline-flex items-center gap-2">
                    <span className={`size-2 rounded-full ${color}`} />
                    {architectureStatusLabel[status]}
                  </span>
                </li>
              ))}
            </ul>
            <div className="filter-chips" role="group" aria-label="Filter architecture layers">
              <button type="button" className="filter-chip is-active" aria-pressed="true" disabled>
                All layers
              </button>
              {architectureGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed="false"
                  disabled
                >
                  {group.label}
                </button>
              ))}
            </div>
            {architectureGroups.map((group, index) => (
              <div key={group.id}>
                {index > 0 ? (
                  <div className="mx-auto mb-3 h-4 w-px bg-accent/70" aria-hidden="true" />
                ) : null}
                <div className="glass-card glass-card-nested p-3">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                    {group.label}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                    {architectureNodes
                      .filter((node) => node.group === group.id)
                      .map((node) => (
                        <button
                          key={node.id}
                          type="button"
                          disabled
                          aria-pressed={selected.id === node.id}
                          className={
                            selected.id === node.id
                              ? "glass-card glass-card-compact glass-card-interactive glass-card-selected min-h-12 px-3 py-2 text-left text-sm text-text"
                              : "glass-card glass-card-compact glass-card-interactive min-h-12 px-3 py-2 text-left text-sm text-text-secondary"
                          }
                        >
                          <span className="flex items-center gap-2 font-medium">
                            <span
                              className={
                                node.status === "implemented"
                                  ? "size-1.5 rounded-full bg-accent"
                                  : node.status === "prepared"
                                    ? "size-1.5 rounded-full bg-amber-500"
                                    : "size-1.5 rounded-full bg-text-muted"
                              }
                              aria-hidden="true"
                            />
                            {node.label}
                          </span>
                          <span className="mt-1 block text-xs text-text-muted">
                            {architectureStatusLabel[node.status]}
                          </span>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
