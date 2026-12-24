"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";

const loadCaseStudyArchitecture = () =>
  import("./case-study-architecture").then((mod) => mod.CaseStudyArchitecture);

export function CaseStudyArchitectureLoader({
  fallback,
}: {
  fallback: ReactNode;
}) {
  return (
    <DeferredLoader eager fallback={fallback} load={loadCaseStudyArchitecture} />
  );
}
