import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

describe("contactSchema", () => {
  it("accepts a complete inquiry", () => {
    const result = contactSchema.safeParse({
      name: "Alex Recruiter",
      email: "alex@example.com",
      subject: "Full Stack role",
      message: "We would like to discuss a Full Stack Developer opportunity.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an invalid email and a short message", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
    });

    expect(result.success).toBe(false);
  });
});
