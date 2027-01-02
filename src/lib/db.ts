import postgres from "postgres";

type Sql = postgres.Sql;

const SCHEMA_VERSION = 18;

const globalForDb = globalThis as typeof globalThis & {
  __hoopfinderSql?: Sql;
  __hoopfinderSchema?: Promise<void>;
  __hoopfinderSchemaVersion?: number;
  __hoopfinderDbDownAt?: number;
};

/**
 * Public pages read cached data and no longer ask the database on every request,
 * so a failure is only believed for a minute. After that the next query decides.
 */
const DOWN_FOR_MS = 60_000;

export function getSql(): Sql | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  if (!globalForDb.__hoopfinderSql) {
    globalForDb.__hoopfinderSql = postgres(url, {
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: false,
      // IF NOT EXISTS reports a NOTICE. The driver would print each one.
      onnotice() {},
    });
  }
  return globalForDb.__hoopfinderSql;
}

/** True without a connection string, or for a minute after a query failed in this process. */
export function isDatabaseUnavailable(): boolean {
  if (!process.env.DATABASE_URL?.trim()) return true;
  const downAt = globalForDb.__hoopfinderDbDownAt;
  return downAt !== undefined && Date.now() - downAt < DOWN_FOR_MS;
}

/**
 * Asks the database now, which wakes it when it sleeps. Call it only after a visitor's own action,
 * never while rendering a page. `isDatabaseUnavailable` only knows about queries that already failed.
 */
export async function databaseResponds(): Promise<boolean> {
  return (await withDb((sql) => sql`SELECT 1`)) !== null;
}

export async function withDb<T>(fn: (sql: Sql) => Promise<T>): Promise<T | null> {
  const sql = getSql();
  if (!sql) return null;
  try {
    if (
      !globalForDb.__hoopfinderSchema ||
      globalForDb.__hoopfinderSchemaVersion !== SCHEMA_VERSION
    ) {
      globalForDb.__hoopfinderSchemaVersion = SCHEMA_VERSION;
      globalForDb.__hoopfinderSchema = ensureSchema(sql).catch((error) => {
        globalForDb.__hoopfinderSchema = undefined;
        globalForDb.__hoopfinderSchemaVersion = undefined;
        throw error;
      });
    }
    await globalForDb.__hoopfinderSchema;
    const result = await fn(sql);
    globalForDb.__hoopfinderDbDownAt = undefined;
    return result;
  } catch (error) {
    console.error(error);
    globalForDb.__hoopfinderDbDownAt = Date.now();
    return null;
  }
}

async function ensureSchema(sql: Sql) {
  const [existing] = await sql<{ ready: string | null }[]>`
    SELECT to_regclass('public.feedback_limits') AS ready
  `;
  // Production already has this table. Leave that database unchanged.
  if (existing?.ready) return;

  await sql`CREATE SEQUENCE IF NOT EXISTS submitted_court_id_seq START WITH 10000`;
  await sql`
    CREATE TABLE IF NOT EXISTS submitted_courts (
      id INTEGER PRIMARY KEY DEFAULT nextval('submitted_court_id_seq'),
      name TEXT NOT NULL,
      address TEXT NOT NULL,
      email TEXT NOT NULL,
      lat DOUBLE PRECISION NOT NULL,
      lon DOUBLE PRECISION NOT NULL,
      status TEXT NOT NULL DEFAULT 'unconfirmed',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      confirmation_token TEXT
    )
  `;
  await sql`ALTER TABLE submitted_courts ADD COLUMN IF NOT EXISTS confirmation_token TEXT`;
  await sql`
    ALTER TABLE submitted_courts
    ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}'::jsonb
  `;
  await sql`
    CREATE UNIQUE INDEX IF NOT EXISTS submitted_courts_confirmation_token_idx
    ON submitted_courts (confirmation_token)
    WHERE confirmation_token IS NOT NULL
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS court_submission_limits (
      ip TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS court_submission_limits_ip_created_idx
    ON court_submission_limits (ip, created_at)
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS court_photos (
      id TEXT PRIMARY KEY,
      court_id TEXT NOT NULL,
      content_type TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS court_photos_court_id_idx
    ON court_photos (court_id)
  `;
  // Same lowercase address as submitted_courts.email, repeated on the photo row
  // so a later account can match courts and photos by that address.
  await sql`ALTER TABLE court_photos ADD COLUMN IF NOT EXISTS email TEXT`;
  await sql`ALTER TABLE court_photos ADD COLUMN IF NOT EXISTS description TEXT`;
  await sql`
    CREATE INDEX IF NOT EXISTS court_photos_email_idx
    ON court_photos (email)
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS submitted_courts_email_idx
    ON submitted_courts (email)
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS court_photo_limits (
      ip TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS court_photo_limits_ip_created_idx
    ON court_photo_limits (ip, created_at)
  `;
  // Visitor feedback. Reading and notes stay behind the admin session.
  await sql`
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      email TEXT,
      notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS feedback_limits (
      ip TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS feedback_limits_ip_created_idx
    ON feedback_limits (ip, created_at)
  `;
}
