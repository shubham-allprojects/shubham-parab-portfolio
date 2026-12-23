"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

export type ResolvedTheme = "light" | "dark";

function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): ResolvedTheme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function getServerSnapshot(): ResolvedTheme {
  return "dark";
}

export function useResolvedTheme(): ResolvedTheme {
  const { resolvedTheme } = useTheme();
  const fromDocument = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (resolvedTheme === "light" || resolvedTheme === "dark") {
    return resolvedTheme;
  }

  return fromDocument;
}
