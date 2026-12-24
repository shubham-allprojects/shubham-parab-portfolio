"use client";

import type { ReactNode } from "react";
import { DeferredLoader } from "@/components/shared/defer-until-visible";

const loadContactMethods = () =>
  import("./contact-methods").then((mod) => mod.ContactMethods);
const loadContactForm = () =>
  import("./contact-form").then((mod) => mod.ContactForm);

export function ContactMethodsLoader({ fallback }: { fallback: ReactNode }) {
  return (
    <DeferredLoader
      hashId="contact"
      fallback={fallback}
      load={loadContactMethods}
    />
  );
}

export function ContactFormLoader({ fallback }: { fallback: ReactNode }) {
  return (
    <DeferredLoader
      hashId="contact"
      fallback={fallback}
      load={loadContactForm}
    />
  );
}
