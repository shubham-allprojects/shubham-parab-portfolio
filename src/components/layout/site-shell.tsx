import type { ReactNode } from "react";
import { NavigationProvider } from "@/components/providers/navigation-provider";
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
        <Sidebar />
        <MobileNav />
        <div className="flex min-h-screen flex-col">
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </NavigationProvider>
  );
}
