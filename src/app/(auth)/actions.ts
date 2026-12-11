"use server";

import { redirect } from "next/navigation";
import { query, withTransaction } from "@/lib/db";
import {
  createSession,
  destroySession,
  hashPassword,
  homeFor,
  verifyPassword,
  type SessionUser,
} from "@/lib/auth";
import { checkRateLimit, requestKey } from "@/lib/rate-limit";

export type AuthState = { error?: string };

type UserRow = SessionUser & { password_hash: string };

function safeNext(value: FormDataEntryValue | null, fallback: string): string {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

function normaliseEmail(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim().toLowerCase();
}

export async function loginAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (!(await checkRateLimit(await requestKey("login", email), 10, 15 * 60))) {
    return { error: "Too many sign-in attempts. Please try again in a few minutes." };
  }

  const rows = await query<UserRow>(
    "SELECT id, email, name, role, password_hash FROM users WHERE email = $1",
    [email]
  );
  const user = rows[0];

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return { error: "Invalid email or password." };
  }

  const sessionUser: SessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };

  await createSession(sessionUser);
  redirect(safeNext(formData.get("next"), homeFor(sessionUser)));
}

export async function signupAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");

  if (!name || !email) return { error: "Name and email are required." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (!(await checkRateLimit(await requestKey("signup", email), 5, 60 * 60))) {
    return { error: "Too many accounts created from this device. Please try later." };
  }

  const rows = await query<SessionUser>(
    `INSERT INTO users (email, name, password_hash, role)
     VALUES ($1, $2, $3, 'CLIENT')
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email, name, role`,
    [email, name, await hashPassword(password)]
  );

  if (!rows[0]) return { error: "An account with that email already exists." };

  await createSession(rows[0]);
  redirect("/portal");
}

/** Creates the first admin account. Only available while no users exist. */
export async function setupAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");

  if (!name || !email) return { error: "Name and email are required." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (!(await checkRateLimit(await requestKey("setup", email), 5, 60 * 60))) {
    return { error: "Too many setup attempts. Please try again later." };
  }

  const passwordHash = await hashPassword(password);

  let owner: SessionUser | null = null;
  try {
    owner = await withTransaction(async (client) => {
      // Serialise concurrent setup attempts: only one request can pass the
      // "no owner yet" check and insert the first admin.
      await client.query("SELECT pg_advisory_xact_lock(hashtext('portfolio:setup'))");

      const count = await client.query<{ count: string }>(
        "SELECT COUNT(*)::text AS count FROM users WHERE role IN ('ADMIN', 'STAFF')"
      );
      if (Number(count.rows[0]?.count ?? 0) > 0) return null;

      const inserted = await client.query<SessionUser>(
        `INSERT INTO users (email, name, password_hash, role)
         VALUES ($1, $2, $3, 'ADMIN')
         RETURNING id, email, name, role`,
        [email, name, passwordHash]
      );
      return inserted.rows[0] ?? null;
    });
  } catch (error) {
    console.error("[auth] setup failed:", error);
    return { error: "Could not create the owner account. Please try again." };
  }

  if (!owner) {
    return { error: "This site is already set up. Please sign in instead." };
  }

  await createSession(owner);
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}


