export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Trimmed string, capped in length; '' for anything else. */
export const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** Honeypot: a hidden field real people never fill in. */
export const HONEYPOT = 'company'

export const isUniqueViolation = (err: unknown) =>
  err instanceof Error && /unique|duplicate|already/i.test(err.message + JSON.stringify((err as { data?: unknown }).data ?? ''))
