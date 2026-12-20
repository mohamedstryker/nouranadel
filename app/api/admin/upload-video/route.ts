import { NextResponse } from 'next/server'
import { isSameOrigin, isSignedIn } from '@/lib/admin-auth'
import { UploadError, createVideoUpload, storageProblem } from '@/lib/content-store'

/** Gives the dashboard a one-time address to upload one video straight to storage. */
export async function POST(request: Request) {
  if (!(await isSameOrigin(request))) {
    return NextResponse.json({ error: 'This request did not come from the dashboard.' }, { status: 403 })
  }
  if (!(await isSignedIn())) {
    return NextResponse.json({ error: 'You are signed out. Sign in again to upload.' }, { status: 401 })
  }

  const problem = storageProblem()
  if (problem) return NextResponse.json({ error: problem }, { status: 503 })

  const body = (await request.json().catch(() => null)) as { type?: unknown; size?: unknown } | null
  try {
    const upload = await createVideoUpload(String(body?.type ?? ''), Number(body?.size))
    return NextResponse.json({ ok: true, ...upload })
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('[admin] preparing a video upload failed', error)
    return NextResponse.json({ error: 'The upload could not start. Try again.' }, { status: 500 })
  }
}
