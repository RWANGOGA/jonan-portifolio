import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import AuthForm from "@/components/auth/AuthForm";
import { query } from "@/lib/db";
import { setupAction } from "../actions";

export const metadata: Metadata = {
  title: "Set up the dashboard",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function SetupPage() {
  // Stop prerendering before the database call: this page must render per
  // request, and `next build` must not need DATABASE_URL to succeed.
  await connection();

  // Only dashboard accounts claim this page: clients can sign themselves up
  // before the owner sets the site up, and that must not lock the owner out.
  const rows = await query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM users WHERE role IN ('ADMIN', 'STAFF')"
  );
  if (Number(rows[0]?.count ?? 0) > 0) redirect("/login");

  return <AuthForm mode="setup" action={setupAction} />;
}
