import { Download, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { CopyValue } from "@/components/shared/copy-value";
import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell contact-stage relative overflow-hidden" data-defer-atmosphere="">
      <div className="page-container relative grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12">
        <div>
          <SectionHeading
            index="07"
            eyebrow="Contact"
            title="Let's build something impactful together"
            description="Open to Full Stack Developer and Java + React opportunities."
          />
          <div className="mt-6 space-y-0" data-reveal="">
            <RevealOnScroll />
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
          <ButtonLink
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="mt-6"
            magnetic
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
