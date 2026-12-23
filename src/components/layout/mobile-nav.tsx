"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { SectionLink } from "@/components/shared/section-link";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const trigger = triggerRef.current;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-[var(--header-height)] items-center justify-between border-b border-border bg-bg/92 px-4 backdrop-blur-md lg:hidden">
        <SectionLink href="/#home" className="inline-flex min-h-11 items-center gap-2 font-semibold text-text">
          <span className="inline-flex size-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-xs text-accent">
            SP
          </span>
          {siteConfig.name}
        </SectionLink>
        <button
          ref={triggerRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(true)}
        >
          <Menu className="size-5" aria-hidden="true" />
          <span className="sr-only">Open navigation</span>
        </button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Dismiss navigation overlay"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-y-0 right-0 flex w-[min(22rem,100%)] flex-col bg-bg-secondary p-5 shadow-[var(--shadow)]"
          >
            <div className="flex items-center justify-between">
              <p id={titleId} className="font-semibold">
                Navigate
              </p>
              <button
                ref={closeRef}
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border"
                onClick={() => setOpen(false)}
              >
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Close navigation</span>
              </button>
            </div>
            <nav className="mt-5 flex-1 overflow-y-auto" aria-label="Mobile">
              <NavLinks activeId={activeId} onNavigate={() => setOpen(false)} />
            </nav>
            <div className="space-y-3 border-t border-border pt-4">
              <ThemeToggle compact />
              <ButtonLink
                href={siteConfig.resumePath}
                download={siteConfig.resumeFileName}
                className="w-full"
                magnetic
              >
                <Download className="size-4" aria-hidden="true" />
                Download resume
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
