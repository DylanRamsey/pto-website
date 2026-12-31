import { getPayloadClient } from '@/lib/payload-client'
import { EMAIL_RE, HONEYPOT, clean } from '@/lib/forms'

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  if (clean(body[HONEYPOT])) return Response.json({ success: true })

  const data = {
    firstName: clean(body.firstName, 80),
    lastName: clean(body.lastName, 80),
    email: clean(body.email, 254).toLowerCase(),
    phone: clean(body.phone, 40),
    teacherName: clean(body.teacherName, 120),
    comments: clean(body.comments, 2000),
  }

  if (!data.firstName || !data.lastName) {
    return Response.json({ error: 'Please enter your first and last name.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(data.email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({ collection: 'volunteer-signups', data })
  } catch (err) {
    console.error('volunteer signup failed', err)
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
  return Response.json({ success: true })
}
