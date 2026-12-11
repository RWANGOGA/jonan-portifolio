"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { AuthState } from "@/app/(auth)/actions";

type Mode = "login" | "signup" | "setup";

type Props = {
  mode: Mode;
  action: (state: AuthState, formData: FormData) => Promise<AuthState>;
  next?: string;
};

const copy: Record<Mode, { title: string; subtitle: string; submit: string }> = {
  login: {
    title: "Sign in",
    subtitle: "Access your dashboard and project workspace.",
    submit: "Sign in",
  },
  signup: {
    title: "Create an account",
    subtitle: "Track your bookings and projects in one place.",
    submit: "Create account",
  },
  setup: {
    title: "Set up the dashboard",
    subtitle: "Create the owner account for this site. This page disappears once it exists.",
    submit: "Create owner account",
  },
};

const inputStyle: React.CSSProperties = {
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

export default function AuthForm({ mode, action, next }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const text = copy[mode];

  return (
    <div
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "14px",
        padding: "36px 32px",
      }}
    >
      <h1 style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.5px", marginBottom: "8px" }}>
        {text.title}
      </h1>
      <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.7, marginBottom: "26px" }}>
        {text.subtitle}
      </p>

      <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {next ? <input type="hidden" name="next" value={next} /> : null}

        {mode !== "login" && (
          <div>
            <label htmlFor="name" style={labelStyle}>Full name</label>
            <input id="name" name="name" required autoComplete="name" style={inputStyle} />
          </div>
        )}

        <div>
          <label htmlFor="email" style={labelStyle}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" style={inputStyle} />
        </div>

        <div>
          <label htmlFor="password" style={labelStyle}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={mode === "login" ? undefined : 8}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            style={inputStyle}
          />
          {mode !== "login" && (
            <p style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "6px" }}>
              At least 8 characters.
            </p>
          )}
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
            marginTop: "4px",
            fontSize: "13px",
            fontWeight: 600,
            color: "#fff",
            backgroundColor: "var(--text)",
            border: "1px solid var(--text)",
            borderRadius: "6px",
            padding: "11px 16px",
            cursor: pending ? "wait" : "pointer",
            opacity: pending ? 0.7 : 1,
          }}
        >
          {pending ? "Working…" : text.submit}
        </button>
      </form>

      {mode === "login" && (
        <p style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "20px" }}>
          New client?{" "}
          <Link href="/signup" style={{ color: "var(--text)", textDecoration: "underline" }}>
            Create an account
          </Link>
        </p>
      )}
      {mode === "signup" && (
        <p style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "20px" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "var(--text)", textDecoration: "underline" }}>
            Sign in
          </Link>
        </p>
      )}
    </div>
  );
}
