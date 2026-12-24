"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";

const loadSkillsBoard = () =>
  import("./skills-board").then((mod) => mod.SkillsBoard);

export function SkillsBoardLoader({ fallback }: { fallback: ReactNode }) {
  return (
    <DeferredLoader
      hashId="skills"
      fallback={fallback}
      load={loadSkillsBoard}
    />
  );
}
