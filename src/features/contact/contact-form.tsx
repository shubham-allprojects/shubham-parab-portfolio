"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useState, type InputHTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

type FormStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      company: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as { message?: string };

      if (response.status === 503) {
        setStatus("unconfigured");
        setServerMessage(
          payload.message ??
            "Email delivery is not configured yet. Use the email link instead.",
        );
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setServerMessage(payload.message ?? "The message could not be sent.");
        return;
      }

      setStatus("success");
      setServerMessage("Message sent. I will reply by email.");
      form.reset();
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please try again or email directly.");
    }
  }

  const mailto = `mailto:${siteConfig.email}`;

  return (
    <form
      className="rounded-[1.5rem] border border-border bg-surface p-6"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <h3 className="text-xl font-semibold">Send a message</h3>
      <p className="mt-2 text-sm text-text-secondary">
        Recruiters and hiring managers can use this form or email directly.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field
          label="Name"
          error={form.formState.errors.name?.message}
          {...form.register("name")}
        />
        <Field
          label="Email"
          type="email"
          error={form.formState.errors.email?.message}
          {...form.register("email")}
        />
      </div>
      <div className="mt-4">
        <Field
          label="Subject"
          error={form.formState.errors.subject?.message}
          {...form.register("subject")}
        />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          className="mt-2 w-full rounded-2xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text"
          aria-invalid={Boolean(form.formState.errors.message)}
          {...form.register("message")}
        />
        {form.formState.errors.message ? (
          <p className="mt-2 text-sm text-error">{form.formState.errors.message.message}</p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...form.register("company")} />
      </div>

      <Button
        type="submit"
        className="mt-6"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {status === "submitting" ? "Sending" : "Send message"}
      </Button>

      {serverMessage ? (
        <p
          className={`mt-4 text-sm ${
            status === "success" ? "text-success" : "text-error"
          }`}
          role="status"
        >
          {serverMessage}{" "}
          {status === "unconfigured" || status === "error" ? (
            <a className="underline" href={mailto}>
              Email {siteConfig.email}
            </a>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

function Field({ label, error, id, ...props }: FieldProps) {
  const fieldId = id ?? props.name ?? label.toLowerCase();
  return (
    <div>
      <label className="block text-sm font-medium" htmlFor={fieldId}>
        {label}
      </label>
      <input
        id={fieldId}
        className="mt-2 w-full rounded-2xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text"
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error ? <p className="mt-2 text-sm text-error">{error}</p> : null}
    </div>
  );
}
