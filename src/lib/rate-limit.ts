import { headers } from "next/headers";
import { query } from "./db";

/**
 * Fixed-window rate limiter backed by Postgres.
 *
 * Returns true when the request is allowed. The increment is a single atomic
 * upsert, so it behaves correctly across serverless instances.
 *
 * Fails open (returns true) if the database call errors so a transient database
 * problem cannot permanently lock users out.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<boolean> {
  try {
    const rows = await query<{ count: number }>(
      `INSERT INTO rate_limits (key, count, reset_at)
       VALUES ($1, 1, now() + make_interval(secs => $2))
       ON CONFLICT (key) DO UPDATE SET
         count = CASE
           WHEN rate_limits.reset_at <= now() THEN 1
           ELSE rate_limits.count + 1
         END,
         reset_at = CASE
           WHEN rate_limits.reset_at <= now() THEN now() + make_interval(secs => $2)
           ELSE rate_limits.reset_at
         END
       RETURNING count`,
      [key, windowSeconds]
    );
    return Number(rows[0]?.count ?? 1) <= limit;
  } catch (error) {
    console.error("[rate-limit] check failed, allowing request:", error);
    return true;
  }
}

/** Builds a per-IP (and optionally per-identity) limiter key. */
export async function requestKey(scope: string, identity = ""): Promise<string> {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for") ?? "";
  const ip =
    forwarded.split(",")[0]?.trim() || store.get("x-real-ip") || "unknown";
  return `${scope}:${ip}:${identity.toLowerCase()}`;
}
