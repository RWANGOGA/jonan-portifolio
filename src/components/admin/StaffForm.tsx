"use client";

import { useActionState } from "react";
import type { ActionState } from "@/app/admin/actions";

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "10.5px",
  fontWeight: 700,
  letterSpacing: "0.7px",
  textTransform: "uppercase",
  color: "var(--text-3)",
  marginBottom: "6px",
};

export default function StaffForm({
  action,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div>
        <label htmlFor="staff-name" style={labelStyle}>
          Full name
        </label>
        <input
          id="staff-name"
          name="name"
          required
          placeholder="e.g. Aisha Nakato"
          className="admin-input"
          autoComplete="name"
        />
      </div>

      <div>
        <label htmlFor="staff-email" style={labelStyle}>
          Email
        </label>
        <input
          id="staff-email"
          name="email"
          type="email"
          required
          placeholder="name@example.com"
          className="admin-input"
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="staff-password" style={labelStyle}>
          Temporary password
        </label>
        <input
          id="staff-password"
          name="password"
          type="password"
          required
          minLength={8}
          placeholder="At least 8 characters"
          className="admin-input"
          autoComplete="new-password"
        />
      </div>

      {state?.error && <p role="alert" className="admin-error">{state.error}</p>}

      <button type="submit" className="admin-btn" disabled={pending}>
        {pending ? "Creating…" : "Create staff account"}
      </button>

      <p style={{ fontSize: "11px", color: "var(--text-3)", lineHeight: 1.6 }}>
        Share the password with them directly. They can sign in at <code>/login</code>{" "}
        immediately.
      </p>
    </form>
  );
}
