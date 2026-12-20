import { NextResponse } from 'next/server'
import { isSameOrigin, isSignedIn } from '@/lib/admin-auth'
import { UploadError, saveUpload, storageProblem } from '@/lib/content-store'

/** Stores one image sent from the dashboard and answers with its address. */
export async function POST(request: Request) {
  if (!(await isSameOrigin(request))) {
    return NextResponse.json({ error: 'This request did not come from the dashboard.' }, { status: 403 })
  }
  if (!(await isSignedIn())) {
    return NextResponse.json({ error: 'You are signed out. Sign in again to upload.' }, { status: 401 })
  }

  const problem = storageProblem()
  if (problem) return NextResponse.json({ error: problem }, { status: 503 })

  const form = await request.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No image was received.' }, { status: 400 })
  }

  try {
    return NextResponse.json({ ok: true, url: await saveUpload(file) })
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('[admin] upload failed', error)
    return NextResponse.json({ error: 'The upload failed. Try again.' }, { status: 500 })
  }
}
