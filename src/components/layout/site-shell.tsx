import type { ReactNode } from "react";
import { NavigationProvider } from "@/components/providers/navigation-provider";
import { AtmosphereRoot } from "@/components/shared/atmosphere-root";
import { CommandPaletteRoot } from "@/components/shared/command-palette-root";
import { PointerEffectsRoot } from "@/components/shared/pointer-effects-root";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Footer } from "./footer";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <NavigationProvider>
      <div className="min-h-screen lg:pl-[var(--sidebar-width)]">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        <PointerEffectsRoot />
        <AtmosphereRoot />
        <CommandPaletteRoot />
        <Sidebar />
        <MobileNav />
        <div className="flex min-h-screen flex-col">
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </NavigationProvider>
  );
}
