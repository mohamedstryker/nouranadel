import { NextResponse } from 'next/server'
import {
  authProblem,
  clearAttempts,
  isSameOrigin,
  passwordMatches,
  recordFailedAttempt,
  startSession,
  tooManyAttempts,
} from '@/lib/admin-auth'

const FAILURE_DELAY_MS = 700

export async function POST(request: Request) {
  if (!(await isSameOrigin(request))) {
    return NextResponse.json({ error: 'This request did not come from the dashboard.' }, { status: 403 })
  }

  const problem = authProblem()
  if (problem) return NextResponse.json({ error: problem }, { status: 503 })

  const clientKey = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (tooManyAttempts(clientKey)) {
    return NextResponse.json({ error: 'Too many wrong passwords. Wait 15 minutes and try again.' }, { status: 429 })
  }

  const body = (await request.json().catch(() => null)) as { password?: unknown } | null
  const password = typeof body?.password === 'string' ? body.password : ''

  if (!passwordMatches(password)) {
    recordFailedAttempt(clientKey)
    // A short pause makes guessing passwords one after another much slower.
    await new Promise((resolve) => setTimeout(resolve, FAILURE_DELAY_MS))
    return NextResponse.json({ error: 'That password is not right.' }, { status: 401 })
  }

  clearAttempts(clientKey)
  await startSession()
  return NextResponse.json({ ok: true })
}
