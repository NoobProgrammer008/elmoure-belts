import crypto from 'crypto'
import { cookies } from 'next/headers'

const COOKIE_NAME = 'elmoure_admin_session'

function getAdminSecret(): string {
  return process.env.ADMIN_SECRET || 'elmoure-admin-dev-secret'
}

function signToken(payload: string): string {
  return crypto
    .createHmac('sha256', getAdminSecret())
    .update(payload)
    .digest('hex')
}

export function verifyAdminPassword(password: string): boolean {
  const expected = getAdminSecret()
  if (password.length !== expected.length) return false
  return crypto.timingSafeEqual(Buffer.from(password), Buffer.from(expected))
}

export async function setAdminSession(): Promise<void> {
  const payload = `admin:${Date.now()}`
  const sig = signToken(payload)
  const jar = await cookies()
  jar.set(COOKIE_NAME, `${payload}.${sig}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
}

export async function clearAdminSession(): Promise<void> {
  const jar = await cookies()
  jar.delete(COOKIE_NAME)
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies()
  const raw = jar.get(COOKIE_NAME)?.value
  if (!raw) return false
  const idx = raw.lastIndexOf('.')
  if (idx === -1) return false
  const payload = raw.slice(0, idx)
  const sig = raw.slice(idx + 1)
  const expectedSig = signToken(payload)
  if (sig.length !== expectedSig.length) return false
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))
}
