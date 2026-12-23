"use client";

import { useEffect, useRef, useState } from "react";
import {
  CARD_SELECTOR,
  canUseSignatureCursor,
  clamp,
  clampToViewport,
  resolveCursorMode,
  type CursorMode,
} from "@/lib/signature-cursor";

const RING_EASE = 0.18;
const DOT_EASE = 0.42;
const MAGNET_STRENGTH = 0.12;
const MAGNET_LIMIT = 10;

export function SignatureCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      setEnabled(canUseSignatureCursor());
    };

    syncEnabled();
    media.addEventListener("change", syncEnabled);
    motion.addEventListener("change", syncEnabled);

    return () => {
      media.removeEventListener("change", syncEnabled);
      motion.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-signature-cursor", "is-native-cursor");
      return;
    }

    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const glow = glowRef.current;
    if (!root || !ring || !dot || !glow) {
      return;
    }

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pointer };
    const dotPos = { ...pointer };
    let mode: CursorMode = "default";
    let hoveringCard: Element | null = null;
    let frame = 0;
    let pulseTimer = 0;

    const setMode = (next: CursorMode) => {
      if (mode === next) {
        return;
      }
      mode = next;
      root.dataset.mode = next;
      document.documentElement.classList.toggle("is-native-cursor", next === "text");
    };

    const setVisible = (next: boolean) => {
      root.dataset.visible = next ? "true" : "false";
    };

    const render = () => {
      const maxX = window.innerWidth;
      const maxY = window.innerHeight;
      let targetX = pointer.x;
      let targetY = pointer.y;

      if (mode === "card" && hoveringCard instanceof HTMLElement) {
        const rect = hoveringCard.getBoundingClientRect();
        const magnetX = clamp(
          (rect.left + rect.width / 2 - pointer.x) * MAGNET_STRENGTH,
          -MAGNET_LIMIT,
          MAGNET_LIMIT,
        );
        const magnetY = clamp(
          (rect.top + rect.height / 2 - pointer.y) * MAGNET_STRENGTH,
          -MAGNET_LIMIT,
          MAGNET_LIMIT,
        );
        targetX = clampToViewport(pointer.x + magnetX, maxX);
        targetY = clampToViewport(pointer.y + magnetY, maxY);
      }

      ringPos.x += (targetX - ringPos.x) * RING_EASE;
      ringPos.y += (targetY - ringPos.y) * RING_EASE;
      dotPos.x += (pointer.x - dotPos.x) * DOT_EASE;
      dotPos.y += (pointer.y - dotPos.y) * DOT_EASE;

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      glow.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`;

      const settled =
        Math.abs(targetX - ringPos.x) < 0.15 &&
        Math.abs(targetY - ringPos.y) < 0.15 &&
        Math.abs(pointer.x - dotPos.x) < 0.15 &&
        Math.abs(pointer.y - dotPos.y) < 0.15;

      if (settled || document.hidden) {
        frame = 0;
        return;
      }

      frame = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (frame || document.hidden) {
        return;
      }
      frame = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      pointer.x = clampToViewport(event.clientX, window.innerWidth);
      pointer.y = clampToViewport(event.clientY, window.innerHeight);
      hoveringCard = event.target instanceof Element ? event.target.closest(CARD_SELECTOR) : null;
      setMode(resolveCursorMode(event.target));
      setVisible(true);
      document.documentElement.classList.add("has-signature-cursor");
      startLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      startLoop();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      root.dataset.pressed = "true";
      window.clearTimeout(pulseTimer);
      root.dataset.pulse = "true";
      pulseTimer = window.setTimeout(() => {
        root.dataset.pulse = "false";
      }, 280);
    };

    const onPointerUp = () => {
      root.dataset.pressed = "false";
    };

    const onPointerLeave = () => {
      setVisible(false);
    };

    const onDragStart = () => {
      setMode("drag");
    };

    const onDragEnd = (event: DragEvent) => {
      setMode(resolveCursorMode(event.target));
    };

    const onSelectionChange = () => {
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed) {
        setMode("text");
      }
    };

    startLoop();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("dragstart", onDragStart);
    window.addEventListener("dragend", onDragEnd);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("selectionchange", onSelectionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(pulseTimer);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("dragstart", onDragStart);
      window.removeEventListener("dragend", onDragEnd);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("selectionchange", onSelectionChange);
      document.documentElement.classList.remove("has-signature-cursor", "is-native-cursor");
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="signature-cursor"
      data-mode="default"
      data-visible="false"
      data-pressed="false"
      data-pulse="false"
      aria-hidden="true"
    >
      <div ref={glowRef} className="signature-cursor__glow" />
      <div ref={ringRef} className="signature-cursor__ring" />
      <div ref={dotRef} className="signature-cursor__dot" />
    </div>
  );
}
