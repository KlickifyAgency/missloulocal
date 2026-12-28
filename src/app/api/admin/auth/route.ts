import { NextRequest, NextResponse } from 'next/server'
import { COOKIE, makeToken, isAdminAuthed } from '@/lib/admin-auth'

const COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  maxAge: 86400,
  path: '/',
}

// shortcut: counts live in this one process and reset on deploy; move to the database if the site ever runs on several servers
const failures = new Map<string, { n: number; until: number }>()
const LIMIT = 10
const WINDOW_MS = 15 * 60 * 1000

export async function GET(request: NextRequest) {
  if (!isAdminAuthed(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json({ ok: true })
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown'
  const now = Date.now()
  const f = failures.get(ip)
  if (f && f.until > now && f.n >= LIMIT) return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 })
  const { password } = await request.json()
  if (!password || !process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    if (failures.size > 1000) failures.clear()
    failures.set(ip, { n: f && f.until > now ? f.n + 1 : 1, until: now + WINDOW_MS })
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const response = NextResponse.json({ ok: true })
  response.cookies.set(COOKIE, makeToken(), COOKIE_OPTS)
  return response
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true })
  response.cookies.set(COOKIE, '', { ...COOKIE_OPTS, maxAge: 0 })
  return response
}
