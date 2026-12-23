"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { architectureNodes } from "@/data/architecture";

function afterScrollSettles(onSettled: () => void) {
  let cancelled = false;
  let frame = 0;
  let timeout = 0;
  let lastY = window.scrollY;
  let stableFrames = 0;
  let seenMotion = false;
  const startedAt = performance.now();

  const finish = () => {
    if (cancelled) {
      return;
    }

    cancelled = true;
    window.removeEventListener("scrollend", finish);
    window.cancelAnimationFrame(frame);
    window.clearTimeout(timeout);
    onSettled();
  };

  const poll = () => {
    if (cancelled) {
      return;
    }

    const y = window.scrollY;
    if (Math.abs(y - lastY) > 1) {
      seenMotion = true;
      stableFrames = 0;
      lastY = y;
    } else {
      stableFrames += 1;
    }

    const elapsed = performance.now() - startedAt;
    if (
      (seenMotion && stableFrames >= 6) ||
      (!seenMotion && elapsed > 180 && stableFrames >= 6)
    ) {
      finish();
      return;
    }

    frame = window.requestAnimationFrame(poll);
  };

  window.addEventListener("scrollend", finish, { once: true });
  timeout = window.setTimeout(finish, 1400);
  frame = window.requestAnimationFrame(poll);

  return () => {
    cancelled = true;
    window.removeEventListener("scrollend", finish);
    window.cancelAnimationFrame(frame);
    window.clearTimeout(timeout);
  };
}

export function useArchitectureSelection() {
  const [selectedId, setSelectedId] = useState(architectureNodes[0]?.id ?? "");
  const [highlightCount, setHighlightCount] = useState(0);
  const detailsRef = useRef<HTMLElement>(null);
  const scrollWaitCleanup = useRef<(() => void) | null>(null);
  const selected = useMemo(
    () =>
      architectureNodes.find((node) => node.id === selectedId) ??
      architectureNodes[0],
    [selectedId],
  );

  useEffect(() => {
    return () => {
      scrollWaitCleanup.current?.();
    };
  }, []);

  const selectNode = useCallback((id: string, options?: { scroll?: boolean }) => {
    setSelectedId(id);

    if (options?.scroll === false) {
      return;
    }

    requestAnimationFrame(() => {
      const details = detailsRef.current;
      if (!details) {
        return;
      }

      const rect = details.getBoundingClientRect();
      const alreadyVisible =
        rect.top >= 72 && rect.bottom <= window.innerHeight - 24;

      if (alreadyVisible) {
        setHighlightCount((count) => count + 1);
        return;
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      details.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });

      scrollWaitCleanup.current?.();
      scrollWaitCleanup.current = afterScrollSettles(() => {
        setHighlightCount((count) => count + 1);
      });
    });
  }, []);

  return {
    selectedId,
    selected,
    detailsRef,
    highlightCount,
    selectNode,
  };
}
