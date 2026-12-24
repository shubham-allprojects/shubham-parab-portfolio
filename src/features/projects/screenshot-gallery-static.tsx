import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";

type ScreenshotGalleryStaticProps = {
  screenshots: readonly ProjectScreenshot[];
  label?: string;
};

export function ScreenshotGalleryStatic({
  screenshots,
  label = "Product screens",
}: ScreenshotGalleryStaticProps) {
  const current = screenshots[0];
  const neighbor = screenshots[1];

  if (!current) {
    return (
      <p className="mt-4 text-sm text-text-muted">
        No demonstration screenshots are published for this project yet.
      </p>
    );
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="carousel-stage">
        <div className="carousel-slide" aria-live="polite">
          <figure className="glass-card glass-card-clip">
            <button type="button" className="block w-full text-left" disabled>
              <span className="screenshot-frame">
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="aspect-[1600/820] h-auto w-full object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 960px"
                  loading="eager"
                  fetchPriority="high"
                />
              </span>
              <span className="sr-only">Enlarge {current.caption}</span>
            </button>
            <figcaption className="border-t border-border px-4 py-3 text-sm text-text-secondary">
              {current.caption}
            </figcaption>
          </figure>
        </div>
        {neighbor ? (
          <div className="carousel-slide is-adjacent" aria-hidden="true">
            <figure className="glass-card glass-card-clip">
              <span className="screenshot-frame">
                <Image
                  src={neighbor.src}
                  alt={neighbor.alt}
                  width={neighbor.width}
                  height={neighbor.height}
                  className="aspect-[1600/820] h-auto w-full object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 960px"
                  loading="eager"
                  fetchPriority="low"
                />
              </span>
              <figcaption className="border-t border-border px-4 py-3 text-sm text-text-secondary">
                {neighbor.caption}
              </figcaption>
            </figure>
          </div>
        ) : null}
      </div>
      {screenshots.length > 1 ? (
        <>
          <div className="carousel-toolbar">
            <button
              type="button"
              className="carousel-nav"
              aria-label="Previous slide"
              disabled
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <p className="carousel-status">
              {current.caption}
              <span className="text-text-muted">
                {" "}
                · 1 / {screenshots.length}
              </span>
            </p>
            <button
              type="button"
              className="carousel-nav"
              aria-label="Next slide"
              disabled
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="carousel-dots" role="group" aria-label={`${label} slides`}>
            {screenshots.map((slide, slideIndex) => (
              <button
                key={slide.src}
                type="button"
                aria-current={slideIndex === 0 ? "true" : undefined}
                aria-label={slide.caption}
                className={slideIndex === 0 ? "carousel-dot is-active" : "carousel-dot"}
                disabled
              />
            ))}
          </div>
        </>
      ) : (
        <p className="carousel-status mt-3">{current.caption}</p>
      )}
    </div>
  );
}
