"use client";

import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { CopyValue } from "@/components/shared/copy-value";

export function ContactMethods() {
  return (
    <div className="mt-6 space-y-0">
      <CopyValue
        href={`mailto:${siteConfig.email}`}
        value={siteConfig.email}
        label="Email"
        icon={<Mail className="size-4 text-accent" aria-hidden="true" />}
      />
      <CopyValue
        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
        value={siteConfig.phone}
        label="Phone number"
        icon={<Phone className="size-4 text-accent" aria-hidden="true" />}
      />
      <a
        href={siteConfig.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center gap-3 border-t border-border text-sm hover:text-accent"
      >
        <LinkedinIcon className="size-4 text-accent" />
        LinkedIn
      </a>
      <a
        href={siteConfig.github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center gap-3 border-y border-border text-sm hover:text-accent"
      >
        <GithubIcon className="size-4 text-accent" />
        GitHub
      </a>
    </div>
  );
}
