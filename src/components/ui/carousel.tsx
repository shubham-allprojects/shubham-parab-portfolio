"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export type CarouselSlide = {
  id: string;
  label: string;
  content: ReactNode;
};

type CarouselProps = {
  slides: readonly CarouselSlide[];
  label: string;
  className?: string;
  onIndexChange?: (index: number) => void;
};

export function Carousel({
  slides,
  label,
  className,
  onIndexChange,
}: CarouselProps) {
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const current = slides[index];
  const hasMultiple = slides.length > 1;

  function goTo(next: number) {
    if (slides.length === 0) {
      return;
    }
    const resolved = (next + slides.length) % slides.length;
    setIndex(resolved);
    onIndexChange?.(resolved);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!hasMultiple) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      goTo(slides.length - 1);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    pointerStart.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null || !hasMultiple) {
      return;
    }
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) < 40) {
      return;
    }
    goTo(delta < 0 ? index + 1 : index - 1);
  }

  if (!current) {
    return null;
  }

  const neighborIndexes = [index];
  if (hasMultiple) {
    neighborIndexes.push((index + 1) % slides.length);
    if (index > 0) {
      neighborIndexes.push(index - 1);
    }
  }
  const visibleIndexes = [...new Set(neighborIndexes)];

  return (
    <div
      className={cn("carousel", className)}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <p id={labelId} className="sr-only">
        {label}
      </p>
      <div
        className="carousel-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {visibleIndexes.map((slideIndex) => {
          const slide = slides[slideIndex];
          if (!slide) {
            return null;
          }
          const active = slideIndex === index;
          return (
            <div
              key={slide.id}
              className={cn("carousel-slide", !active && "is-adjacent")}
              aria-hidden={!active}
              aria-live={active ? "polite" : undefined}
            >
              {slide.content}
            </div>
          );
        })}
      </div>
      {hasMultiple ? (
        <>
          <div className="carousel-toolbar">
            <button
              type="button"
              className="carousel-nav"
              aria-label="Previous slide"
              onClick={() => goTo(index - 1)}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <p className="carousel-status">
              {current.label}
              <span className="text-text-muted">
                {" "}
                · {index + 1} / {slides.length}
              </span>
            </p>
            <button
              type="button"
              className="carousel-nav"
              aria-label="Next slide"
              onClick={() => goTo(index + 1)}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="carousel-dots" role="group" aria-label={`${label} slides`}>
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                aria-current={slideIndex === index ? "true" : undefined}
                aria-label={slide.label}
                className={cn("carousel-dot", slideIndex === index && "is-active")}
                onClick={() => goTo(slideIndex)}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="carousel-status mt-3">{current.label}</p>
      )}
    </div>
  );
}
