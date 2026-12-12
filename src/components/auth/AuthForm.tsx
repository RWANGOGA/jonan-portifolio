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

const copy: Record<
  Mode,
  { eyebrow: string; title: string; subtitle: string; submit: string }
> = {
  login: {
    eyebrow: "Welcome back",
    title: "Sign in",
    subtitle: "Access your dashboard and project workspace.",
    submit: "Sign in",
  },
  signup: {
    eyebrow: "Client access",
    title: "Create an account",
    subtitle: "Track your bookings and project updates in one place.",
    submit: "Create account",
  },
  setup: {
    eyebrow: "First run",
    title: "Set up the dashboard",
    subtitle:
      "Create the owner account for this site. This page disappears once it exists.",
    submit: "Create owner account",
  },
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "10.5px",
  fontWeight: 700,
  letterSpacing: "0.7px",
  textTransform: "uppercase",
  color: "var(--text-3)",
  marginBottom: "6px",
};

export default function AuthForm({ mode, action, next }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const text = copy[mode];

  return (
    <div className="auth-card">
      <p className="dash-eyebrow">{text.eyebrow}</p>
      <h1
        style={{
          fontSize: "26px",
          fontWeight: 700,
          letterSpacing: "-0.9px",
          lineHeight: 1.15,
        }}
      >
        {text.title}
      </h1>
      <p
        style={{
          fontSize: "13px",
          color: "var(--text-2)",
          lineHeight: 1.7,
          marginTop: "8px",
          marginBottom: "26px",
        }}
      >
        {text.subtitle}
      </p>

      <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {next ? <input type="hidden" name="next" value={next} /> : null}

        {mode !== "login" && (
          <div>
            <label htmlFor="name" style={labelStyle}>
              Full name
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className="admin-input"
              placeholder="Your name"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" style={labelStyle}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="admin-input"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" style={labelStyle}>
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={mode === "login" ? undefined : 8}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            className="admin-input"
            placeholder={mode === "login" ? "Your password" : "At least 8 characters"}
          />
          {mode !== "login" && (
            <p style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "6px" }}>
              At least 8 characters.
            </p>
          )}
        </div>

        {state?.error && (
          <p role="alert" className="admin-error">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          className="admin-btn"
          disabled={pending}
          style={{ marginTop: "4px", width: "100%", padding: "11px 16px", fontSize: "13px" }}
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
