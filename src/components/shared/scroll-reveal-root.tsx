"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

function bindReveal(element: HTMLElement) {
  if (prefersReducedMotion()) {
    element.setAttribute("data-reveal", "done");
    return () => undefined;
  }

  const rect = element.getBoundingClientRect();
  const alreadyVisible =
    rect.top < window.innerHeight * 0.92 && rect.bottom > 48;

  if (alreadyVisible) {
    element.setAttribute("data-reveal", "done");
    return () => undefined;
  }

  element.setAttribute("data-reveal", "pending");

  const finishReveal = (event: AnimationEvent) => {
    if (event.target !== element) {
      return;
    }

    element.setAttribute("data-reveal", "done");
    element.removeEventListener("animationend", finishReveal);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        entry.target.setAttribute("data-reveal", "in");
        element.addEventListener("animationend", finishReveal);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );

  observer.observe(element);
  return () => {
    observer.disconnect();
    element.removeEventListener("animationend", finishReveal);
  };
}

export function RevealOnScroll() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = markerRef.current?.parentElement;
    if (!element) {
      return;
    }

    return bindReveal(element);
  }, []);

  return <span ref={markerRef} hidden />;
}

export function RevealList({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = listRef.current;
    if (!element) {
      return;
    }

    return bindReveal(element);
  }, []);

  return (
    <ol ref={listRef} className={className} data-reveal="">
      {children}
    </ol>
  );
}
