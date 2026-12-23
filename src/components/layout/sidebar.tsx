"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function Sidebar() {
  const activeId = useActiveSection();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[var(--sidebar-width)] border-r border-border bg-bg-secondary/90 px-5 py-6 backdrop-blur-md lg:flex lg:flex-col">
      <Link href="/#home" className="block">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">
          Portfolio
        </p>
        <p className="mt-2 text-lg font-semibold text-text">{siteConfig.name}</p>
        <p className="mt-1 text-sm text-text-secondary">Full Stack Engineer</p>
      </Link>

      <nav className="mt-8 flex-1" aria-label="Primary">
        <NavLinks activeId={activeId} />
      </nav>

      <div className="space-y-4">
        <ThemeToggle compact />
        <ButtonLink href={siteConfig.resumePath} download={siteConfig.resumeFileName} className="w-full">
          <Download className="size-4" aria-hidden="true" />
          Download resume
        </ButtonLink>
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent"
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent"
            aria-label="GitHub profile"
          >
            <GithubIcon className="size-4" />
          </a>
        </div>
      </div>
    </aside>
  );
}
