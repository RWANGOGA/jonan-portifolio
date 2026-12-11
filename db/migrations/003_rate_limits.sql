-- Simple fixed-window rate limiting for auth and booking endpoints.
-- One row per key (for example "login:someone@example.com").

CREATE TABLE IF NOT EXISTS rate_limits (
  key      text PRIMARY KEY,
  count    integer NOT NULL DEFAULT 0,
  reset_at timestamptz NOT NULL
);
