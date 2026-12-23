export const professionalSummary =
  "Full Stack Developer with 4.3+ years of experience building scalable web applications using React.js, Next.js, TypeScript, Node.js, and PostgreSQL. Experienced in REST APIs, RBAC, microservices, and enterprise application development.";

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

export const skillGroups = [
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
] as const;

export type ExperienceRole = {
  title: string;
  start: string;
  end: string;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  location: string;
  roles: ExperienceRole[];
  highlights: string[];
  technologies: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "dmacq",
    company: "dMACQ Software",
    location: "Mumbai, India",
    roles: [
      {
        title: "Consultant – Full Stack Development",
        start: "Jul 2026",
        end: "Aug 2026",
      },
      {
        title: "Full Stack Developer",
        start: "Jan 2026",
        end: "Jun 2026",
      },
    ],
    highlights: [
      "Developed enterprise workflow features using Next.js, React.js, TypeScript, and PostgreSQL.",
      "Implemented RBAC, visual workflow builder, dashboards, and execution tracking.",
      "Contributed to microservices, Temporal orchestration, and REST API integrations.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "PostgreSQL",
      "RBAC",
      "Temporal",
      "REST APIs",
    ],
  },
  {
    id: "uvxcel",
    company: "Uvxcel IT Solutions",
    location: "Pune, India",
    roles: [
      {
        title: "Software Engineer",
        start: "Mar 2022",
        end: "Dec 2025",
      },
    ],
    highlights: [
      "Developed MERN-stack applications and integrated Smartrr subscriptions into Shopify stores.",
      "Reduced AWS EC2 infrastructure costs by 32% through resource optimization.",
    ],
    technologies: ["MongoDB", "Express", "React.js", "Node.js", "Shopify", "AWS"],
  },
];

export const education = {
  degree: "B.E. – Electronics & Telecommunication",
  year: "2019",
  school: "G.H. Raisoni Institute, Pune",
} as const;

export const resumeProjects = [
  {
    name: "NEXFLOW – Enterprise Workflow Automation Platform",
    note: "Demo",
    summary:
      "Developed a multi-tenant SaaS platform for workflow automation, project management, and business operations.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Docker",
    ],
  },
  {
    name: "DMS Workflow Management System",
    summary:
      "Enterprise workflow platform featuring visual workflow builder, RBAC, dashboards, and Temporal orchestration.",
    stack: ["Workflow builder", "RBAC", "Dashboards", "Temporal"],
  },
  {
    name: "UVXCEL Corporate Website",
    summary:
      "Co-developed using React.js, Bootstrap, Node.js, and MongoDB; deployed on Microsoft Azure.",
    stack: ["React.js", "Bootstrap", "Node.js", "MongoDB", "Microsoft Azure"],
  },
] as const;
