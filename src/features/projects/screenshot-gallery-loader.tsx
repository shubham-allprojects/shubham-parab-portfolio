"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";
import type { ScreenshotGalleryProps } from "./screenshot-gallery";

const loadScreenshotGallery = () =>
  import("./screenshot-gallery").then((mod) => mod.ScreenshotGallery);

export function ScreenshotGalleryLoader({
  screenshots,
  label,
  fallback,
}: ScreenshotGalleryProps & { fallback: ReactNode }) {
  return (
    <DeferredLoader
      eager
      fallback={fallback}
      load={loadScreenshotGallery}
      props={{ screenshots, label }}
    />
  );
}
