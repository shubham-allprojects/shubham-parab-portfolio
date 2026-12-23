"use client";

import type { ReactNode } from "react";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { getCollectionMode } from "@/lib/collection";
import { cn } from "@/lib/utils";

type AdaptiveAccordionProps = {
  items: readonly AccordionItem[];
  defaultOpenIds?: readonly string[];
  allowMultiple?: boolean;
  className?: string;
  empty?: ReactNode;
};

export function AdaptiveAccordion({
  items,
  defaultOpenIds,
  allowMultiple,
  className,
  empty = null,
}: AdaptiveAccordionProps) {
  const mode = getCollectionMode(items.length);

  if (mode === "empty") {
    return empty;
  }

  if (mode === "single") {
    const item = items[0];
    if (!item) {
      return empty;
    }

    return (
      <section className={cn("adaptive-single", className)}>
        <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
        <div className="mt-3">{item.content}</div>
      </section>
    );
  }

  return (
    <Accordion
      items={items}
      defaultOpenIds={defaultOpenIds}
      allowMultiple={allowMultiple}
      className={className}
    />
  );
}
