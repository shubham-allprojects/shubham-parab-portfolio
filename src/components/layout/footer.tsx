import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-accent">~/shubham-parab</p>
            <p className="mt-2 text-lg font-semibold">{siteConfig.name}</p>
            <p className="mt-1 max-w-md text-sm text-text-secondary">
              Full Stack Developer focused on React, Next.js, Java, and enterprise
              application delivery.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#0b0b0d]"
          >
            Get in touch
          </Link>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-text-secondary">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{`© ${siteConfig.copyrightYear} ${siteConfig.name}. All rights reserved.`}</p>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hover:text-accent"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hover:text-accent"
            >
              <GithubIcon className="size-4" />
            </a>
            <Link href="/#home" className="inline-flex items-center gap-1 hover:text-accent">
              <ArrowUp className="size-4" aria-hidden="true" />
              Back to top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
