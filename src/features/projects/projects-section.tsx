import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectsBoardLoader } from "./projects-board-loader";
import { ProjectsBoardStatic } from "./projects-board-static";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell projects-stage" data-defer-atmosphere="">
      <div className="page-container">
        <SectionHeading
          index="05"
          eyebrow="Projects"
          title="Selected work"
          description="NEXFLOW is the flagship engineering project. UVXCEL is the live website. DMS is listed because it appears on the resume."
        />
        <ProjectsBoardLoader fallback={<ProjectsBoardStatic />} />
      </div>
    </section>
  );
}
