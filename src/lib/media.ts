import type { Media } from '@/payload-types'

/** A populated upload, or null when it's missing or only an id (depth 0). */
export function asMedia(value: unknown): Media | null {
  return value && typeof value === 'object' && 'url' in value ? (value as Media) : null
}
