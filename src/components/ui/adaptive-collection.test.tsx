import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AdaptiveAccordion } from "./adaptive-accordion";
import { Carousel } from "./carousel";
import { Tabs } from "./tabs";

afterEach(() => {
  cleanup();
});

describe("adaptive collection UI", () => {
  it("omits an empty accordion collection", () => {
    const { container } = render(<AdaptiveAccordion items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("shows a single accordion item directly", () => {
    render(
      <AdaptiveAccordion
        items={[{ id: "one", title: "Only topic", content: <p>Visible immediately</p> }]}
      />,
    );

    expect(screen.getByRole("heading", { name: "Only topic" })).toBeVisible();
    expect(screen.getByText("Visible immediately")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Only topic" })).toBeNull();
  });

  it("renders an accordion when a second item is added", () => {
    render(
      <AdaptiveAccordion
        items={[
          { id: "one", title: "First topic", content: <p>First body</p> },
          { id: "two", title: "Second topic", content: <p>Second body</p> },
        ]}
      />,
    );

    expect(screen.getByRole("button", { name: "First topic" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Second topic" })).toBeVisible();
  });

  it("hides carousel controls for a single slide", () => {
    render(
      <Carousel
        label="One screen"
        slides={[{ id: "only", label: "Dashboard", content: <p>Only slide</p> }]}
      />,
    );

    expect(screen.getByText("Only slide")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Next slide" })).toBeNull();
  });

  it("shows a single tab panel without a tab list", () => {
    render(
      <Tabs
        label="Notes"
        value="only"
        onValueChange={() => undefined}
        items={[{ id: "only", label: "Only", content: <p>Single panel</p> }]}
      />,
    );

    expect(screen.getByText("Single panel")).toBeVisible();
    expect(screen.queryByRole("tablist")).toBeNull();
  });
});
