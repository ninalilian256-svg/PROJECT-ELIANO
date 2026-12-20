import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getConnectionString } from "@netlify/database";

function resolveDatabaseUrl() {
  // Explicit connection string: local development, CI, or a self-managed Postgres.
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  // Netlify Database connection string, injected into builds and functions.
  if (process.env.NETLIFY_DB_URL) return process.env.NETLIFY_DB_URL;
  try {
    return getConnectionString();
  } catch {
    throw new Error("DATABASE_URL is required (or connect this site to Netlify Database)");
  }
}

// Serverless functions should keep a single short-lived connection per instance.
const isServerless = Boolean(process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME);

const globalForDb = globalThis as typeof globalThis & {
  __elianoPgPool?: Pool;
  __elianoDb?: ReturnType<typeof createDb>;
};

function createPool() {
  return new Pool({
    connectionString: resolveDatabaseUrl(),
    max: isServerless ? 1 : 10,
    idleTimeoutMillis: isServerless ? 10_000 : 30_000,
    connectionTimeoutMillis: 10_000,
  });
}

function createDb() {
  return drizzle(getPool());
}

function getPool(): Pool {
  if (!globalForDb.__elianoPgPool) {
    const pool = createPool();
    pool.on("error", (err) => console.error("[db] idle client error", err));
    globalForDb.__elianoPgPool = pool;
  }
  return globalForDb.__elianoPgPool;
}

function getDb() {
  if (!globalForDb.__elianoDb) globalForDb.__elianoDb = createDb();
  return globalForDb.__elianoDb;
}

type Db = ReturnType<typeof createDb>;

// Lazy proxies: importing this module never opens a connection or requires env vars,
// which keeps `next build` working even when database credentials are only present at runtime.
export const pool: Pool = new Proxy({} as Pool, {
  get(_target, prop) {
    const pool = getPool();
    const value = Reflect.get(pool, prop);
    return typeof value === "function" ? value.bind(pool) : value;
  },
});

export const db: Db = new Proxy({} as Db, {
  get(_target, prop) {
    const instance = getDb();
    const value = Reflect.get(instance, prop);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
