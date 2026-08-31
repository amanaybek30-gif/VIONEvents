"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const EVENT_TYPES = [
  "Corporate Program",
  "Graduation",
  "Birthday / Social Event",
  "Community / Partnership Event",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="ticket p-8 sm:p-10">
        <p className="serial mb-4">STATUS · SENT</p>
        <h3 className="font-display text-2xl mb-3">Message received.</h3>
        <p className="text-sm text-[var(--ink)]/70 leading-relaxed">
          Thank you for telling us about your event. Our team will get back
          to you within 24 hours with a personalized proposal.
        </p>
        <button
          className="btn btn-outline mt-8"
          onClick={() => setStatus("idle")}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="ticket p-8 sm:p-10 space-y-6">
      {/* Honeypot field, hidden from real users */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <div>
          <label htmlFor="eventDate" className="eyebrow block mb-2 opacity-70">
            Preferred date
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            className="w-full bg-transparent border-b border-[var(--line)] py-2 focus:border-[var(--gold)] outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="eventType" className="eyebrow block mb-2 opacity-70">
          Event type
        </label>
        <select
          id="eventType"
          name="eventType"
          className="w-full bg-transparent border-b border-[var(--line)] py-2 focus:border-[var(--gold)] outline-none"
          defaultValue=""
        >
          <option value="" disabled>
            Select an event type
          </option>
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow block mb-2 opacity-70">
          Tell us about your vision
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full bg-transparent border-b border-[var(--line)] py-2 focus:border-[var(--gold)] outline-none resize-none"
          placeholder="Guest count, venue ideas, budget range, anything that helps us understand your event..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-[var(--burgundy)]">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-gold w-full sm:w-auto disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow block mb-2 opacity-70">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full bg-transparent border-b border-[var(--line)] py-2 focus:border-[var(--gold)] outline-none"
      />
    </div>
  );
}
