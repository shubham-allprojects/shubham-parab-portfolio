export const professionalSummary =
  "Full Stack Developer with 4.3+ years of experience building scalable web applications using React.js, Next.js, TypeScript, Node.js, and PostgreSQL. Experienced in REST APIs, RBAC, microservices, and enterprise application development.";

export const education = {
  degree: "B.E. – Electronics & Telecommunication",
  year: "2019",
  school: "G.H. Raisoni Institute, Pune",
} as const;

export const heroFacts = [
  ["4.3+", "Years of experience"],
  ["React + Java", "Full stack delivery"],
  ["Enterprise", "RBAC and workflows"],
  ["SaaS", "Microservices work"],
] as const;

export const aboutFocus = [
  ["01", "Frontend", "Typed React and Next.js interfaces with accessible interaction."],
  ["02", "Backend", "REST APIs, Java, Spring Boot, Node.js, and PostgreSQL."],
  ["03", "Enterprise", "RBAC, workflows, and service-oriented application delivery."],
] as const;

export const aboutApproach = [
  "My work sits between interface quality and backend reliability: typed React and Next.js frontends, REST APIs, role-based access, and service-oriented enterprise applications.",
  "I care about clear ownership, honest system boundaries, and software that recruiters and engineering teams can inspect without marketing language.",
] as const;

export type { ExperienceEntry, ExperienceRole } from "./experience";
export { experience, experienceTermHelp } from "./experience";
export type { SkillGroup } from "./skills";
export { skillGroups, skillMarks, skillNotes } from "./skills";
