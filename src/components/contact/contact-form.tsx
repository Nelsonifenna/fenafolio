"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

/**
 * Contact form with a mailto: fallback.
 *
 * There is no backend: submitting opens the visitor's email app with the
 * message pre-filled, addressed to `site.email`. To receive messages
 * directly instead, connect a form service (e.g. Formspree, Resend) later.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "opened">("idle");
  const configured = Boolean(site.email);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!configured) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Website enquiry from ${name}`;
    const body = `${message}\n\n${name}${from ? `\n${from}` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  }

  const field =
    "mt-2 block w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none focus:ring-0 focus-visible:outline-none disabled:cursor-not-allowed";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <fieldset disabled={!configured} className="flex flex-col gap-8 disabled:opacity-60">
        <legend className="sr-only">Send a message</legend>
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow">Name</span>
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              className={field}
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="eyebrow">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className={field}
              placeholder="you@example.com"
            />
          </label>
        </div>
        <label className="block">
          <span className="eyebrow">Message</span>
          <textarea
            name="message"
            required
            rows={5}
            className={`${field} resize-y`}
            placeholder="What would you like to talk about?"
          />
        </label>
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={!configured}
          className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent disabled:cursor-not-allowed disabled:bg-muted"
        >
          Open in email app
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-muted" aria-live="polite">
          {!configured
            ? "This form is turned off until an email address is added in src/data/site.ts."
            : status === "opened"
              ? "Your email app should have opened with the message ready to send."
              : "This opens your own email app with the message pre-filled. Nothing is stored on this site."}
        </p>
      </div>
    </form>
  );
}
