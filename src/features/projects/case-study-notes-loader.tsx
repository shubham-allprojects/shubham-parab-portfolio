"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";

const loadCaseStudyNotes = () =>
  import("./case-study-notes").then((mod) => mod.CaseStudyNotes);

export function CaseStudyNotesLoader({ fallback }: { fallback: ReactNode }) {
  return <DeferredLoader eager fallback={fallback} load={loadCaseStudyNotes} />;
}
