"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { useResolvedTheme } from "@/hooks/use-resolved-theme";
import { cn } from "@/lib/utils";

type NexflowLogoProps = {
  className?: string;
  preload?: boolean;
};

export function NexflowLogo({ className, preload = false }: NexflowLogoProps) {
  const theme = useResolvedTheme();
  const src =
    theme === "light" ? siteConfig.nexflowLogoLight : siteConfig.nexflowLogoDark;
  const size =
    theme === "light"
      ? { width: 1024, height: 341, className: "h-9 w-auto object-contain" }
      : { width: 788, height: 138, className: "h-8 w-auto object-contain" };

  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src={src}
        alt="NEXFLOW"
        width={size.width}
        height={size.height}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={size.className}
      />
    </span>
  );
}
