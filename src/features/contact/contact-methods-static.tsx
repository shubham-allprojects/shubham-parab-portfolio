import { Copy, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";

function CopyRow({
  href,
  value,
  label,
  icon,
}: {
  href: string;
  value: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex min-h-12 items-center gap-3 border-t border-border text-sm">
      <a href={href} className="flex min-h-12 flex-1 items-center gap-3 hover:text-accent">
        {icon}
        {value}
      </a>
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs text-text-muted"
        aria-label={`Copy ${label}`}
        disabled
      >
        <Copy className="size-3.5" aria-hidden="true" />
        Copy
      </button>
    </div>
  );
}

export function ContactMethodsStatic() {
  return (
    <div className="mt-6 space-y-0">
      <CopyRow
        href={`mailto:${siteConfig.email}`}
        value={siteConfig.email}
        label="Email"
        icon={<Mail className="size-4 text-accent" aria-hidden="true" />}
      />
      <CopyRow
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
