import { z } from "zod";
import type { ContactInput } from "./contact-validate";

export type { ContactInput };

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Name is too long."),
  email: z.email("Enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Enter a subject.")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Write a message of at least 20 characters.")
    .max(4000, "Message is too long."),
  company: z.string().max(0).optional(),
});
