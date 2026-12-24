import { SectionHeading } from "@/components/shared/section-heading";
import { ThemeImage } from "@/components/shared/theme-image";
import { siteConfig } from "@/config/site";
import { SkillsBoardLoader } from "./skills-board-loader";
import { SkillsBoardStatic } from "./skills-board-static";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell skills-stage" data-defer-atmosphere="">
      <div className="page-container relative">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="Technology ecosystem"
          description="Only technologies listed on the resume or used in the documented projects."
        />

        <figure className="skills-visual mt-5">
          <div className="illustration-mask">
            <ThemeImage
              asset={siteConfig.visuals.skillsConstellation}
              alt="Abstract constellation of connected technology nodes"
              width={1280}
              height={720}
              className="illustration-blend mx-auto h-auto w-full max-w-md object-contain"
              sizes="(max-width: 1024px) 72vw, 420px"
            />
          </div>
        </figure>

        <SkillsBoardLoader fallback={<SkillsBoardStatic />} />
      </div>
    </section>
  );
}
