import { ArrowUp } from "lucide-react";
import { navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { LocalTime } from "@/components/shared/local-time";
import { SectionLink } from "@/components/shared/section-link";

export function Footer() {
  return (
    <footer className="footer-stage border-t border-border" data-defer-atmosphere="">
      <div className="page-container relative flex flex-col gap-6 py-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Full Stack Engineer</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{siteConfig.name}</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-text-secondary">
              Full Stack Developer focused on React, Next.js, Java, and enterprise
              application delivery.
            </p>
          </div>
          <SectionLink
            href="/#contact"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-[#0b0b0d]"
            data-magnetic="true"
          >
            Get in touch
          </SectionLink>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <SectionLink href={item.href} className="inline-flex min-h-11 items-center hover:text-accent">
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 border-t border-border pt-5 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>{`© ${siteConfig.copyrightYear} ${siteConfig.name}. All rights reserved.`}</p>
            <LocalTime />
          </div>
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-11 items-center justify-center hover:text-accent"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-11 items-center justify-center hover:text-accent"
            >
              <GithubIcon className="size-4" />
            </a>
            <SectionLink href="/#home" className="inline-flex min-h-11 items-center gap-1 hover:text-accent">
              <ArrowUp className="size-4" aria-hidden="true" />
              Back to top
            </SectionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
