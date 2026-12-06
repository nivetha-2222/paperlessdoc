import { Pool } from 'pg';

declare global {
  var __paperlessdocPgPool: Pool | undefined;
  var __paperlessdocSchemaReady: Promise<void> | undefined;
}

/**
 * Return the configured PostgreSQL connection string if present.
 */
export function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL;
}

/**
 * Determine whether PostgreSQL storage should be used instead of local JSON files.
 */
export function isPostgresEnabled(): boolean {
  return Boolean(getDatabaseUrl());
}

function getPool(): Pool {
  const connectionString = getDatabaseUrl();
  if (!connectionString) {
    throw new Error('DATABASE_URL or POSTGRES_URL is not configured.');
  }

  if (!globalThis.__paperlessdocPgPool) {
    const isLocal =
      connectionString.includes('localhost') ||
      connectionString.includes('127.0.0.1');

    globalThis.__paperlessdocPgPool = new Pool({
      connectionString,
      max: 5,
      ssl: isLocal ? undefined : { rejectUnauthorized: false },
    });
  }

  return globalThis.__paperlessdocPgPool;
}

/**
 * Ensure the JSON-document storage table exists before running queries.
 */
export async function getPostgresPool(): Promise<Pool> {
  const pool = getPool();

  if (!globalThis.__paperlessdocSchemaReady) {
    globalThis.__paperlessdocSchemaReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS documents (
          collection TEXT NOT NULL,
          id TEXT NOT NULL,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (collection, id)
        );
      `)
      .then(() => undefined)
      .catch((err) => {
        globalThis.__paperlessdocSchemaReady = undefined;
        throw err;
      });
  }

  await globalThis.__paperlessdocSchemaReady;
  return pool;
}
