"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";

const loadArchitectureBoard = () =>
  import("./architecture-board").then((mod) => mod.ArchitectureBoard);

export function ArchitectureBoardLoader({ fallback }: { fallback: ReactNode }) {
  return (
    <DeferredLoader
      hashId="architecture"
      fallback={fallback}
      load={loadArchitectureBoard}
    />
  );
}
