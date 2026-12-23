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

export function NavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<NavigationId>("home");
  const programmaticIdRef = useRef<NavigationId | null>(null);
  const unlockTimerRef = useRef<number | null>(null);
  const initialRestoreDoneRef = useRef(false);

  const clearProgrammaticLock = useCallback(() => {
    programmaticIdRef.current = null;
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  }, []);

  const syncFromScroll = useCallback(() => {
    if (pathname !== "/" || !hasHomepageSections()) {
      return;
    }

    const lockedId = programmaticIdRef.current;
    if (lockedId) {
      setActiveId(lockedId);
      if (isSectionAligned(lockedId)) {
        clearProgrammaticLock();
        writeSectionHash(lockedId, "replace");
      }
      return;
    }

    const nextId = readActiveSection();
    setActiveId(nextId);
    writeSectionHash(nextId, "replace");
  }, [clearProgrammaticLock, pathname]);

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
        initialRestoreDoneRef.current = true;
      }

      programmaticIdRef.current = id;
      setActiveId(id);
      writeSectionHash(id, historyMode);

      const startScroll = () => {
        scrollToSection(id, behavior);
        if (behavior === "auto" || isSectionAligned(id)) {
          clearProgrammaticLock();
          writeSectionHash(id, "replace");
          return;
        }

        if (unlockTimerRef.current !== null) {
          window.clearTimeout(unlockTimerRef.current);
        }
        unlockTimerRef.current = window.setTimeout(() => {
          if (programmaticIdRef.current === id) {
            if (!isSectionAligned(id)) {
              scrollToSection(id, "auto");
            }
            clearProgrammaticLock();
            setActiveId(id);
            writeSectionHash(id, "replace");
            initialRestoreDoneRef.current = true;
          }
        }, 1600);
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
    [clearProgrammaticLock, pathname],
  );

  useEffect(() => {
    if (pathname !== "/") {
      initialRestoreDoneRef.current = true;
      clearProgrammaticLock();
      return;
    }

    const restoreFromHash = (behavior: ScrollBehavior) => {
      const hashed = readHashSection(window.location.hash);
      if (!hashed) {
        initialRestoreDoneRef.current = true;
        syncFromScroll();
        return;
      }

      initialRestoreDoneRef.current = false;
      navigateToSection(hashed, { history: "none", behavior });
    };

    restoreFromHash("auto");

    const onScroll = () => syncFromScroll();
    const onScrollEnd = () => {
      const lockedId = programmaticIdRef.current;
      if (lockedId) {
        if (!isSectionAligned(lockedId)) {
          scrollToSection(lockedId, "auto");
        }
        clearProgrammaticLock();
        setActiveId(lockedId);
        writeSectionHash(lockedId, "replace");
        return;
      }
      syncFromScroll();
    };
    const onHashChange = () => restoreFromHash(getScrollBehavior());
    const onPopState = () => restoreFromHash("auto");
    const onUserIntent = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"];
        if (!keys.includes(event.key)) {
          return;
        }
      }
      initialRestoreDoneRef.current = true;
      if (programmaticIdRef.current) {
        clearProgrammaticLock();
      }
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
      const hashed = readHashSection(window.location.hash);
      if (
        hashed &&
        !initialRestoreDoneRef.current &&
        getSectionElement(hashed) &&
        !isSectionAligned(hashed)
      ) {
        navigateToSection(hashed, { history: "none", behavior: "auto" });
        return;
      }
      if (hashed && isSectionAligned(hashed)) {
        initialRestoreDoneRef.current = true;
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
