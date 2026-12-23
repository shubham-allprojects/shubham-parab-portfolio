import dynamic from "next/dynamic";
import { AboutSection } from "@/features/about/about-section";
import { ExperienceSection } from "@/features/experience/experience-section";
import { HeroSection } from "@/features/hero/hero-section";
import { ProjectsSection } from "@/features/projects/projects-section";

const SkillsSection = dynamic(() =>
  import("@/features/skills/skills-section").then((mod) => mod.SkillsSection),
);
const ArchitectureSection = dynamic(() =>
  import("@/features/architecture/architecture-section").then(
    (mod) => mod.ArchitectureSection,
  ),
);
const ContactSection = dynamic(() =>
  import("@/features/contact/contact-section").then((mod) => mod.ContactSection),
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ArchitectureSection />
      <ContactSection />
    </>
  );
}
