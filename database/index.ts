import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

const globalForDb = globalThis as unknown as {
  conn: postgres.Sql | undefined
  db: PostgresJsDatabase<typeof schema> | undefined
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0)
}

export function getDb(): PostgresJsDatabase<typeof schema> | null {
  if (!isDatabaseConfigured()) {
    return null
  }

  if (!globalForDb.db) {
    const conn =
      globalForDb.conn ??
      postgres(process.env.DATABASE_URL!, {
        max: 10,
        idle_timeout: 20,
        connect_timeout: 10,
      })
    globalForDb.conn = conn
    globalForDb.db = drizzle(conn, { schema })
  }

  return globalForDb.db
}

export * from './schema'
