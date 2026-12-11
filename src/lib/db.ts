import { Pool, type PoolClient, type QueryResultRow } from "pg";

declare global {
  // Reused across hot reloads so `next dev` does not open a pool per edit.
  var __portfolioPool: Pool | undefined;
}

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set — see .env.example.");
  }
  return new Pool({ connectionString, max: 10 });
}

export function getPool(): Pool {
  if (!globalThis.__portfolioPool) {
    globalThis.__portfolioPool = createPool();
  }
  return globalThis.__portfolioPool;
}

/** Run a parameterised query and return its rows. */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}

/** Run a set of statements inside a single transaction. */
export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}
