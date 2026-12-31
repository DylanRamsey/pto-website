import { getPayloadClient } from '@/lib/payload-client'
import { EMAIL_RE, HONEYPOT, clean, isUniqueViolation } from '@/lib/forms'

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  // Bots fill every field; pretend it worked.
  if (clean(body[HONEYPOT])) return Response.json({ success: true })

  const email = clean(body.email, 254).toLowerCase()
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({ collection: 'newsletter-signups', data: { email } })
  } catch (err) {
    // Already subscribed is still a success from the parent's point of view.
    if (!isUniqueViolation(err)) {
      console.error('newsletter signup failed', err)
      return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
    }
  }
  return Response.json({ success: true })
}
