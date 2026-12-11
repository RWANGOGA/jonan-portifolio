import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { getSessionUser, homeFor } from "@/lib/auth";
import { query } from "@/lib/db";
import { loginAction } from "../actions";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getSessionUser();
  if (user) redirect(homeFor(user));

  const [{ count }] = await query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM users WHERE role IN ('ADMIN', 'STAFF')"
  );
  const needsSetup = Number(count) === 0;
  const { next } = await searchParams;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {needsSetup && (
        <div
          style={{
            fontSize: "12px",
            lineHeight: 1.7,
            color: "var(--text-2)",
            backgroundColor: "var(--accent-dim)",
            border: "1px solid var(--accent-line)",
            borderRadius: "8px",
            padding: "12px 14px",
          }}
        >
          The dashboard has no owner yet.{" "}
          <Link href="/setup" style={{ color: "var(--text)", textDecoration: "underline" }}>
            Set up the dashboard
          </Link>
        </div>
      )}
      <AuthForm mode="login" action={loginAction} next={next} />
    </div>
  );
}
