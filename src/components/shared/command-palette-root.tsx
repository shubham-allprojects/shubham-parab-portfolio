"use client";

import { useEffect, useState, type ComponentType } from "react";

export function CommandPaletteRoot() {
  const [Palette, setPalette] = useState<ComponentType<{
    initialOpen?: boolean;
  }> | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") {
        return;
      }

      event.preventDefault();
      void import("./command-palette").then((mod) => {
        setPalette(() => mod.CommandPalette);
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!Palette) {
    return null;
  }

  return <Palette initialOpen />;
}
