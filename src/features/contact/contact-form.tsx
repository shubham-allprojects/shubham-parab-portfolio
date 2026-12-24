"use client";

import { LoaderCircle, Send } from "lucide-react";
import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  normalizeContactInput,
  validateContactField,
  validateContactInput,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact-validate";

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
  const [values, setValues] = useState<ContactInput>(defaultValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>(
    {},
  );
  const submitLockRef = useRef(false);
  const isSubmitting = status === "submitting";

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (touched[field] || errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        const message = validateContactField(field, value);
        if (message) {
          next[field] = message;
        } else {
          delete next[field];
        }
        return next;
      });
    }
  }

  function markTouched(field: ContactField) {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => {
      const next = { ...current };
      const message = validateContactField(field, values[field] ?? "");
      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }
      return next;
    });
  }

  async function sendMessage(payload: ContactInput) {
    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as { message?: string };

      if (response.status === 503) {
        setStatus("unconfigured");
        setServerMessage(
          body.message ??
            "Email delivery is not configured yet. Use the email link instead.",
        );
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setServerMessage(body.message ?? "The message could not be sent.");
        return;
      }

      setValues(defaultValues);
      setErrors({});
      setTouched({});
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

    const nextErrors = validateContactInput(values);
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
      company: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      submitLockRef.current = false;
      return;
    }

    void sendMessage(normalizeContactInput(values)).finally(() => {
      submitLockRef.current = false;
    });
  }

  const mailto = `mailto:${siteConfig.email}`;

  return (
    <form
      className="glass-card p-5 sm:p-7"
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
          name="name"
          autoComplete="name"
          disabled={isSubmitting}
          value={values.name}
          error={errors.name}
          onBlur={() => markTouched("name")}
          onChange={(event) => updateField("name", event.target.value)}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          disabled={isSubmitting}
          value={values.email}
          error={errors.email}
          onBlur={() => markTouched("email")}
          onChange={(event) => updateField("email", event.target.value)}
        />
      </div>
      <div className="mt-4">
        <Field
          label="Subject"
          name="subject"
          autoComplete="off"
          disabled={isSubmitting}
          value={values.subject}
          error={errors.subject}
          onBlur={() => markTouched("subject")}
          onChange={(event) => updateField("subject", event.target.value)}
        />
      </div>
      <div className="mt-4">
        <TextAreaField
          label="Message"
          name="message"
          disabled={isSubmitting}
          value={values.message}
          error={errors.message}
          onBlur={() => markTouched("message")}
          onChange={(event) => updateField("message", event.target.value)}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company ?? ""}
          onChange={(event) => updateField("company", event.target.value)}
        />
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

function Field({ label, error, id, onChange, ...props }: FieldProps) {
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
        onChange={onChange as (event: ChangeEvent<HTMLInputElement>) => void}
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

function TextAreaField({
  label,
  error,
  id,
  onChange,
  ...props
}: TextAreaFieldProps) {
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
        onChange={onChange as (event: ChangeEvent<HTMLTextAreaElement>) => void}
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
