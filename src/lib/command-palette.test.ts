import { describe, expect, it } from "vitest";
import {
  buildPaletteCommands,
  filterCommands,
  type PaletteCommand,
} from "./command-palette";

const commands: PaletteCommand[] = [
  {
    id: "home",
    label: "Go to Home",
    keywords: "hero start",
    action: { type: "section", id: "home" },
  },
  {
    id: "github",
    label: "Open GitHub",
    keywords: "code repository",
    action: { type: "external", href: "https://github.com" },
  },
  {
    id: "sudo-hire",
    label: "Open contact",
    keywords: "sudo hire",
    hiddenUntilQuery: "sudo",
    action: { type: "section", id: "contact" },
  },
];

describe("filterCommands", () => {
  it("returns visible commands for an empty query", () => {
    expect(filterCommands(commands, "").map((command) => command.id)).toEqual([
      "home",
      "github",
    ]);
  });

  it("matches labels and keywords", () => {
    expect(filterCommands(commands, "repo").map((command) => command.id)).toEqual([
      "github",
    ]);
  });

  it("reveals the hidden command only for its query", () => {
    expect(filterCommands(commands, "sudo").map((command) => command.id)).toEqual([
      "sudo-hire",
    ]);
  });
});

describe("buildPaletteCommands", () => {
  it("adds a case study command from internal project links", () => {
    const built = buildPaletteCommands({
      sections: [{ id: "home", label: "Home" }],
      projects: [
        {
          slug: "nexflow",
          name: "NEXFLOW",
          links: [
            { href: "https://example.com/demo", external: true },
            { href: "/projects/nexflow", external: false },
          ],
        },
      ],
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      resumePath: "/resume.pdf",
      resumeFileName: "resume.pdf",
      email: "hello@example.com",
    });

    expect(built.some((command) => command.id === "nexflow-case-study")).toBe(true);
  });
});

