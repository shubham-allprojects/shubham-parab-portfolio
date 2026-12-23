import { Download, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something impactful together"
            description="Open to Full Stack Developer and Java + React opportunities."
          />
          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm hover:border-accent/50"
            >
              <Mail className="size-4 text-accent" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm hover:border-accent/50"
            >
              <Phone className="size-4 text-accent" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm hover:border-accent/50"
            >
              <LinkedinIcon className="size-4 text-accent" />
              LinkedIn
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm hover:border-accent/50"
            >
              <GithubIcon className="size-4 text-accent" />
              GitHub
            </a>
          </div>
          <ButtonLink
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="mt-6"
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
