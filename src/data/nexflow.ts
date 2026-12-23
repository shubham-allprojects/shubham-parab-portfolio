import type { ProjectScreenshot } from "./projects";

export const nexflowScreenshots: ProjectScreenshot[] = [
  {
    src: "/assets/images/projects/nexflow/dashboard.webp",
    alt: "NEXFLOW light-theme dashboard with project totals, open tasks, and recent activity",
    caption: "Dashboard",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/organization.webp",
    alt: "NEXFLOW organization overview with member, team, project, and task counts",
    caption: "Organization",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/projects.webp",
    alt: "NEXFLOW projects list with search, filters, and project status",
    caption: "Projects",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/tasks.webp",
    alt: "NEXFLOW tasks list with priority, status, assignee, and due date",
    caption: "Tasks",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/calendar.webp",
    alt: "NEXFLOW calendar month view with scheduled reviews and upcoming events",
    caption: "Calendar",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/roles.webp",
    alt: "NEXFLOW roles and permissions screen from the product demonstration",
    caption: "Roles and permissions",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/dashboard-dark.webp",
    alt: "NEXFLOW dark-theme dashboard from the product demonstration",
    caption: "Dark theme dashboard",
    width: 1600,
    height: 820,
  },
  {
    src: "/assets/images/projects/nexflow/tasks-dark.webp",
    alt: "NEXFLOW dark-theme tasks list from the product demonstration",
    caption: "Dark theme tasks",
    width: 1600,
    height: 820,
  },
];

export const nexflowCaseStudy = {
  overview:
    "NEXFLOW is a multi-tenant enterprise SaaS application designed to centralize organizational operations, project management, and workflow automation.",
  problem:
    "Organizations often split projects, tasks, approvals, and operational work across disconnected tools. That split makes ownership, visibility, and execution harder to track.",
  solution:
    "NEXFLOW brings organization identity, project and task management, and operational modules into one tenant-aware platform, with a documented path toward workflow automation.",
  objectives: [
    "Give each organization an isolated workspace.",
    "Authenticate users and authorize actions through roles and permissions.",
    "Support day-to-day project, task, calendar, and team operations.",
    "Keep service data ownership explicit as the platform grows.",
  ],
  implementedFeatures: [
    "Registration, email verification, login, refresh sessions, password reset, and invitations",
    "Organization profile, members, custom roles, and a permission catalog",
    "Projects with archive and restore",
    "Tasks, calendars, teams, and support requests",
    "API gateway routing and JWT validation for protected routes",
  ],
  notYetImplemented: [
    "Visual workflow builder and workflow execution services",
    "Notification delivery service",
    "Redis and Kafka clients in application services",
    "Provisioned AWS production environment",
  ],
  architectureNotes: [
    "The Next.js frontend talks to backend services through an API gateway.",
    "Identity and organization, projects, tasks, calendar, teams, and support are separate service modules.",
    "Each service owns its PostgreSQL database. Cross-service reads go through APIs, not shared tables.",
    "PostgreSQL, Redis, and Kafka run locally through Docker Compose. Redis and Kafka clients are not yet used by the services.",
    "AWS is the documented production target. It is not provisioned yet.",
  ],
  engineeringDecisions: [
    "Pragmatic microservices with independently owned service boundaries.",
    "Tenant context comes from authenticated identity, not from a client-supplied organization id alone.",
    "Spring Boot services use Java 21, Flyway-owned schemas, and JDBC rather than a shared entity layer.",
    "The frontend uses the Next.js App Router and TypeScript, with repository boundaries between screens and data access.",
  ],
  security: [
    "Passwords are stored hashed. Access uses JWT access tokens and rotating refresh sessions.",
    "The gateway rejects protected calls that do not carry a valid access token.",
    "Tenant-owned records are scoped by organization membership.",
    "Secrets stay in environment variables and are not committed.",
  ],
  challenges: [
    "Keeping tenant isolation consistent while services own separate databases.",
    "Replacing demo repositories with authenticated service calls without changing screen contracts.",
    "Documenting unfinished modules honestly instead of presenting planned workflow features as complete.",
  ],
  approach: [
    "Establish architecture, service ownership, and design tokens before expanding product screens.",
    "Implement identity and organization first, then projects, tasks, calendar, teams, and support.",
    "Verify with type checks, linting, unit tests, production builds, and browser checks.",
  ],
  learnings: [
    "Enterprise platforms need explicit service ownership before adding more product surface.",
    "A permission catalog is not authorization until the server enforces it.",
    "Local infrastructure for Kafka and Redis is not the same as implemented event-driven processing.",
  ],
  noteTabs: [
    {
      id: "product",
      label: "Product",
      groups: [
        { id: "objectives", title: "Product objectives", itemsKey: "objectives" },
        { id: "architecture", title: "Architecture notes", itemsKey: "architectureNotes" },
      ],
    },
    {
      id: "engineering",
      label: "Engineering",
      groups: [
        { id: "decisions", title: "Technology decisions", itemsKey: "engineeringDecisions" },
        { id: "security", title: "Security considerations", itemsKey: "security" },
        { id: "challenges", title: "Engineering challenges", itemsKey: "challenges" },
        { id: "approach", title: "Development approach", itemsKey: "approach" },
      ],
    },
    {
      id: "learnings",
      label: "Learnings",
      groups: [{ id: "learnings", title: "Learnings", itemsKey: "learnings" }],
    },
  ],
} as const;

export type NexflowNoteKey =
  | "objectives"
  | "architectureNotes"
  | "engineeringDecisions"
  | "security"
  | "challenges"
  | "approach"
  | "learnings";
