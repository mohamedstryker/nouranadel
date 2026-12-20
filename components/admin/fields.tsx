'use client'

import { useId, useRef, useState, type ReactNode } from 'react'
import { compressImage } from '@/lib/image-compress'
import { isSlotImage } from '@/lib/portfolio-data'

/* Building blocks for the dashboard forms: text boxes, image pickers and the
   add / move / remove controls used by every list. */

const inputClass =
  'w-full rounded-xl border border-foreground/20 bg-foreground/[0.04] px-4 py-3 text-base text-foreground placeholder:text-foreground/35 transition-colors focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30'

const smallButtonClass =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-foreground/25 px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-lime hover:text-lime disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-foreground/25 disabled:hover:text-foreground'

type FieldShellProps = {
  label: string
  hint?: string
  htmlFor: string
  children: ReactNode
}

function FieldShell({ label, hint, htmlFor, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-foreground">
        {label}
      </label>
      {hint && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{hint}</p>}
      <div className="mt-2">{children}</div>
    </div>
  )
}

type TextFieldProps = {
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: 'text' | 'email' | 'url' | 'tel'
  inputMode?: 'text' | 'numeric' | 'email' | 'url' | 'tel'
  maxLength?: number
}

export function TextField({ label, hint, value, onChange, placeholder, type = 'text', inputMode, maxLength }: TextFieldProps) {
  const id = useId()
  return (
    <FieldShell label={label} hint={hint} htmlFor={id}>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
    </FieldShell>
  )
}

type TextAreaProps = {
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  maxLength?: number
}

export function TextArea({ label, hint, value, onChange, placeholder, rows = 4, maxLength }: TextAreaProps) {
  const id = useId()
  return (
    <FieldShell label={label} hint={hint} htmlFor={id}>
      <textarea
        id={id}
        rows={rows}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} resize-y leading-relaxed`}
      />
      {maxLength && (
        <p className="mt-1 text-right text-xs tabular-nums text-muted-foreground">
          {value.length} / {maxLength}
        </p>
      )}
    </FieldShell>
  )
}

type CommaListFieldProps = {
  label: string
  hint?: string
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
}

/** A list typed as "one, two, three". Kept as text while typing so commas are not eaten. */
export function CommaListField({ label, hint, value, onChange, placeholder }: CommaListFieldProps) {
  const [draft, setDraft] = useState(value.join(', '))
  const lastValue = useRef(value)

  // Follow outside changes (for example after saving), not our own typing.
  if (lastValue.current !== value) {
    lastValue.current = value
    const typed = draft.split(',').map((item) => item.trim()).filter(Boolean)
    if (typed.join('|') !== value.join('|')) setDraft(value.join(', '))
  }

  return (
    <TextField
      label={label}
      hint={hint}
      value={draft}
      placeholder={placeholder}
      onChange={(next) => {
        setDraft(next)
        const items = next.split(',').map((item) => item.trim()).filter(Boolean)
        lastValue.current = items
        onChange(items)
      }}
    />
  )
}

/* ── Images ────────────────────────────────────────────────────────────────── */

/** Shrinks the picture, sends it to the site, and gives back its address. */
export async function uploadImage(file: File): Promise<string> {
  const compressed = await compressImage(file)
  const form = new FormData()
  form.append('file', compressed)

  const response = await fetch('/api/admin/upload', { method: 'POST', body: form })
  const result = (await response.json().catch(() => null)) as { url?: string; error?: string } | null
  if (!response.ok || !result?.url) {
    throw new Error(result?.error ?? 'The upload failed. Try again.')
  }
  return result.url
}

export const ACCEPTED_VIDEOS = 'video/mp4,video/webm,video/quicktime'
const MAX_VIDEO_MB = 50

/**
 * Sends a video straight to storage (videos are too big to go through the
 * site's server) and gives back its address. `onProgress` gets 0–100.
 */
export async function uploadVideo(file: File, onProgress?: (percent: number) => void): Promise<string> {
  if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
    throw new Error(`That video is too large (${MAX_VIDEO_MB} MB at most). Export it smaller, or upload it to YouTube or Vimeo and add the link instead.`)
  }

  const response = await fetch('/api/admin/upload-video', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: file.type, size: file.size }),
  })
  const result = (await response.json().catch(() => null)) as { uploadUrl?: string; url?: string; error?: string } | null
  if (!response.ok || !result?.uploadUrl || !result.url) {
    throw new Error(result?.error ?? 'The upload could not start. Try again.')
  }

  // Same request shape as Supabase's own uploadToSignedUrl, with progress.
  const body = new FormData()
  body.append('cacheControl', String(60 * 60 * 24 * 365))
  body.append('', file)

  await new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest()
    request.open('PUT', result.uploadUrl!)
    request.setRequestHeader('x-upsert', 'false')
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100))
    }
    request.onload = () =>
      request.status >= 200 && request.status < 300
        ? resolve()
        : reject(new Error('The video upload failed. Try again.'))
    request.onerror = () => reject(new Error('The video upload failed. Check your connection and try again.'))
    request.send(body)
  })

  return result.url
}

const ACCEPTED_IMAGES = 'image/jpeg,image/png,image/webp'

type ImageFieldProps = {
  label: string
  hint?: string
  src: string
  /** The empty-slot image to go back to when the picture is removed. */
  slot: string
  onChange: (src: string) => void
  /** Shape of the preview box, e.g. "aspect-[4/5]". */
  aspect?: string
}

export function ImageField({ label, hint, src, slot, onChange, aspect = 'aspect-video' }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const isEmpty = isSlotImage(src)

  async function handleFile(file: File | undefined) {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange(await uploadImage(file))
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'The upload failed. Try again.')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div>
      <p className="text-sm font-semibold text-foreground">{label}</p>
      {hint && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{hint}</p>}

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start">
        <div
          className={`relative w-full max-w-56 shrink-0 overflow-hidden rounded-xl border border-dashed ${aspect} ${
            isEmpty ? 'border-lime/50 bg-foreground/[0.03]' : 'border-foreground/20 bg-black'
          }`}
        >
          {isEmpty ? (
            <span className="absolute inset-0 grid place-items-center px-3 text-center text-xs uppercase tracking-[0.14em] text-lime">
              No image yet
            </span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
          )}
          {busy && (
            <span className="absolute inset-0 grid place-items-center bg-background/80 text-xs uppercase tracking-[0.14em]">
              Uploading…
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_IMAGES}
            className="sr-only"
            tabIndex={-1}
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
          <button type="button" disabled={busy} onClick={() => inputRef.current?.click()} className={smallButtonClass}>
            {isEmpty ? 'Upload image' : 'Replace image'}
          </button>
          {!isEmpty && (
            <button type="button" disabled={busy} onClick={() => onChange(slot)} className={smallButtonClass}>
              Remove
            </button>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-pink">
          {error}
        </p>
      )}
    </div>
  )
}

/* ── Lists ─────────────────────────────────────────────────────────────────── */

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items
  const next = [...items]
  const [moved] = next.splice(from, 1)
  next.splice(to, 0, moved)
  return next
}

export function replaceItem<T>(items: T[], index: number, patch: Partial<T>): T[] {
  return items.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item))
}

export function removeItem<T>(items: T[], index: number): T[] {
  return items.filter((_, itemIndex) => itemIndex !== index)
}

type ItemControlsProps = {
  index: number
  count: number
  /** What one item is called, for screen readers: "project", "service"… */
  noun: string
  onMove: (to: number) => void
  onRemove: () => void
}

/** Move up / move down / remove, shown on every item of a list. */
export function ItemControls({ index, count, noun, onMove, onRemove }: ItemControlsProps) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(index - 1)}
        aria-label={`Move ${noun} ${index + 1} up`}
        className={`${smallButtonClass} px-3`}
      >
        ↑
      </button>
      <button
        type="button"
        disabled={index === count - 1}
        onClick={() => onMove(index + 1)}
        aria-label={`Move ${noun} ${index + 1} down`}
        className={`${smallButtonClass} px-3`}
      >
        ↓
      </button>
      {confirming ? (
        <>
          <button
            type="button"
            onClick={() => {
              setConfirming(false)
              onRemove()
            }}
            className={`${smallButtonClass} border-pink text-pink hover:border-pink hover:text-pink`}
          >
            Yes, remove
          </button>
          <button type="button" onClick={() => setConfirming(false)} className={smallButtonClass}>
            Keep
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setConfirming(true)} className={smallButtonClass}>
          Remove
        </button>
      )}
    </div>
  )
}

export function AddButton({ children, onClick, disabled }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-lime/50 px-5 text-sm font-semibold uppercase tracking-[0.12em] text-lime transition-colors hover:bg-lime/10 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
    >
      <span aria-hidden="true">+</span>
      {children}
    </button>
  )
}

/** A bordered box around one item of a list, or one group of fields. */
export function Card({ title, actions, children }: { title?: ReactNode; actions?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-foreground/15 bg-foreground/[0.02] p-5 md:p-6">
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {title && <h3 className="font-display text-xl uppercase tracking-[-0.01em]">{title}</h3>}
          {actions}
        </div>
      )}
      <div className="grid gap-5">{children}</div>
    </div>
  )
}

export function SectionIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-3xl uppercase tracking-[-0.02em] md:text-4xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">{children}</p>
    </div>
  )
}

export { smallButtonClass }
