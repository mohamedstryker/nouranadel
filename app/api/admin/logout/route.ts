import { NextResponse } from 'next/server'
import { endSession, isSameOrigin } from '@/lib/admin-auth'

export async function POST(request: Request) {
  if (!(await isSameOrigin(request))) {
    return NextResponse.json({ error: 'This request did not come from the dashboard.' }, { status: 403 })
  }
  await endSession()
  return NextResponse.json({ ok: true })
}
