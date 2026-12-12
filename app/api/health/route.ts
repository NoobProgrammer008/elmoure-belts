import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'
import { getDb, isDatabaseConfigured } from '@/database'

export async function GET() {
  const dbConfigured = isDatabaseConfigured()
  let dbConnected = false

  if (dbConfigured) {
    try {
      const db = getDb()
      if (db) {
        await db.execute(sql`SELECT 1`)
        dbConnected = true
      }
    } catch {
      dbConnected = false
    }
  }

  return NextResponse.json({
    status: 'ok',
    service: 'elmoure-belts',
    databaseConfigured: dbConfigured,
    databaseConnected: dbConnected,
    timestamp: new Date().toISOString(),
  })
}
