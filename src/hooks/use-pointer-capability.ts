"use client";

import { useSyncExternalStore } from "react";
import { canUseFinePointer } from "@/lib/motion";

function subscribe(onStoreChange: () => void) {
  const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  pointer.addEventListener("change", onStoreChange);
  motion.addEventListener("change", onStoreChange);
  return () => {
    pointer.removeEventListener("change", onStoreChange);
    motion.removeEventListener("change", onStoreChange);
  };
}

export function usePointerCapability() {
  return useSyncExternalStore(subscribe, canUseFinePointer, () => false);
}
