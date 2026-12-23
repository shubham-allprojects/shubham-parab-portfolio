export type CommandAction =
  | { type: "section"; id: string }
  | { type: "route"; href: string }
  | { type: "external"; href: string }
  | { type: "download"; href: string; fileName: string }
  | { type: "copy"; value: string };

export type PaletteCommand = {
  id: string;
  label: string;
  keywords: string;
  action: CommandAction;
  hiddenUntilQuery?: string;
};

export function buildPaletteCommands(input: {
  sections: ReadonlyArray<{ id: string; label: string }>;
  projects: ReadonlyArray<{
    slug: string;
    name: string;
    links: ReadonlyArray<{ href: string; external: boolean }>;
  }>;
  github: string;
  linkedin: string;
  resumePath: string;
  resumeFileName: string;
  email: string;
}): PaletteCommand[] {
  return [
    ...input.sections.map((item) => ({
      id: item.id,
      label: `Go to ${item.label}`,
      keywords: item.label,
      action: { type: "section" as const, id: item.id },
    })),
    ...input.projects.flatMap((project) =>
      project.links
        .filter((link) => !link.external && link.href.startsWith("/projects/"))
        .map((link) => ({
          id: `${project.slug}-case-study`,
          label: `Open ${project.name} case study`,
          keywords: "project case study",
          action: { type: "route" as const, href: link.href },
        })),
    ),
    {
      id: "github",
      label: "Open GitHub",
      keywords: "code repository",
      action: { type: "external", href: input.github },
    },
    {
      id: "linkedin",
      label: "Open LinkedIn",
      keywords: "profile",
      action: { type: "external", href: input.linkedin },
    },
    {
      id: "resume",
      label: "Download Resume",
      keywords: "cv pdf",
      action: {
        type: "download",
        href: input.resumePath,
        fileName: input.resumeFileName,
      },
    },
    {
      id: "copy-email",
      label: "Copy email",
      keywords: input.email,
      action: { type: "copy", value: input.email },
    },
    {
      id: "sudo-hire",
      label: "Open contact",
      keywords: "sudo hire me",
      hiddenUntilQuery: "sudo",
      action: { type: "section", id: "contact" },
    },
  ];
}

export function filterCommands(commands: PaletteCommand[], query: string) {
  const normalized = query.trim().toLowerCase();

  return commands.filter((command) => {
    if (command.hiddenUntilQuery) {
      return normalized.includes(command.hiddenUntilQuery);
    }

    if (!normalized) {
      return true;
    }

    return `${command.label} ${command.keywords}`.toLowerCase().includes(normalized);
  });
}
