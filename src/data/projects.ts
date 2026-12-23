import { siteConfig, type ThemeAsset } from "@/config/site";

export type ProjectLink = {
  label: string;
  href: string;
  external: boolean;
};

export type ProjectPreview = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectScreenshot = ProjectPreview & {
  caption: string;
};

export type ProjectCategory = "flagship" | "live" | "resume";

export type ProjectVisual = {
  asset: ThemeAsset;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  contribution: string;
  stack: string[];
  highlights: string[];
  preview?: ProjectPreview;
  previewFrameLabel?: string;
  previewCaption?: string;
  visual?: ProjectVisual;
  links: ProjectLink[];
  featured: boolean;
  category: ProjectCategory;
  unpublishedNote?: string;
};

export const projectCategories: ReadonlyArray<{
  id: ProjectCategory;
  label: string;
}> = [
  { id: "flagship", label: "Flagship" },
  { id: "live", label: "Live website" },
  { id: "resume", label: "Resume" },
];

export const projects: Project[] = [
  {
    slug: "nexflow",
    name: "NEXFLOW",
    eyebrow: "Flagship project · Demo",
    summary:
      "Enterprise workflow automation and business operations platform. A multi-tenant SaaS application for projects, tasks, identity, and organization operations.",
    contribution:
      "Designed and developed as a multi-tenant SaaS platform using Next.js, React, TypeScript, Java 21, Spring Boot, PostgreSQL, Kafka, Redis, and Docker.",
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
    highlights: [
      "Multi-tenant organization model",
      "Identity, JWT sessions, and role-based access",
      "Project, task, calendar, and team modules",
      "API gateway in front of independently owned services",
    ],
    preview: {
      src: "/assets/images/projects/nexflow/dashboard-dark.webp",
      alt: "NEXFLOW dashboard from the product demonstration, showing projects, tasks, and recent activity",
      width: 1600,
      height: 820,
    },
    previewFrameLabel: "NEXFLOW demonstration",
    previewCaption:
      "Screenshot from the product demonstration. Demo workspace data is illustrative.",
    links: [
      {
        label: "View demonstration",
        href: siteConfig.nexflowDemo,
        external: true,
      },
      {
        label: "Read case study",
        href: "/projects/nexflow",
        external: false,
      },
    ],
    featured: true,
    category: "flagship",
  },
  {
    slug: "uvxcel",
    name: "UVXCEL Corporate Website",
    eyebrow: "Live website",
    summary:
      "Corporate website for UVXCEL, a technology consulting business. Co-developed and deployed on Microsoft Azure.",
    contribution:
      "Co-developed using React.js, Bootstrap, Node.js, and MongoDB; deployed on Microsoft Azure.",
    stack: ["React.js", "Bootstrap", "Node.js", "MongoDB", "Microsoft Azure"],
    highlights: [
      "Public corporate website",
      "Co-developed frontend and backend",
      "Deployed on Microsoft Azure",
    ],
    preview: {
      src: "/assets/images/projects/uvxcel/uvxcel-home.webp",
      alt: "UVXCEL corporate website homepage",
      width: 1425,
      height: 1452,
    },
    links: [
      {
        label: "Visit live website",
        href: siteConfig.uvxcelLive,
        external: true,
      },
    ],
    featured: false,
    category: "live",
  },
  {
    slug: "dms",
    name: "DMS Workflow Management System",
    eyebrow: "Also on the resume",
    summary:
      "Enterprise workflow platform featuring visual workflow builder, RBAC, dashboards, and Temporal orchestration.",
    contribution:
      "Enterprise workflow platform featuring visual workflow builder, RBAC, dashboards, and Temporal orchestration.",
    stack: ["Workflow builder", "RBAC", "Dashboards", "Temporal"],
    highlights: [],
    visual: {
      asset: siteConfig.visuals.dmsWorkflow,
      alt: "Abstract illustration of an enterprise workflow moving through intake, decision, approval, execution, and archive stages",
      width: 1280,
      height: 720,
    },
    links: [],
    featured: false,
    category: "resume",
    unpublishedNote:
      "No public demo or source-code link is published for this project.",
  },
];

export { nexflowCaseStudy, nexflowScreenshots } from "./nexflow";
export type { NexflowNoteKey } from "./nexflow";
