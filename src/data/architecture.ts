export type ArchitectureNode = {
  id: string;
  label: string;
  group: "client" | "edge" | "service" | "data" | "infra";
  status: "implemented" | "prepared" | "planned";
  responsibility: string;
};

export const architectureNodes: ArchitectureNode[] = [
  {
    id: "web",
    label: "Next.js web app",
    group: "client",
    status: "implemented",
    responsibility:
      "Browser client for authentication, workspace screens, and organization operations.",
  },
  {
    id: "gateway",
    label: "API Gateway",
    group: "edge",
    status: "implemented",
    responsibility:
      "Public ingress. Routes API traffic, assigns request ids, and validates access tokens on protected routes.",
  },
  {
    id: "identity",
    label: "Identity and organization",
    group: "service",
    status: "implemented",
    responsibility:
      "Users, credentials, roles, permissions, organizations, memberships, and tenant configuration.",
  },
  {
    id: "projects",
    label: "Projects",
    group: "service",
    status: "implemented",
    responsibility: "Project records, archive and restore, and project ownership checks.",
  },
  {
    id: "tasks",
    label: "Tasks",
    group: "service",
    status: "implemented",
    responsibility: "Task records, assignment rules, and task history owned by the tasks service.",
  },
  {
    id: "calendar",
    label: "Calendar",
    group: "service",
    status: "implemented",
    responsibility: "Member calendars, events, participants, and calendar history.",
  },
  {
    id: "teams",
    label: "Teams",
    group: "service",
    status: "implemented",
    responsibility: "Organization-scoped teams referenced by projects.",
  },
  {
    id: "support",
    label: "Support",
    group: "service",
    status: "implemented",
    responsibility: "Support request intake with server-issued references.",
  },
  {
    id: "workflow",
    label: "Workflow services",
    group: "service",
    status: "planned",
    responsibility:
      "Workflow definition, execution, approvals, and templates. Documented, not implemented yet.",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    group: "data",
    status: "implemented",
    responsibility:
      "Service-owned databases on a shared PostgreSQL server. No cross-service table access.",
  },
  {
    id: "redis",
    label: "Redis",
    group: "data",
    status: "prepared",
    responsibility:
      "Available in local Docker Compose. Application services do not use a Redis client yet.",
  },
  {
    id: "kafka",
    label: "Kafka",
    group: "data",
    status: "prepared",
    responsibility:
      "Available in local Docker Compose for justified asynchronous work. Service clients are not implemented yet.",
  },
  {
    id: "docker",
    label: "Docker Compose",
    group: "infra",
    status: "implemented",
    responsibility: "Local infrastructure for PostgreSQL, Redis, and Kafka, plus production Compose files.",
  },
  {
    id: "aws",
    label: "AWS",
    group: "infra",
    status: "planned",
    responsibility:
      "Documented production target. The environment is not provisioned yet.",
  },
];

export const architectureGroups = [
  { id: "client", label: "Client" },
  { id: "edge", label: "Edge" },
  { id: "service", label: "Services" },
  { id: "data", label: "Data" },
  { id: "infra", label: "Infrastructure" },
] as const;

export const architectureStatusLabel: Record<ArchitectureNode["status"], string> = {
  implemented: "Implemented",
  prepared: "Prepared locally",
  planned: "Planned",
};

export const architectureStatusHelp: Record<ArchitectureNode["status"], string> = {
  implemented: "Present in the documented NEXFLOW application.",
  prepared: "Available in the local environment, without a completed service client yet.",
  planned: "Documented as a future piece. It is not implemented yet.",
};

export const architectureRequestPath = [
  { id: "web", label: "Next.js web app" },
  { id: "gateway", label: "API Gateway" },
  { id: "service", label: "Owning service" },
  { id: "postgres", label: "PostgreSQL" },
] as const;

export const architectureRuntime = [
  {
    id: "local",
    label: "Local runtime",
    detail: "Docker Compose runs PostgreSQL, Redis, and Kafka.",
  },
  {
    id: "clients",
    label: "Service clients",
    detail: "Redis and Kafka clients are not used by the services yet.",
  },
  {
    id: "production",
    label: "Production target",
    detail: "AWS is documented and not provisioned yet.",
  },
] as const;
