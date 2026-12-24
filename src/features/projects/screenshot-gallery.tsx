"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Carousel } from "@/components/ui/carousel";
import { Dialog } from "@/components/ui/dialog";
import type { ProjectScreenshot } from "@/data/projects";

export type ScreenshotGalleryProps = {
  screenshots: readonly ProjectScreenshot[];
  label?: string;
};

export function ScreenshotGallery({
  screenshots,
  label = "Product screens",
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const active = activeIndex === null ? null : screenshots[activeIndex];
  const closeDialog = useCallback(() => setActiveIndex(null), []);

  if (screenshots.length === 0) {
    return (
      <p className="mt-4 text-sm text-text-muted">
        No demonstration screenshots are published for this project yet.
      </p>
    );
  }

  return (
    <>
      <Carousel
        label={label}
        onIndexChange={setSlideIndex}
        slides={screenshots.map((screenshot, index) => {
          const isCurrent = index === slideIndex;
          const isNeighbor =
            index === (slideIndex + 1) % screenshots.length ||
            (slideIndex > 0 && index === slideIndex - 1);

          return {
            id: screenshot.src,
            label: screenshot.caption,
            content: (
              <figure className="glass-card glass-card-clip">
                <button
                  type="button"
                  className="block w-full text-left"
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="screenshot-frame">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={screenshot.width}
                      height={screenshot.height}
                      className="aspect-[1600/820] h-auto w-full object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 960px"
                      loading={isCurrent || isNeighbor ? "eager" : "lazy"}
                      fetchPriority={isCurrent ? "high" : "low"}
                    />
                  </span>
                  <span className="sr-only">Enlarge {screenshot.caption}</span>
                </button>
                <figcaption className="border-t border-border px-4 py-3 text-sm text-text-secondary">
                  {screenshot.caption}
                </figcaption>
              </figure>
            ),
          };
        })}
      />

      <Dialog
        open={active !== null}
        title={active?.caption ?? "Screenshot"}
        onClose={closeDialog}
        wide
      >
        {active ? (
          <Image
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            className="h-auto w-full"
            sizes="100vw"
            loading="eager"
          />
        ) : null}
      </Dialog>
    </>
  );
}
