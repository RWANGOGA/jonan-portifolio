/**
 * Canonical site URL, resolved once at build time.
 *
 * Priority:
 *  1. SITE_URL (explicit, recommended for production)
 *  2. VERCEL_PROJECT_PRODUCTION_URL (set automatically by Vercel)
 *  3. localhost (local development fallback)
 */
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Build an absolute URL for a path on this site. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl).toString();
}
