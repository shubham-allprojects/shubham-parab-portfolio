"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { ProjectScreenshot } from "@/data/projects";

type ScreenshotGalleryProps = {
  screenshots: readonly ProjectScreenshot[];
};

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const active = activeIndex === null ? null : screenshots[activeIndex];

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % screenshots.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? current
            : (current - 1 + screenshots.length) % screenshots.length,
        );
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, screenshots.length]);

  return (
    <>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {screenshots.map((screenshot, index) => (
          <figure
            key={screenshot.src}
            className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
          >
            <button
              type="button"
              className="block w-full text-left"
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                width={screenshot.width}
                height={screenshot.height}
                className="aspect-[1600/820] h-auto w-full object-cover object-top"
                sizes="(max-width: 768px) 100vw, 520px"
              />
              <span className="sr-only">Enlarge {screenshot.caption}</span>
            </button>
            <figcaption className="border-t border-border px-4 py-3 text-sm text-text-secondary">
              {screenshot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {active ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4">
          <button
            type="button"
            className="absolute inset-0"
            aria-label="Close enlarged screenshot"
            onClick={() => setActiveIndex(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[#09090b]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <p id={titleId} className="text-sm text-zinc-200">
                {active.caption}
              </p>
              <button
                ref={closeRef}
                type="button"
                className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-zinc-200"
                onClick={() => setActiveIndex(null)}
              >
                Close
              </button>
            </div>
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              className="h-auto w-full"
              sizes="100vw"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
