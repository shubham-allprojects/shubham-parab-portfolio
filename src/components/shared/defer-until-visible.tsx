"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";

type DeferredLoaderProps<P extends object> = {
  load: () => Promise<ComponentType<P>>;
  fallback: ReactNode;
  hashId?: string;
  eager?: boolean;
  props?: P;
};

export function DeferredLoader<P extends object>({
  load,
  fallback,
  hashId,
  eager = false,
  props,
}: DeferredLoaderProps<P>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const [Loaded, setLoaded] = useState<ComponentType<P> | null>(null);

  useEffect(() => {
    let cancelled = false;

    const start = () => {
      if (startedRef.current) {
        return;
      }
      startedRef.current = true;
      void load().then((component) => {
        if (!cancelled) {
          setLoaded(() => component);
        }
      });
    };

    const hashMatches = () =>
      Boolean(hashId) && window.location.hash.replace(/^#/, "") === hashId;

    if (eager || hashMatches()) {
      start();
    }

    const node = rootRef.current;
    const observer = node
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              observer?.disconnect();
              start();
            }
          },
          { rootMargin: "200% 0px" },
        )
      : null;

    if (node && observer) {
      observer.observe(node);
    }

    const onIntent = () => start();
    const onHashChange = () => {
      if (hashMatches()) {
        start();
      }
    };

    node?.addEventListener("pointerdown", onIntent);
    node?.addEventListener("focusin", onIntent);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelled = true;
      observer?.disconnect();
      node?.removeEventListener("pointerdown", onIntent);
      node?.removeEventListener("focusin", onIntent);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [eager, hashId, load]);

  return (
    <div ref={rootRef}>
      {Loaded ? <Loaded {...((props ?? {}) as P)} /> : fallback}
    </div>
  );
}
