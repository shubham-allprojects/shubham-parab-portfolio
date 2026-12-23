import { describe, expect, it } from "vitest";
import { education, experience, professionalSummary } from "./resume";
import { nexflowScreenshots, projects } from "./projects";

describe("resume-backed content", () => {
  it("keeps the resume summary and education", () => {
    expect(professionalSummary).toContain("4.3+ years");
    expect(education.school).toBe("G.H. Raisoni Institute, Pune");
    expect(education.year).toBe("2019");
  });

  it("uses the resume employers and dates", () => {
    expect(experience[0]?.company).toBe("dMACQ Software");
    expect(experience[1]?.company).toBe("Uvxcel IT Solutions");
    expect(experience[1]?.roles[0]?.start).toBe("Mar 2022");
  });

  it("does not invent showcase projects", () => {
    expect(projects.map((project) => project.slug)).toEqual([
      "nexflow",
      "uvxcel",
      "dms",
    ]);
  });

  it("uses genuine NEXFLOW demonstration screenshots", () => {
    expect(projects[0]?.preview?.src).toContain(
      "/assets/images/projects/nexflow/dashboard-dark.webp",
    );
    expect(nexflowScreenshots.length).toBeGreaterThanOrEqual(6);
    expect(nexflowScreenshots.every((screenshot) => screenshot.src.endsWith(".webp"))).toBe(
      true,
    );
  });
});
