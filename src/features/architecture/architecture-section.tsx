import { SectionHeading } from "@/components/shared/section-heading";
import { ArchitectureBoardLoader } from "./architecture-board-loader";
import { ArchitectureBoardStatic } from "./architecture-board-static";
import { ArchitectureNotes } from "./architecture-support";

export function ArchitectureSection() {
  return (
    <section id="architecture" className="section-shell">
      <div className="page-container">
        <SectionHeading
          index="06"
          eyebrow="Architecture"
          title="NEXFLOW system map"
          description="Layered from the NEXFLOW repository. Planned or prepared pieces stay labeled as such."
        />
        <ArchitectureBoardLoader fallback={<ArchitectureBoardStatic />} />
        <ArchitectureNotes />
      </div>
    </section>
  );
}
