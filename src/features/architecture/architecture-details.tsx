"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { ArchitectureNode } from "@/data/architecture";
import { cn } from "@/lib/utils";
import { statusLabel } from "./architecture-map";

type ArchitectureDetailsProps = {
  selected: ArchitectureNode;
  detailsRef: RefObject<HTMLElement | null>;
  highlightCount: number;
  titleClassName?: string;
  className?: string;
};

export function ArchitectureDetails({
  selected,
  detailsRef,
  highlightCount,
  titleClassName,
  className,
}: ArchitectureDetailsProps) {
  const localRef = useRef<HTMLElement | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [selected.id]);

  useEffect(() => {
    if (highlightCount === 0) {
      return;
    }

    const details = localRef.current;
    if (!details) {
      return;
    }

    details.classList.remove("is-updated");
    void details.offsetWidth;
    details.classList.add("is-updated");
  }, [highlightCount, selected.id]);

  return (
    <aside
      ref={(node) => {
        localRef.current = node;
        detailsRef.current = node;
      }}
      id="architecture-details"
      aria-live="polite"
      aria-atomic="true"
      className={cn("architecture-details glass-card p-5", className)}
    >
      <p className="section-kicker">{statusLabel[selected.status]}</p>
      <h3
        className={cn(
          "mt-2 font-semibold tracking-tight",
          titleClassName ?? "text-2xl",
        )}
      >
        {selected.label}
      </h3>
      <div
        ref={bodyRef}
        className="architecture-details__body panel-scroll"
        tabIndex={0}
        aria-label={`${selected.label} details`}
      >
        <p key={selected.id} className="panel-swap max-w-3xl text-sm leading-7 text-text-secondary">
          {selected.responsibility}
        </p>
      </div>
    </aside>
  );
}
