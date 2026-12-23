import { describe, expect, it } from "vitest";
import {
  isNavigationId,
  parseSectionHref,
  readHashSection,
} from "./navigation";

describe("navigation config", () => {
  it("accepts only known section ids", () => {
    expect(isNavigationId("contact")).toBe(true);
    expect(isNavigationId("main-content")).toBe(false);
  });

  it("parses homepage section hrefs", () => {
    expect(parseSectionHref("/#home")).toBe("home");
    expect(parseSectionHref("/#contact")).toBe("contact");
    expect(parseSectionHref("#projects")).toBe("projects");
    expect(parseSectionHref("/projects/nexflow")).toBeNull();
    expect(parseSectionHref("/#main-content")).toBeNull();
  });

  it("reads a hash into a section id", () => {
    expect(readHashSection("#architecture")).toBe("architecture");
    expect(readHashSection("")).toBeNull();
  });
});
