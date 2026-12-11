import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { query } from "@/lib/db";
import { setupAction } from "../actions";

export const metadata: Metadata = {
  title: "Set up the dashboard",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function SetupPage() {
  // Only dashboard accounts claim this page: clients can sign themselves up
  // before the owner sets the site up, and that must not lock the owner out.
  const rows = await query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM users WHERE role IN ('ADMIN', 'STAFF')"
  );
  if (Number(rows[0]?.count ?? 0) > 0) redirect("/login");

  return <AuthForm mode="setup" action={setupAction} />;
}
