"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  readHashSection,
  type NavigationId,
} from "@/config/navigation";
import {
  getScrollBehavior,
  getSectionElement,
  hasHomepageSections,
  isSectionAligned,
  readActiveSection,
  scrollToSection,
  waitForSection,
  writeSectionHash,
} from "@/lib/section-navigation";

type HistoryMode = "push" | "replace" | "none";

type NavigationContextValue = {
  activeId: NavigationId;
  navigateToSection: (
    id: NavigationId,
    options?: { history?: HistoryMode; behavior?: ScrollBehavior },
  ) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);
const ALIGN_RETRY_MS = 90;
const ALIGN_TIMEOUT_MS = 2400;

export function NavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<NavigationId>("home");
  const programmaticIdRef = useRef<NavigationId | null>(null);
  const restoreTargetRef = useRef<NavigationId | null>(null);
  const unlockTimerRef = useRef<number | null>(null);
  const initialRestoreDoneRef = useRef(false);

  const clearProgrammaticLock = useCallback(() => {
    programmaticIdRef.current = null;
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  }, []);

  const completeNavigation = useCallback(
    (id: NavigationId) => {
      clearProgrammaticLock();
      setActiveId(id);
      writeSectionHash(id, "replace");
      if (restoreTargetRef.current === id) {
        restoreTargetRef.current = null;
      }
      initialRestoreDoneRef.current = true;
    },
    [clearProgrammaticLock],
  );

  const syncFromScroll = useCallback(() => {
    if (pathname !== "/" || !hasHomepageSections()) {
      return;
    }

    if (window.location.hash === "#main-content") {
      setActiveId(readActiveSection());
      return;
    }

    const lockedId = programmaticIdRef.current ?? restoreTargetRef.current;
    if (lockedId && !initialRestoreDoneRef.current) {
      setActiveId(lockedId);
      if (
        hasHomepageSections() &&
        getSectionElement(lockedId) &&
        isSectionAligned(lockedId)
      ) {
        completeNavigation(lockedId);
      }
      return;
    }

    if (programmaticIdRef.current) {
      const locked = programmaticIdRef.current;
      setActiveId(locked);
      if (hasHomepageSections() && isSectionAligned(locked)) {
        completeNavigation(locked);
      }
      return;
    }

    const nextId = readActiveSection();
    setActiveId(nextId);
    writeSectionHash(nextId, "replace");
  }, [completeNavigation, pathname]);

  const navigateToSection = useCallback(
    (
      id: NavigationId,
      options?: { history?: HistoryMode; behavior?: ScrollBehavior },
    ) => {
      if (pathname !== "/" || window.location.pathname !== "/") {
        return;
      }

      const historyMode = options?.history ?? "push";
      const behavior = options?.behavior ?? getScrollBehavior();

      if (historyMode === "push") {
        restoreTargetRef.current = null;
        initialRestoreDoneRef.current = true;
      }

      programmaticIdRef.current = id;
      setActiveId(id);
      writeSectionHash(id, historyMode);

      const startScroll = () => {
        scrollToSection(id, behavior);
        if (hasHomepageSections() && isSectionAligned(id)) {
          completeNavigation(id);
          return;
        }

        if (unlockTimerRef.current !== null) {
          window.clearTimeout(unlockTimerRef.current);
        }

        const started = Date.now();
        const retryAlign = () => {
          if (programmaticIdRef.current !== id) {
            return;
          }
          const timedOut = Date.now() - started >= ALIGN_TIMEOUT_MS;
          if (timedOut && !isSectionAligned(id)) {
            scrollToSection(id, "auto");
          }
          if (hasHomepageSections() && (isSectionAligned(id) || timedOut)) {
            completeNavigation(id);
            return;
          }
          unlockTimerRef.current = window.setTimeout(retryAlign, ALIGN_RETRY_MS);
        };

        unlockTimerRef.current = window.setTimeout(retryAlign, ALIGN_RETRY_MS);
      };

      if (id === "home" || getSectionElement(id)) {
        startScroll();
        return;
      }

      void waitForSection(id).then((element) => {
        if (!element || programmaticIdRef.current !== id) {
          return;
        }
        startScroll();
      });
    },
    [completeNavigation, pathname],
  );

  useEffect(() => {
    if (pathname !== "/") {
      restoreTargetRef.current = null;
      initialRestoreDoneRef.current = true;
      clearProgrammaticLock();
      return;
    }

    const restoreFromHash = (behavior: ScrollBehavior) => {
      if (window.location.hash === "#main-content") {
        restoreTargetRef.current = null;
        initialRestoreDoneRef.current = true;
        document.getElementById("main-content")?.focus();
        return;
      }

      const hashed = readHashSection(window.location.hash);
      if (!hashed) {
        restoreTargetRef.current = null;
        initialRestoreDoneRef.current = true;
        syncFromScroll();
        return;
      }

      restoreTargetRef.current = hashed;
      initialRestoreDoneRef.current = false;
      navigateToSection(hashed, { history: "none", behavior });
    };

    restoreFromHash("auto");

    const onScroll = () => syncFromScroll();
    const onScrollEnd = () => {
      const programmaticId = programmaticIdRef.current;
      if (programmaticId) {
        if (!isSectionAligned(programmaticId)) {
          scrollToSection(programmaticId, "auto");
        }
        if (hasHomepageSections() && isSectionAligned(programmaticId)) {
          completeNavigation(programmaticId);
        }
        return;
      }

      const lockedId = restoreTargetRef.current;
      if (lockedId && !initialRestoreDoneRef.current) {
        if (!isSectionAligned(lockedId)) {
          scrollToSection(lockedId, "auto");
        }
        if (hasHomepageSections() && isSectionAligned(lockedId)) {
          completeNavigation(lockedId);
        }
        return;
      }
      syncFromScroll();
    };
    const onHashChange = () => restoreFromHash(getScrollBehavior());
    const onPopState = () => restoreFromHash("auto");
    const onUserIntent = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"];
        if (!keys.includes(event.key)) return;
      }
      restoreTargetRef.current = null;
      initialRestoreDoneRef.current = true;
      if (programmaticIdRef.current) clearProgrammaticLock();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("wheel", onUserIntent, { passive: true });
    window.addEventListener("touchmove", onUserIntent, { passive: true });
    window.addEventListener("keydown", onUserIntent);
    window.addEventListener("resize", onScroll);

    const root = document.getElementById("main-content") ?? document.body;
    const observer = new MutationObserver(() => {
      const target =
        restoreTargetRef.current ?? readHashSection(window.location.hash);
      if (target && !initialRestoreDoneRef.current) {
        if (getSectionElement(target) && !isSectionAligned(target)) {
          if (programmaticIdRef.current === target) {
            scrollToSection(target, "auto");
            return;
          }
          navigateToSection(target, { history: "none", behavior: "auto" });
          return;
        }
        if (
          hasHomepageSections() &&
          getSectionElement(target) &&
          isSectionAligned(target)
        ) {
          completeNavigation(target);
          return;
        }
      }
      syncFromScroll();
    });
    observer.observe(root, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("wheel", onUserIntent);
      window.removeEventListener("touchmove", onUserIntent);
      window.removeEventListener("keydown", onUserIntent);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      clearProgrammaticLock();
    };
  }, [
    clearProgrammaticLock,
    completeNavigation,
    navigateToSection,
    pathname,
    syncFromScroll,
  ]);

  const resolvedActiveId: NavigationId =
    pathname === "/"
      ? activeId
      : pathname.startsWith("/projects")
        ? "projects"
        : "home";

  const value = useMemo(
    () => ({ activeId: resolvedActiveId, navigateToSection }),
    [navigateToSection, resolvedActiveId],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return context;
}
