import { Download, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "./contact-form";

const channels = [
  {
    href: `mailto:${siteConfig.email}`,
    label: siteConfig.email,
    icon: Mail,
    external: false,
  },
  {
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    label: siteConfig.phone,
    icon: Phone,
    external: false,
  },
] as const;

export function ContactSection() {
  return (
    <section id="contact" className="section-shell relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[url('/assets/images/visuals/ember-particles.webp')] bg-cover bg-center opacity-20 dark:block"
      />
      <div className="page-container relative z-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something impactful together"
            description="Open to Full Stack Developer and Java + React opportunities."
          />
          <div className="mt-6 space-y-2">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.href}
                  href={channel.href}
                  className="flex min-h-12 items-center gap-3 rounded-xl border border-border bg-surface px-4 text-sm hover:border-accent/50"
                >
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  {channel.label}
                </a>
              );
            })}
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 rounded-xl border border-border bg-surface px-4 text-sm hover:border-accent/50"
            >
              <LinkedinIcon className="size-4 text-accent" />
              LinkedIn
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 rounded-xl border border-border bg-surface px-4 text-sm hover:border-accent/50"
            >
              <GithubIcon className="size-4 text-accent" />
              GitHub
            </a>
          </div>
          <ButtonLink
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="mt-5"
          >
            <Download className="size-4" aria-hidden="true" />
            Download resume
          </ButtonLink>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
