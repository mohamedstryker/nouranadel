/**
 * Sign-in for the dashboard. Server only.
 *
 * There is one password, set as the ADMIN_PASSWORD environment variable
 * (in Vercel: Project → Settings → Environment Variables). It is never stored
 * in the code or in the browser. Signing in sets a signed cookie that lasts
 * a week; the cookie holds an expiry time and a signature, not the password.
 */
import 'server-only'

import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies, headers } from 'next/headers'

const COOKIE_NAME = 'portfolio_admin'
const SESSION_SECONDS = 60 * 60 * 24 * 7
const MIN_PASSWORD_LENGTH = 8

function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? ''
}

/** Why sign-in is unavailable, or null when it is set up properly. */
export function authProblem(): string | null {
  const password = adminPassword()
  if (!password) {
    return 'No dashboard password is set. Add an ADMIN_PASSWORD environment variable, then redeploy.'
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `The dashboard password is too short. Use at least ${MIN_PASSWORD_LENGTH} characters in ADMIN_PASSWORD.`
  }
  return null
}

function sha256(value: string) {
  return createHash('sha256').update(value).digest()
}

/** Changing the password changes this key, which signs everyone out. */
function signingKey() {
  return sha256(`portfolio-admin-session:${adminPassword()}`)
}

function sign(expiresAt: number) {
  return createHmac('sha256', signingKey()).update(String(expiresAt)).digest('hex')
}

export function passwordMatches(candidate: string) {
  if (authProblem()) return false
  // Hashing first makes both sides the same length, which timingSafeEqual needs.
  return timingSafeEqual(sha256(candidate), sha256(adminPassword()))
}

export async function startSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS
  const store = await cookies()
  store.set(COOKIE_NAME, `${expiresAt}.${sign(expiresAt)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_SECONDS,
  })
}

export async function endSession() {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}

export async function isSignedIn() {
  if (authProblem()) return false

  const store = await cookies()
  const [expiresAtText, signature] = (store.get(COOKIE_NAME)?.value ?? '').split('.')
  const expiresAt = Number(expiresAtText)
  if (!signature || !Number.isFinite(expiresAt) || expiresAt < Date.now() / 1000) return false

  const expected = Buffer.from(sign(expiresAt), 'hex')
  const given = Buffer.from(signature, 'hex')
  return given.length === expected.length && timingSafeEqual(given, expected)
}

/**
 * True when a request that changes something was sent by this site's own
 * pages. Together with the strict cookie this stops other websites from
 * making a signed-in browser save things.
 */
export async function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  const host = (await headers()).get('host')
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

/* ── Slowing down password guessing ────────────────────────────────────────── */

const MAX_ATTEMPTS = 8
const WINDOW_MS = 15 * 60 * 1000
const attempts = new Map<string, { count: number; firstAt: number }>()

/**
 * Best effort only: the count lives in this server's memory, and a hosted
 * site runs on several short-lived servers. The real protection is a long,
 * unguessable password.
 */
export function tooManyAttempts(clientKey: string) {
  const now = Date.now()
  const entry = attempts.get(clientKey)
  if (!entry || now - entry.firstAt > WINDOW_MS) return false
  return entry.count >= MAX_ATTEMPTS
}

export function recordFailedAttempt(clientKey: string) {
  const now = Date.now()
  const entry = attempts.get(clientKey)
  if (!entry || now - entry.firstAt > WINDOW_MS) {
    attempts.set(clientKey, { count: 1, firstAt: now })
  } else {
    entry.count += 1
  }
}

export function clearAttempts(clientKey: string) {
  attempts.delete(clientKey)
}
