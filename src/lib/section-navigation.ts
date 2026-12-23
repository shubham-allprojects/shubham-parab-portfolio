import {
  navigationItems,
  type NavigationId,
} from "@/config/navigation";

export function getScrollOffset() {
  if (typeof window === "undefined") {
    return 0;
  }

  const header = document.querySelector("header");
  if (header instanceof HTMLElement) {
    const style = window.getComputedStyle(header);
    const visible =
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      header.getBoundingClientRect().height > 0;
    if (visible && (style.position === "sticky" || style.position === "fixed")) {
      return Math.round(header.getBoundingClientRect().height + 12);
    }
  }

  return 24;
}

export function getActivationLine() {
  return getScrollOffset() + 40;
}

export function getSectionElement(id: NavigationId) {
  return document.getElementById(id);
}

export function hasHomepageSections() {
  return navigationItems.every((item) => Boolean(getSectionElement(item.id)));
}

export function readActiveSection(): NavigationId {
  if (!hasHomepageSections()) {
    return "home";
  }

  const line = getActivationLine();
  let current: NavigationId = "home";

  for (const item of navigationItems) {
    const element = getSectionElement(item.id);
    if (!element) {
      continue;
    }

    if (element.getBoundingClientRect().top <= line) {
      current = item.id;
    }
  }

  const pageIsScrollable =
    document.documentElement.scrollHeight > window.innerHeight + 24;
  const scrolledToBottom =
    pageIsScrollable &&
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
  if (scrolledToBottom) {
    return navigationItems[navigationItems.length - 1]?.id ?? current;
  }

  return current;
}

export function isSectionAligned(id: NavigationId) {
  const element = getSectionElement(id);
  if (!element) {
    return false;
  }

  if (id === "home") {
    return window.scrollY <= 8;
  }

  const top = element.getBoundingClientRect().top;
  const offset = getScrollOffset();
  if (Math.abs(top - offset) <= 36) {
    return true;
  }

  const lastId = navigationItems[navigationItems.length - 1]?.id;
  return (
    id === lastId &&
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6 &&
    top < window.innerHeight * 0.45
  );
}

export function scrollToSection(
  id: NavigationId,
  behavior: ScrollBehavior = "smooth",
) {
  const resolvedBehavior = behavior === "auto" ? "instant" : behavior;

  if (id === "home") {
    window.scrollTo({ top: 0, behavior: resolvedBehavior });
    return true;
  }

  const element = getSectionElement(id);
  if (!element) {
    return false;
  }

  element.scrollIntoView({ behavior: resolvedBehavior, block: "start" });
  return true;
}

export function writeSectionHash(
  id: NavigationId,
  mode: "push" | "replace" | "none",
) {
  if (mode === "none" || window.location.pathname !== "/") {
    return;
  }

  const nextUrl = `/#${id}`;
  const currentHash = window.location.hash.replace(/^#/, "");
  const alreadyThere =
    window.location.pathname === "/" &&
    (currentHash === id || (id === "home" && currentHash === ""));

  if (alreadyThere) {
    if (mode === "replace" && window.location.hash !== `#${id}`) {
      window.history.replaceState(window.history.state, "", nextUrl);
    }
    return;
  }

  if (mode === "push") {
    window.history.pushState(window.history.state, "", nextUrl);
    return;
  }

  window.history.replaceState(window.history.state, "", nextUrl);
}

export function waitForSection(id: NavigationId, timeoutMs = 8000) {
  const existing = getSectionElement(id);
  if (existing) {
    return Promise.resolve(existing);
  }

  return new Promise<HTMLElement | null>((resolve) => {
    const timeout = window.setTimeout(() => {
      observer.disconnect();
      resolve(getSectionElement(id));
    }, timeoutMs);

    const observer = new MutationObserver(() => {
      const element = getSectionElement(id);
      if (element) {
        window.clearTimeout(timeout);
        observer.disconnect();
        resolve(element);
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  });
}

export function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}
