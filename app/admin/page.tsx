import type { Metadata } from 'next'
import { Dashboard } from '@/components/admin/dashboard'
import { LoginForm } from '@/components/admin/login-form'
import { authProblem, isSignedIn } from '@/lib/admin-auth'
import { readContent, storageProblem } from '@/lib/content-store'

export const metadata: Metadata = {
  title: 'Dashboard',
  robots: { index: false, follow: false },
}

// Always rendered fresh: it depends on who is signed in and on the latest save.
export const dynamic = 'force-dynamic'

/**
 * The dashboard, at yoursite.com/admin.
 * Signed out: the password screen. Signed in: the editor.
 */
export default async function AdminPage() {
  const setupProblem = authProblem()

  if (setupProblem) {
    return (
      <main className="grid min-h-svh place-items-center bg-background px-5 py-10 text-foreground">
        <div className="w-full max-w-md rounded-2xl border border-pink/60 bg-pink/10 p-6 md:p-8">
          <h1 className="font-display text-2xl uppercase tracking-[-0.02em]">Dashboard is not set up yet</h1>
          <p className="mt-3 text-sm leading-relaxed">{setupProblem}</p>
        </div>
      </main>
    )
  }

  if (!(await isSignedIn())) return <LoginForm />

  return <Dashboard initialContent={await readContent()} storageProblem={storageProblem()} />
}
