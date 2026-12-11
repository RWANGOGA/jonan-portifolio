import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { getSessionUser, homeFor } from "@/lib/auth";
import { signupAction } from "../actions";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect(homeFor(user));

  return <AuthForm mode="signup" action={signupAction} />;
}
