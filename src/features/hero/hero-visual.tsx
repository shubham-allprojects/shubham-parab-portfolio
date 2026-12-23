"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const nodes = [
  {
    id: "react",
    label: "React / Next.js",
    detail: "Typed frontend delivery with React, Next.js, and TypeScript.",
  },
  {
    id: "java",
    label: "Java / Spring Boot",
    detail: "Backend services and enterprise APIs with Java and Spring Boot.",
  },
  {
    id: "api",
    label: "REST APIs",
    detail: "REST integrations across frontend and backend systems.",
  },
  {
    id: "db",
    label: "PostgreSQL",
    detail: "Relational data modeling and persistence with PostgreSQL.",
  },
  {
    id: "infra",
    label: "Docker / AWS",
    detail: "Containerized delivery and AWS infrastructure work from the resume.",
  },
] as const;

export function HeroVisual() {
  const [active, setActive] = useState<(typeof nodes)[number]["id"]>("react");
  const current = nodes.find((node) => node.id === active) ?? nodes[0];

  return (
    <div className="rounded-[1.5rem] border border-border bg-surface p-5 shadow-[var(--shadow)]">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
        Engineering focus
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className={cn(
              "rounded-2xl border px-3 py-3 text-left text-sm transition-colors",
              active === node.id
                ? "border-accent bg-accent text-[#0b0b0d]"
                : "border-border bg-bg-secondary text-text-secondary hover:border-accent/60 hover:text-text",
            )}
            onClick={() => setActive(node.id)}
          >
            {node.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-text-secondary" aria-live="polite">
        {current.detail}
      </p>
    </div>
  );
}
