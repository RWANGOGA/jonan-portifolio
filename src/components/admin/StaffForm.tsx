"use client";

import { useActionState } from "react";
import type { ActionState } from "@/app/admin/actions";

export default function StaffForm({
  action,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }} className="admin-form-row">
        <input name="name" required placeholder="Full name" className="admin-input" />
        <input name="email" type="email" required placeholder="Email" className="admin-input" />
      </div>
      <input
        name="password"
        type="password"
        required
        minLength={8}
        placeholder="Temporary password (8+ characters)"
        className="admin-input"
        autoComplete="new-password"
      />

      {state?.error && <p role="alert" className="admin-error">{state.error}</p>}

      <div>
        <button type="submit" className="admin-btn" disabled={pending}>
          {pending ? "Creating…" : "Add staff account"}
        </button>
      </div>
    </form>
  );
}
