export type CursorMode = "default" | "link" | "button" | "card" | "text" | "drag";

const TEXT_SELECTOR =
  "input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']), textarea, select, [contenteditable='true'], [contenteditable='']";

const BUTTON_SELECTOR =
  "button, [role='button'], [role='radio'], input[type='button'], input[type='submit'], input[type='reset'], a[class*='rounded-full']";

const LINK_SELECTOR = "a[href], [role='link'], summary";

export const CARD_SELECTOR =
  "article, .stat-rail, .architecture-stage, .portrait-frame, .surface-card, .glass-card, form, aside";

export function canUseSignatureCursor() {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) {
    return "default";
  }

  if (target.closest(TEXT_SELECTOR)) {
    return "text";
  }

  if (target.closest("[draggable='true']")) {
    return "drag";
  }

  if (target.closest(BUTTON_SELECTOR)) {
    return "button";
  }

  if (target.closest(LINK_SELECTOR)) {
    return "link";
  }

  if (target.closest(CARD_SELECTOR)) {
    return "card";
  }

  const selectable = target.closest("p, li, h1, h2, h3, h4, h5, h6, label, figcaption, blockquote");
  if (selectable) {
    return "text";
  }

  return "default";
}

export function clampToViewport(value: number, max: number) {
  return Math.min(Math.max(value, 0), max);
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
