'use client'

import { useState, type FormEvent } from 'react'

/** The sign-in screen of the dashboard: one password, nothing else. */
export function LoginForm() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (response.ok) {
        window.location.reload()
        return
      }
      const result = (await response.json().catch(() => null)) as { error?: string } | null
      setError(result?.error ?? 'Could not sign in. Try again.')
    } catch {
      setError('Could not reach the site. Check your internet and try again.')
    }
    setBusy(false)
  }

  return (
    <main className="grid min-h-svh place-items-center bg-background px-5 py-10 text-foreground">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-foreground/15 bg-foreground/[0.02] p-6 md:p-8">
        <h1 className="font-display text-3xl uppercase tracking-[-0.02em]">Dashboard</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Sign in to edit the site.</p>

        <label htmlFor="admin-password" className="mt-6 block text-sm font-semibold">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-foreground/20 bg-foreground/[0.04] px-4 py-3 text-base focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30"
        />

        {error && (
          <p role="alert" className="mt-3 text-sm text-pink">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy || password.length === 0}
          className="gradient-fill mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full text-sm font-bold uppercase tracking-[0.14em] text-background transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}
