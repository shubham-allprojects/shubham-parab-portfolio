import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Accordion } from "./accordion";
import { Tabs } from "./tabs";
import { Tooltip } from "./tooltip";
import { useState } from "react";

function TabsHarness() {
  const [value, setValue] = useState("one");
  return (
    <Tabs
      label="Example tabs"
      value={value}
      onValueChange={setValue}
      items={[
        { id: "one", label: "One", content: <p>First panel</p> },
        { id: "two", label: "Two", content: <p>Second panel</p> },
      ]}
    />
  );
}

describe("disclosure widgets", () => {
  afterEach(() => {
    cleanup();
  });

  it("opens accordion content from the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <Accordion
        items={[
          { id: "notes", title: "Notes", content: <p>Hidden until opened</p> },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Notes" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    trigger.focus();
    await user.keyboard("{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Hidden until opened")).toBeVisible();
  });

  it("moves tabs with arrow keys", async () => {
    const user = userEvent.setup();
    render(<TabsHarness />);

    const first = screen.getByRole("tab", { name: "One" });
    first.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Second panel")).toBeVisible();
  });

  it("keeps a tooltip open after click or tap", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip label="What RBAC means" content="Role-based access control.">
        RBAC
      </Tooltip>,
    );

    const trigger = screen.getByRole("button", { name: "What RBAC means" });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Role-based access control.");
  });
});
