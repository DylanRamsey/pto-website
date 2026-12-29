import { NextResponse, type NextRequest } from 'next/server'

// Site-wide HTTP Basic Auth gate — opt-in per environment via env vars, so
// e.g. staging can be locked down while prod stays public, just by setting
// BASIC_AUTH_USER/BASIC_AUTH_PASSWORD in that environment's Vercel config.
export function middleware(request: NextRequest) {
  const user = process.env.BASIC_AUTH_USER
  const pass = process.env.BASIC_AUTH_PASSWORD

  if (!user || !pass) return NextResponse.next()

  const authHeader = request.headers.get('authorization')

  if (authHeader?.startsWith('Basic ')) {
    const [inputUser, inputPass] = atob(authHeader.slice('Basic '.length)).split(':')
    if (inputUser === user && inputPass === pass) {
      return NextResponse.next()
    }
  }

  return new NextResponse('Authentication required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Fruitville PTO"' },
  })
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
}
