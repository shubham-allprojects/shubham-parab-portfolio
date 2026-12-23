"use client";

import Image from "next/image";
import type { ThemeAsset } from "@/config/site";
import { useResolvedTheme } from "@/hooks/use-resolved-theme";
import { cn } from "@/lib/utils";

export type { ThemeAsset };

type ThemeImageProps = {
  asset: ThemeAsset;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  fetchPriority?: "high" | "low" | "auto";
  loading?: "eager" | "lazy";
  preload?: boolean;
};

export function ThemeImage({
  asset,
  alt,
  width,
  height,
  className,
  sizes,
  fetchPriority,
  loading = "lazy",
  preload = false,
}: ThemeImageProps) {
  const theme = useResolvedTheme();

  return (
    <Image
      src={asset[theme]}
      alt={alt}
      width={width}
      height={height}
      fetchPriority={fetchPriority}
      loading={preload ? undefined : loading}
      preload={preload}
      className={cn(className)}
      sizes={sizes}
    />
  );
}
