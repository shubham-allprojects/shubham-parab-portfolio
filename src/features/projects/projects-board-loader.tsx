"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";

const loadProjectsBoard = () =>
  import("./projects-board").then((mod) => mod.ProjectsBoard);

export function ProjectsBoardLoader({ fallback }: { fallback: ReactNode }) {
  return (
    <DeferredLoader
      hashId="projects"
      fallback={fallback}
      load={loadProjectsBoard}
    />
  );
}
