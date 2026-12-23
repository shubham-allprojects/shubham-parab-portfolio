import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "./contact-form";

const validInquiry = {
  name: "Alex Recruiter",
  email: "alex@example.com",
  subject: "Full Stack role",
  message: "We would like to discuss a Full Stack Developer opportunity.",
};

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), validInquiry.name);
  await user.type(screen.getByLabelText("Email"), validInquiry.email);
  await user.type(screen.getByLabelText("Subject"), validInquiry.subject);
  await user.type(screen.getByLabelText("Message"), validInquiry.message);
}

describe("ContactForm", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("shows field errors and does not send an empty form", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();

    render(<ContactForm />);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter a subject.")).toBeInTheDocument();
    expect(
      screen.getByText("Write a message of at least 20 characters."),
    ).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("resets the form after a successful send", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ message: "Message sent." }),
      }),
    );
    const user = userEvent.setup();

    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText("Message sent. I will reply by email."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Subject")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("ignores a second submit while the first request is in flight", async () => {
    let resolveFetch: ((value: unknown) => void) | undefined;
    const fetchMock = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();

    render(<ContactForm />);
    await fillValidForm(user);

    const button = screen.getByRole("button", { name: "Send message" });
    await user.click(button);
    await user.click(button);
    await user.click(screen.getByRole("button", { name: "Sending" }));

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Sending" })).toBeDisabled();

    resolveFetch?.({
      ok: true,
      status: 200,
      json: async () => ({ message: "Message sent." }),
    });

    await waitFor(() => {
      expect(
        screen.getByText("Message sent. I will reply by email."),
      ).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
