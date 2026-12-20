import { NextResponse } from 'next/server'
import { isSameOrigin, isSignedIn } from '@/lib/admin-auth'
import { storageProblem, writeContent } from '@/lib/content-store'

const MAX_BODY_BYTES = 1024 * 1024

/** Saves the whole content document from the dashboard. */
export async function PUT(request: Request) {
  if (!(await isSameOrigin(request))) {
    return NextResponse.json({ error: 'This request did not come from the dashboard.' }, { status: 403 })
  }
  if (!(await isSignedIn())) {
    return NextResponse.json({ error: 'You are signed out. Sign in again to save.' }, { status: 401 })
  }

  const problem = storageProblem()
  if (problem) return NextResponse.json({ error: problem }, { status: 503 })

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'There is too much content to save in one go.' }, { status: 413 })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'The content could not be read.' }, { status: 400 })
  }

  try {
    const content = await writeContent(body)
    return NextResponse.json({ ok: true, content })
  } catch (error) {
    console.error('[admin] saving content failed', error)
    return NextResponse.json({ error: 'Saving failed. Nothing was changed. Try again.' }, { status: 500 })
  }
}
