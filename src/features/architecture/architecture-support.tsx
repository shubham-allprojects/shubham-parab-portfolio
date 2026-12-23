import {
  architectureNodes,
  architectureRequestPath,
  architectureRuntime,
  architectureStatusLabel,
  type ArchitectureNode,
} from "@/data/architecture";
import { nexflowCaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

function requestStepId(selected: ArchitectureNode) {
  if (selected.group === "service") {
    return "service";
  }
  if (selected.group === "client") {
    return "web";
  }
  if (selected.group === "edge") {
    return "gateway";
  }
  if (selected.id === "postgres") {
    return "postgres";
  }
  return null;
}

export function ArchitectureSupport({ selected }: { selected: ArchitectureNode }) {
  const activeStep = requestStepId(selected);
  const counts = {
    implemented: architectureNodes.filter((node) => node.status === "implemented")
      .length,
    prepared: architectureNodes.filter((node) => node.status === "prepared").length,
    planned: architectureNodes.filter((node) => node.status === "planned").length,
  };

  return (
    <div className="architecture-support">
      <section className="glass-card p-4">
        <p className="section-kicker">Request path</p>
        <p className="mt-2 text-sm leading-6 text-text-secondary">
          The Next.js frontend talks to backend services through the API gateway.
          Each service owns its PostgreSQL data.
        </p>
        <ol className="architecture-path mt-3">
          {architectureRequestPath.map((step, index) => {
            const active = activeStep === step.id;
            const label =
              step.id === "service" && selected.group === "service"
                ? selected.label
                : step.label;

            return (
              <li key={step.id} className="architecture-path__step">
                {index > 0 ? (
                  <span className="architecture-path__line" aria-hidden="true" />
                ) : null}
                <span
                  className={cn(
                    "architecture-path__node",
                    active && "is-active",
                  )}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
        {selected.status !== "implemented" ? (
          <p className="mt-3 text-xs leading-5 text-text-muted">
            {selected.label} is labeled {architectureStatusLabel[selected.status].toLowerCase()} and is not part of the implemented request path yet.
          </p>
        ) : null}
      </section>

      <section className="glass-card p-4">
        <p className="section-kicker">Implementation snapshot</p>
        <dl className="architecture-counts mt-3">
          <div>
            <dt>Implemented</dt>
            <dd>{counts.implemented}</dd>
          </div>
          <div>
            <dt>Prepared locally</dt>
            <dd>{counts.prepared}</dd>
          </div>
          <div>
            <dt>Planned</dt>
            <dd>{counts.planned}</dd>
          </div>
        </dl>
      </section>

      <section className="glass-card p-4">
        <p className="section-kicker">Local and production</p>
        <dl className="architecture-runtime mt-3">
          {architectureRuntime.map((item) => (
            <div key={item.id}>
              <dt>{item.label}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export function ArchitectureNotes() {
  return (
    <section className="architecture-notes glass-card mt-4 p-5">
      <p className="section-kicker">Documented boundaries</p>
      <ul className="architecture-notes__list mt-3">
        {nexflowCaseStudy.architectureNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
