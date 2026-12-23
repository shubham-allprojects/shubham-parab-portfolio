"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import {
  useRef,
  useState,
  type FormEvent,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { useForm } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

type FormStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";

const defaultValues: ContactInput = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const submitLockRef = useRef(false);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues,
    mode: "onTouched",
    reValidateMode: "onChange",
  });
  const isSubmitting = status === "submitting";

  async function sendMessage(values: ContactInput) {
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

      form.reset(defaultValues);
      setStatus("success");
      setServerMessage("Message sent. I will reply by email.");
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please try again or email directly.");
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLockRef.current) {
      return;
    }

    submitLockRef.current = true;
    void form
      .handleSubmit(sendMessage, () => {
        submitLockRef.current = false;
      })(event)
      .finally(() => {
        submitLockRef.current = false;
      });
  }

  const mailto = `mailto:${siteConfig.email}`;

  return (
    <form
      className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-7"
      onSubmit={handleFormSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      <h3 className="text-xl font-semibold tracking-tight">Send a message</h3>
      <p className="mt-2 text-sm leading-6 text-text-secondary">
        Recruiters and hiring managers can use this form or email directly.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field
          label="Name"
          autoComplete="name"
          disabled={isSubmitting}
          error={form.formState.errors.name?.message}
          {...form.register("name")}
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          disabled={isSubmitting}
          error={form.formState.errors.email?.message}
          {...form.register("email")}
        />
      </div>
      <div className="mt-4">
        <Field
          label="Subject"
          autoComplete="off"
          disabled={isSubmitting}
          error={form.formState.errors.subject?.message}
          {...form.register("subject")}
        />
      </div>
      <div className="mt-4">
        <TextAreaField
          label="Message"
          disabled={isSubmitting}
          error={form.formState.errors.message?.message}
          {...form.register("message")}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...form.register("company")} />
      </div>

      <Button type="submit" className="mt-5" disabled={isSubmitting}>
        {isSubmitting ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {isSubmitting ? "Sending" : "Send message"}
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
  const errorId = `${fieldId}-error`;

  return (
    <div>
      <label className="block text-sm font-medium" htmlFor={fieldId}>
        {label}
      </label>
      <input
        id={fieldId}
        className="mt-2 min-h-11 w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text transition-colors focus:border-accent disabled:opacity-60"
        {...props}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

function TextAreaField({ label, error, id, ...props }: TextAreaFieldProps) {
  const fieldId = id ?? props.name ?? label.toLowerCase();
  const errorId = `${fieldId}-error`;

  return (
    <div>
      <label className="block text-sm font-medium" htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={5}
        className="mt-2 min-h-28 w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text transition-colors focus:border-accent disabled:opacity-60"
        {...props}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
