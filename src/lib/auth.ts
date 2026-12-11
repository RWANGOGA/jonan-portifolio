import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { query } from "./db";

export type Role = "ADMIN" | "STAFF" | "CLIENT";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

const COOKIE_NAME = "portfolio_session";
const SESSION_DAYS = 7;

function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (secret) return new TextEncoder().encode(secret);

  // Development fallback so a local/preview run works before the real secret is
  // configured. Production deployments must set AUTH_SECRET.
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET is not set — see .env.example.");
  }
  return new TextEncoder().encode("development-only-insecure-auth-secret");
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(user: SessionUser): Promise<void> {
  const token = await new SignJWT({ email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secretKey());

  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

/** The signed-in user, re-read from the database so role changes apply at once. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secretKey());
    if (!payload.sub) return null;
    const rows = await query<SessionUser>(
      "SELECT id, email, name, role FROM users WHERE id = $1",
      [payload.sub]
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
});

export function isStaff(user: SessionUser | null): user is SessionUser {
  return !!user && (user.role === "ADMIN" || user.role === "STAFF");
}

/** Guard for the dashboard: admins and staff only. */
export async function requireStaff(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!isStaff(user)) redirect("/login?next=/admin");
  return user;
}

/** Guard for owner-only screens such as team management. */
export async function requireOwner(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!isStaff(user)) redirect("/login?next=/admin");
  if (user.role !== "ADMIN") redirect("/admin");
  return user;
}

/** Guard for the client portal. */
export async function requireClient(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/portal");
  return user;
}

export function homeFor(user: SessionUser): string {
  return isStaff(user) ? "/admin" : "/portal";
}
