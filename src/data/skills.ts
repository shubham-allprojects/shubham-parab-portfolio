export type SkillGroup = {
  id: string;
  label: string;
  items: readonly string[];
};

export const skillNotes: Record<string, string> = {
  "React.js": "Used for interface delivery across resume roles, the UVXCEL website, and NEXFLOW.",
  "Next.js": "Used for the NEXFLOW frontend and this portfolio, including App Router delivery.",
  TypeScript: "Used to keep frontend contracts explicit in NEXFLOW and current full stack work.",
  JavaScript: "Core language for React, Next.js, and Node.js application work.",
  HTML5: "Used for semantic page structure across frontend projects.",
  CSS3: "Used for layout, responsive presentation, and interface styling.",
  "Node.js": "Listed on the resume for backend delivery, including the UVXCEL website.",
  Java: "Used with Spring Boot for NEXFLOW services and enterprise backend work.",
  "Spring Boot": "Used for NEXFLOW service modules and documented API boundaries.",
  "REST APIs": "Used to connect frontend screens with backend services.",
  PostgreSQL: "Used for relational persistence in current full stack and NEXFLOW work.",
  MongoDB: "Used in MERN-stack delivery at Uvxcel and the UVXCEL website.",
  Microservices: "Used in enterprise work and the documented NEXFLOW service split.",
  Kafka: "Listed on the resume and prepared in the NEXFLOW local environment.",
  Redis: "Listed on the resume and prepared in the NEXFLOW local environment.",
  Docker: "Used for containerized delivery and NEXFLOW local infrastructure.",
  AWS: "Used for infrastructure work at Uvxcel, including EC2 cost optimization.",
  Git: "Used for source control across professional delivery.",
  GitHub: "Used for repository hosting and collaboration.",
};

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Java", "Spring Boot", "REST APIs"],
  },
  {
    id: "database",
    label: "Database",
    items: ["PostgreSQL", "MongoDB"],
  },
  {
    id: "architecture",
    label: "Architecture and tools",
    items: ["Microservices", "Kafka", "Redis", "Docker", "AWS", "Git", "GitHub"],
  },
];

export const skillMarks: Record<string, string> = {
  "React.js": "Re",
  Next: "Nx",
  "Next.js": "Nx",
  TypeScript: "TS",
  JavaScript: "JS",
  HTML5: "H5",
  CSS3: "C3",
  "Node.js": "Nd",
  Java: "Jv",
  "Spring Boot": "SB",
  "REST APIs": "API",
  PostgreSQL: "Pg",
  MongoDB: "Mg",
  Microservices: "Ms",
  Kafka: "Kf",
  Redis: "Rd",
  Docker: "Dk",
  AWS: "AWS",
  Git: "Git",
  GitHub: "GH",
};
