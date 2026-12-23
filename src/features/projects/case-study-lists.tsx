type CaseListProps = {
  title: string;
  items: readonly string[];
};

export function CaseList({ title, items }: CaseListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border pt-6">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-text-secondary">
        {items.map((item) => (
          <li key={item} className="border-l border-accent/45 pl-4">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

type StatusPanelProps = {
  title: string;
  items: readonly string[];
  tone: "implemented" | "planned";
};

export function StatusPanel({ title, items, tone }: StatusPanelProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="glass-card glass-card-interactive p-5 sm:p-6">
      <p className="section-kicker">
        {tone === "implemented" ? "Implemented" : "Planned / documented"}
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-text-secondary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
