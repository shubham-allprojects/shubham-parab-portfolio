import { Send } from "lucide-react";

export function ContactFormStatic() {
  return (
    <form className="glass-card p-5 sm:p-7" noValidate>
      <h3 className="text-xl font-semibold tracking-tight">Send a message</h3>
      <p className="mt-2 text-sm leading-6 text-text-secondary">
        Recruiters and hiring managers can use this form or email directly.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            readOnly
            className="mt-2 min-h-11 w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text"
          />
        </div>
        <div>
          <label className="block text-sm font-medium" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            readOnly
            className="mt-2 min-h-11 w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text"
          />
        </div>
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium" htmlFor="subject">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          autoComplete="off"
          readOnly
          className="mt-2 min-h-11 w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text"
        />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          readOnly
          className="mt-2 min-h-28 w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text"
        />
      </div>

      <button
        type="submit"
        disabled
        className="mt-5 inline-flex min-h-[var(--button-h)] items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-[#0b0b0d] shadow-[0_10px_24px_rgba(249,115,22,0.18)]"
      >
        <Send className="size-4" aria-hidden="true" />
        Send message
      </button>
    </form>
  );
}
