import { describe, expect, it } from "vitest";
import { clamp, clampToViewport, resolveCursorMode } from "./signature-cursor";

describe("signature cursor helpers", () => {
  it("classifies interactive targets", () => {
    const link = document.createElement("a");
    link.href = "/projects";
    const button = document.createElement("button");
    const input = document.createElement("input");
    const card = document.createElement("article");
    const paragraph = document.createElement("p");
    paragraph.textContent = "Selectable copy";

    document.body.append(link, button, input, card, paragraph);

    expect(resolveCursorMode(link)).toBe("link");
    expect(resolveCursorMode(button)).toBe("button");
    expect(resolveCursorMode(input)).toBe("text");
    expect(resolveCursorMode(card)).toBe("card");
    expect(resolveCursorMode(paragraph)).toBe("text");

    link.remove();
    button.remove();
    input.remove();
    card.remove();
    paragraph.remove();
  });

  it("keeps coordinates inside the viewport", () => {
    expect(clampToViewport(-12, 400)).toBe(0);
    expect(clampToViewport(480, 400)).toBe(400);
    expect(clampToViewport(120, 400)).toBe(120);
    expect(clamp(-18, -10, 10)).toBe(-10);
  });
});
