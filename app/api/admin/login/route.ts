import { NextResponse } from 'next/server'
import {
  clearAdminSession,
  setAdminSession,
  verifyAdminPassword,
} from '@/lib/admin-auth'

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { password?: string }
  if (!body.password || !verifyAdminPassword(body.password)) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }
  await setAdminSession()
  return NextResponse.json({ ok: true })
}

export async function DELETE() {
  await clearAdminSession()
  return NextResponse.json({ ok: true })
}
