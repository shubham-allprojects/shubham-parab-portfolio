import { afterEach, describe, expect, it } from "vitest";
import { getScrollOffset } from "./section-navigation";

describe("section navigation offsets", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("ignores a hidden sticky header when measuring scroll offset", () => {
    const header = document.createElement("header");
    header.style.position = "sticky";
    header.style.display = "none";
    document.body.append(header);

    expect(getScrollOffset()).toBe(24);
  });

  it("uses a visible sticky header height for scroll offset", () => {
    const header = document.createElement("header");
    header.style.position = "sticky";
    Object.defineProperty(header, "getBoundingClientRect", {
      value: () => ({ height: 60, width: 390, top: 0, left: 0, bottom: 60, right: 390 }),
    });
    document.body.append(header);

    expect(getScrollOffset()).toBe(72);
  });
});
