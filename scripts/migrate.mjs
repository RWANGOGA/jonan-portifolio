/**
 * Applies pending SQL migrations and seeds the project list on first run.
 * Used by `npm run db:migrate` and by `vercel-build`.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";

const root = process.cwd();
const migrationsDir = path.join(root, "db", "migrations");
const seedFile = path.join(root, "db", "seed", "projects.json");
const SEED_MARKER = "seed:projects-v1";
const LOCK_KEY = "portfolio:migrations";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_DIRECT || process.env.DATABASE_URL,
});

async function waitForDatabase() {
  for (let attempt = 1; attempt <= 60; attempt++) {
    try {
      await pool.query("SELECT 1");
      return;
    } catch (error) {
      if (attempt === 60) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

async function applyMigrations() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  const applied = new Set(
    (await pool.query("SELECT name FROM schema_migrations")).rows.map((r) => r.name)
  );

  const files = (await readdir(migrationsDir)).filter((f) => f.endsWith(".sql")).sort();

  for (const file of files) {
    if (applied.has(file)) continue;
    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
      await client.query("COMMIT");
      console.log(`[migrate] applied ${file}`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  if (!applied.has(SEED_MARKER)) {
    const seed = JSON.parse(await readFile(seedFile, "utf8"));
    for (const project of seed) {
      await pool.query(
        `INSERT INTO projects (id, tag, title, description, url, featured, published, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (id) DO NOTHING`,
        [
          project.id,
          project.tag,
          project.title,
          project.description,
          project.url ?? null,
          project.featured ?? false,
          project.published ?? true,
          project.sortOrder ?? 0,
        ]
      );
    }
    await pool.query("INSERT INTO schema_migrations (name) VALUES ($1)", [SEED_MARKER]);
    console.log(`[migrate] seeded ${seed.length} projects`);
  }

  console.log("[migrate] database is up to date");
}

async function run() {
  await waitForDatabase();

  // Serialise concurrent builds (for example a preview and production deploy
  // starting at the same time) so two processes cannot apply a migration twice.
  const lock = await pool.connect();
  try {
    await lock.query(`SELECT pg_advisory_lock(hashtext('${LOCK_KEY}'))`);
    await applyMigrations();
  } finally {
    await lock
      .query(`SELECT pg_advisory_unlock(hashtext('${LOCK_KEY}'))`)
      .catch(() => {});
    lock.release();
  }
}

run()
  .catch((error) => {
    console.error("[migrate] failed:", error);
    process.exit(1);
  })
  .finally(() => pool.end());
