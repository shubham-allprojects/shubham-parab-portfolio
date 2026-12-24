import { Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContactFormLoader, ContactMethodsLoader } from "./contact-loaders";
import { ContactFormStatic } from "./contact-form-static";
import { ContactMethodsStatic } from "./contact-methods-static";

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
          <div data-reveal="">
            <RevealOnScroll />
            <ContactMethodsLoader fallback={<ContactMethodsStatic />} />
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
        <ContactFormLoader fallback={<ContactFormStatic />} />
      </div>
    </section>
  );
}
