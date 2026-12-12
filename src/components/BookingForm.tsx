"use client";

import { useActionState, useRef, useState } from "react";
import { BOOKING_SERVICES } from "@/lib/booking-options";
import type { BookingFormState } from "@/app/(site)/book/actions";

const fieldStyle: React.CSSProperties = {
  width: "100%",
  fontSize: "14px",
  color: "var(--text)",
  backgroundColor: "var(--bg-input)",
  border: "1px solid var(--border-mid)",
  borderRadius: "6px",
  padding: "11px 13px",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.6px",
  textTransform: "uppercase",
  color: "var(--text-3)",
  marginBottom: "7px",
};

type Props = {
  action: (state: BookingFormState, formData: FormData) => Promise<BookingFormState>;
  defaults?: { name?: string; email?: string };
};

export default function BookingForm({ action, defaults }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const [preferredAt, setPreferredAt] = useState("");
  const preferredIso = useRef<HTMLInputElement>(null);

  function handleSubmit() {
    // `datetime-local` has no timezone. Convert it to an absolute ISO instant
    // in the visitor's browser before the server sees it.
    if (preferredIso.current) {
      preferredIso.current.value = preferredAt
        ? new Date(preferredAt).toISOString()
        : "";
    }
  }

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "18px" }}
    >
      <div>
        <label htmlFor="name" style={labelStyle}>Full name</label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          defaultValue={defaults?.name ?? ""}
          style={fieldStyle}
        />
      </div>

      <div>
        <label htmlFor="email" style={labelStyle}>Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={defaults?.email ?? ""}
          style={fieldStyle}
        />
      </div>

      <div>
        <label htmlFor="service" style={labelStyle}>What do you need?</label>
        <select id="service" name="service" required defaultValue="" style={fieldStyle}>
          <option value="" disabled>Choose one</option>
          {BOOKING_SERVICES.map((service) => (
            <option key={service} value={service}>{service}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="preferredAt" style={labelStyle}>Preferred date and time</label>
        <input
          id="preferredAt"
          type="datetime-local"
          value={preferredAt}
          onChange={(event) => setPreferredAt(event.target.value)}
          style={fieldStyle}
        />
        <input ref={preferredIso} type="hidden" name="preferredAt" />
        <p style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "6px" }}>
          I&apos;ll review the request and reply by email to confirm the exact slot.
        </p>
      </div>

      <div>
        <label htmlFor="notes" style={labelStyle}>Project notes</label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          placeholder="A sentence or two about what you want to build."
          style={{ ...fieldStyle, resize: "vertical" }}
        />
      </div>

      {/* Honeypot — visually hidden, ignored by people and most screen readers. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
        }}
      >
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state?.error && (
        <p
          role="alert"
          style={{
            fontSize: "12px",
            color: "var(--avail)",
            backgroundColor: "var(--avail-dim)",
            border: "1px solid var(--avail-line)",
            borderRadius: "6px",
            padding: "9px 12px",
          }}
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        style={{
          alignSelf: "flex-start",
          fontSize: "13px",
          fontWeight: 600,
          color: "#fff",
          backgroundColor: "var(--text)",
          border: "1px solid var(--text)",
          borderRadius: "6px",
          padding: "12px 20px",
          cursor: pending ? "wait" : "pointer",
          opacity: pending ? 0.7 : 1,
        }}
      >
        {pending ? "Sending…" : "Request booking"}
      </button>
    </form>
  );
}
