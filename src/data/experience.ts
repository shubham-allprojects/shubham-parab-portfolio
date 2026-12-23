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

export const experienceTermHelp: Record<string, string> = {
  RBAC: "Role-based access control: permissions are granted by role rather than by individual user.",
  Temporal: "A workflow orchestration system used for durable enterprise process execution.",
  "REST APIs": "HTTP interfaces that connect frontend screens with backend services.",
};
