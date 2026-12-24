import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";
import {
  normalizeContactInput,
  validateContactInput,
} from "./contact-validate";

const validInquiry = {
  name: "Alex Recruiter",
  email: "alex@example.com",
  subject: "Full Stack role",
  message: "We would like to discuss a Full Stack Developer opportunity.",
  company: "",
};

describe("validateContactInput", () => {
  it("accepts a complete inquiry", () => {
    expect(validateContactInput(validInquiry)).toEqual({});
    expect(contactSchema.safeParse(validInquiry).success).toBe(true);
  });

  it("returns the same field messages as the server schema", () => {
    const invalid = {
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
      company: "",
    };

    expect(validateContactInput(invalid)).toEqual({
      name: "Enter your name.",
      email: "Enter a valid email address.",
      subject: "Enter a subject.",
      message: "Write a message of at least 20 characters.",
    });
    expect(contactSchema.safeParse(invalid).success).toBe(false);
  });

  it("trims values before submit", () => {
    expect(
      normalizeContactInput({
        name: "  Alex Recruiter  ",
        email: "  alex@example.com  ",
        subject: "  Full Stack role  ",
        message: "  We would like to discuss a Full Stack Developer opportunity.  ",
        company: "",
      }),
    ).toEqual(validInquiry);
  });
});
