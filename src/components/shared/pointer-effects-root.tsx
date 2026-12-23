"use client";

import { useEffect } from "react";
import { canUseFinePointer, clamp } from "@/lib/motion";

const MAGNET_LIMIT_X = 6;
const MAGNET_LIMIT_Y = 5;
const MAGNET_STRENGTH = 0.18;

export function PointerEffectsRoot() {
  useEffect(() => {
    if (!canUseFinePointer()) {
      return;
    }

    let magneticTarget: HTMLElement | null = null;

    const resetMagnetic = (element: HTMLElement | null) => {
      if (!element) {
        return;
      }
      element.style.transform = "";
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const nextMagnetic =
        target?.closest<HTMLElement>("[data-magnetic='true']") ?? null;
      const spotlight =
        target?.closest<HTMLElement>("[data-spotlight='true']") ?? null;

      if (magneticTarget && magneticTarget !== nextMagnetic) {
        resetMagnetic(magneticTarget);
        magneticTarget = null;
      }

      if (nextMagnetic) {
        magneticTarget = nextMagnetic;
        const rect = nextMagnetic.getBoundingClientRect();
        const offsetX = clamp(
          (event.clientX - (rect.left + rect.width / 2)) * MAGNET_STRENGTH,
          -MAGNET_LIMIT_X,
          MAGNET_LIMIT_X,
        );
        const offsetY = clamp(
          (event.clientY - (rect.top + rect.height / 2)) * MAGNET_STRENGTH,
          -MAGNET_LIMIT_Y,
          MAGNET_LIMIT_Y,
        );
        nextMagnetic.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
      }

      if (spotlight) {
        const rect = spotlight.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        spotlight.style.setProperty("--spot-x", `${x}%`);
        spotlight.style.setProperty("--spot-y", `${y}%`);
      }
    };

    const onPointerLeave = () => {
      resetMagnetic(magneticTarget);
      magneticTarget = null;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    return () => {
      resetMagnetic(magneticTarget);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return null;
}
