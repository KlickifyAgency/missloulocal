import { randomUUID } from 'crypto'
import { promises as fs } from 'fs'
import path from 'path'
import sharp from 'sharp'
import { NextRequest } from 'next/server'

// Photos live in the folder nginx serves as cdn.missloulocal.com (Supabase Storage was retired in 2026-09).
const ROOT = process.env.PHOTO_DIR || '/var/www/mll-cdn'
const CDN = 'https://cdn.missloulocal.com'
const MAX_BYTES = 10 * 1024 * 1024
const PER_HOUR = 20

// shortcut: counts live in this one process and reset on deploy; move to the database if the site ever runs on several servers
const uploads = new Map<string, { n: number; until: number }>()

export class PhotoError extends Error {
  constructor(message: string, public status: number) { super(message) }
}

export async function savePhoto(request: NextRequest, file: FormDataEntryValue | null, folder: 'pet-photos' | 'business-photos/listings', prefix: string) {
  if (!(file instanceof File)) throw new PhotoError('No file', 400)
  if (file.size > MAX_BYTES) throw new PhotoError('Photo is too large. The limit is 10 MB.', 413)
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown'
  const now = Date.now()
  const seen = uploads.get(ip)
  const n = seen && seen.until > now ? seen.n + 1 : 1
  if (n > PER_HOUR) throw new PhotoError('Too many photos. Try again in an hour.', 429)
  if (uploads.size > 1000) uploads.clear()
  uploads.set(ip, { n, until: n === 1 ? now + 3600_000 : seen!.until })
  let jpg: Buffer
  try {
    // Re-encoding proves it is a photo and drops the GPS data phones store in it.
    jpg = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 }).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82 }).toBuffer()
  } catch {
    throw new PhotoError('That file is not a photo we can read. Use JPG, PNG or WebP.', 415)
  }
  const name = `${prefix}-${now}-${randomUUID().slice(0, 8)}.jpg`
  await fs.writeFile(path.join(ROOT, folder, name), jpg, { mode: 0o644, flag: 'wx' })
  return `${CDN}/${folder}/${name}`
}

export function photoFailure(e: unknown) {
  if (e instanceof PhotoError) return { error: e.message, status: e.status }
  console.error('photo upload failed', e)
  return { error: 'The photo could not be saved. Try again later.', status: 500 }
}
