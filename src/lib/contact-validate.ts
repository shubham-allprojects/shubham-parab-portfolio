export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
};

export type ContactField = keyof ContactInput;

export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactField(
  field: ContactField,
  value: string,
): string | undefined {
  const trimmed = value.trim();

  if (field === "name") {
    if (trimmed.length < 2) return "Enter your name.";
    if (trimmed.length > 80) return "Name is too long.";
    return undefined;
  }

  if (field === "email") {
    if (!EMAIL_PATTERN.test(value.trim())) return "Enter a valid email address.";
    return undefined;
  }

  if (field === "subject") {
    if (trimmed.length < 3) return "Enter a subject.";
    if (trimmed.length > 120) return "Subject is too long.";
    return undefined;
  }

  if (field === "message") {
    if (trimmed.length < 20) return "Write a message of at least 20 characters.";
    if (trimmed.length > 4000) return "Message is too long.";
    return undefined;
  }

  if (trimmed.length > 0) return "Invalid form data.";
  return undefined;
}

export function validateContactInput(values: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  (["name", "email", "subject", "message", "company"] as const).forEach((field) => {
    const message = validateContactField(field, values[field] ?? "");
    if (message) {
      errors[field] = message;
    }
  });

  return errors;
}

export function normalizeContactInput(values: ContactInput): ContactInput {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
    company: values.company?.trim() ?? "",
  };
}
