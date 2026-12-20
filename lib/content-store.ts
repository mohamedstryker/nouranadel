/**
 * Where the dashboard's content and uploaded images are kept. Server only.
 *
 * Two places, chosen automatically:
 *
 * • Supabase (when SUPABASE_URL and SUPABASE_SECRET_KEY are set): the content
 *   lives in the `site_content` table and images in the public `portfolio`
 *   storage bucket. Works the same on Vercel or any other host.
 * • On your computer (no Supabase keys): the project folder itself, so the
 *   dashboard can be tried locally. Content goes to .data/content.json and
 *   images to public/uploads/.
 */
import 'server-only'

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache'
import { normalizeContent, type SiteContent } from './content'

const CONTENT_TAG = 'site-content'
const CONTENT_TABLE = 'site_content'
const CONTENT_ROW_ID = 1
const UPLOAD_BUCKET = 'portfolio'
const UPLOAD_PREFIX = 'uploads/'
const LOCAL_CONTENT_FILE = path.join(process.cwd(), '.data', 'content.json')
const LOCAL_UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads')

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024

const UPLOAD_TYPES: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
}

function usesSupabase() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY)
}

let client: SupabaseClient | null = null

/** Server-side client with the secret key: it bypasses row-level security. */
function supabase() {
  client ??= createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  return client
}

/** A hosted server usually cannot write to its own disk, so there Supabase is required. */
export function storageProblem(): string | null {
  if (usesSupabase()) return null
  if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
    return 'Storage is not connected yet. Add SUPABASE_URL and SUPABASE_SECRET_KEY to the environment variables, then redeploy.'
  }
  return null
}

/* ── Content ───────────────────────────────────────────────────────────────── */

async function readStoredContent(): Promise<unknown> {
  if (usesSupabase()) {
    const { data, error } = await supabase()
      .from(CONTENT_TABLE)
      .select('content')
      .eq('id', CONTENT_ROW_ID)
      .maybeSingle()
    if (error) throw error
    return data?.content ?? null
  }

  try {
    return JSON.parse(await readFile(LOCAL_CONTENT_FILE, 'utf8'))
  } catch {
    return null // nothing saved yet
  }
}

/** The saved content, read straight from storage. Used by the dashboard. */
export async function readContent(): Promise<SiteContent> {
  try {
    return normalizeContent(await readStoredContent())
  } catch (error) {
    console.error('[content] could not read saved content, using the defaults', error)
    return normalizeContent(null)
  }
}

/**
 * The saved content for the public site. Cached, so visitors never wait on
 * storage; the cache is cleared whenever the dashboard saves.
 */
export const getContent = unstable_cache(readContent, [CONTENT_TAG], { tags: [CONTENT_TAG] })

export async function writeContent(raw: unknown): Promise<SiteContent> {
  const content = normalizeContent(raw)

  if (usesSupabase()) {
    const { error } = await supabase()
      .from(CONTENT_TABLE)
      .upsert({ id: CONTENT_ROW_ID, content, updated_at: new Date().toISOString() })
    if (error) throw error
  } else {
    await mkdir(path.dirname(LOCAL_CONTENT_FILE), { recursive: true })
    await writeFile(LOCAL_CONTENT_FILE, JSON.stringify(content, null, 2), 'utf8')
  }

  // Throw away the cached copy and every page built from it.
  revalidateTag(CONTENT_TAG, { expire: 0 })
  revalidatePath('/', 'layout')
  // Not under the layout: the AI profile and the sitemap.
  revalidatePath('/llms.txt')
  revalidatePath('/sitemap.xml')

  return content
}

/* ── Images ────────────────────────────────────────────────────────────────── */

/** Checks the first bytes of the file, so a renamed non-image is refused. */
function looksLikeImage(bytes: Uint8Array, type: string) {
  const startsWith = (signature: number[], offset = 0) =>
    signature.every((byte, index) => bytes[offset + index] === byte)

  if (type === 'image/jpeg') return startsWith([0xff, 0xd8, 0xff])
  if (type === 'image/png') return startsWith([0x89, 0x50, 0x4e, 0x47])
  if (type === 'image/webp') return startsWith([0x52, 0x49, 0x46, 0x46]) && startsWith([0x57, 0x45, 0x42, 0x50], 8)
  return false
}

export class UploadError extends Error {}

/** Saves one image and returns the address to use for it on the site. */
export async function saveUpload(file: File): Promise<string> {
  const extension = UPLOAD_TYPES[file.type]
  if (!extension) throw new UploadError('Only JPG, PNG or WebP images can be uploaded.')
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError('That image is too large (4 MB at most).')

  const bytes = new Uint8Array(await file.arrayBuffer())
  if (!looksLikeImage(bytes, file.type)) throw new UploadError('That file is not a valid image.')

  // The name is ours, never the uploader's: no odd characters, no clashes.
  const name = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}.${extension}`

  if (usesSupabase()) {
    const key = `${UPLOAD_PREFIX}${name}`
    const bucket = supabase().storage.from(UPLOAD_BUCKET)
    const { error } = await bucket.upload(key, bytes, {
      contentType: file.type,
      cacheControl: String(60 * 60 * 24 * 365),
      upsert: false,
    })
    if (error) throw error
    return bucket.getPublicUrl(key).data.publicUrl
  }

  await mkdir(LOCAL_UPLOAD_DIR, { recursive: true })
  await writeFile(path.join(LOCAL_UPLOAD_DIR, name), bytes)
  return `/uploads/${name}`
}

/* ── Videos ────────────────────────────────────────────────────────────────── */

/** Largest single file the Supabase free plan accepts. */
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024

const VIDEO_TYPES: Record<string, string> = {
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'video/quicktime': 'mov',
}

/**
 * Videos are too large to pass through the site's server (hosts cap a request
 * at a few MB), so the dashboard uploads them straight to Supabase. This hands
 * out a one-time upload address for one file, and the address it will have.
 */
export async function createVideoUpload(type: string, size: number): Promise<{ uploadUrl: string; url: string }> {
  const extension = VIDEO_TYPES[type]
  if (!extension) throw new UploadError('Only MP4, WebM or MOV videos can be uploaded.')
  if (!Number.isFinite(size) || size <= 0) throw new UploadError('That video looks empty.')
  if (size > MAX_VIDEO_BYTES) {
    throw new UploadError('That video is too large (50 MB at most). Export it smaller, or upload it to YouTube or Vimeo and add the link instead.')
  }
  if (!usesSupabase()) {
    throw new UploadError('Video uploads need Supabase storage. Add SUPABASE_URL and SUPABASE_SECRET_KEY first.')
  }

  const key = `videos/${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}.${extension}`
  const bucket = supabase().storage.from(UPLOAD_BUCKET)
  const { data, error } = await bucket.createSignedUploadUrl(key)
  if (error || !data) throw error ?? new Error('Could not prepare the video upload.')

  return { uploadUrl: data.signedUrl, url: bucket.getPublicUrl(key).data.publicUrl }
}
