/**
 * Shrinks a photo in the browser before it is uploaded from the dashboard.
 *
 * A camera or design export can easily be 10 MB. The site never needs more
 * than about 2400px on the long edge, and the upload limit is 4 MB, so every
 * image is resized and re-saved (as WebP where the browser can) first.
 */

const MAX_EDGE_PX = 2400
const TARGET_BYTES = 3.5 * 1024 * 1024
const QUALITY_STEPS = [0.86, 0.76, 0.66]

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality))
}

export async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })

  try {
    for (const edge of [MAX_EDGE_PX, 1800, 1400]) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(bitmap.width * scale))
      canvas.height = Math.max(1, Math.round(bitmap.height * scale))
      canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)

      for (const quality of QUALITY_STEPS) {
        let blob = await canvasToBlob(canvas, 'image/webp', quality)

        // Some browsers cannot write WebP and quietly hand back a PNG instead.
        // Keep PNG only for PNG originals (they may be transparent); use JPG otherwise.
        if (blob && blob.type !== 'image/webp' && file.type !== 'image/png') {
          blob = await canvasToBlob(canvas, 'image/jpeg', quality)
        }

        if (blob && blob.size <= TARGET_BYTES) {
          const extension = blob.type === 'image/webp' ? 'webp' : blob.type === 'image/png' ? 'png' : 'jpg'
          return new File([blob], `upload.${extension}`, { type: blob.type })
        }
      }
    }
  } finally {
    bitmap.close()
  }

  throw new Error('This image could not be made small enough to upload. Export it smaller and try again.')
}
