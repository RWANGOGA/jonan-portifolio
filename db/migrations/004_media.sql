-- Uploaded project covers, stored in Postgres so they survive serverless
-- deployments (Vercel's filesystem is ephemeral and per-instance).

CREATE TABLE IF NOT EXISTS media (
  id           text PRIMARY KEY,
  content_type text NOT NULL,
  data         bytea NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);
