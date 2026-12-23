import dynamic from "next/dynamic";
import { AboutSection } from "@/features/about/about-section";
import { ExperienceSection } from "@/features/experience/experience-section";
import { HeroSection } from "@/features/hero/hero-section";
import { ProjectsSection } from "@/features/projects/projects-section";

function SectionFallback({ minHeightClass }: { minHeightClass: string }) {
  return <div className={`section-shell ${minHeightClass}`} aria-hidden="true" />;
}

const SkillsSection = dynamic(
  () =>
    import("@/features/skills/skills-section").then((mod) => mod.SkillsSection),
  {
    loading: () => <SectionFallback minHeightClass="min-h-[32rem]" />,
  },
);
const ArchitectureSection = dynamic(
  () =>
    import("@/features/architecture/architecture-section").then(
      (mod) => mod.ArchitectureSection,
    ),
  {
    loading: () => <SectionFallback minHeightClass="min-h-[40rem]" />,
  },
);
const ContactSection = dynamic(
  () =>
    import("@/features/contact/contact-section").then((mod) => mod.ContactSection),
  {
    loading: () => <SectionFallback minHeightClass="min-h-[36rem]" />,
  },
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
