import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt } from '@/lib/auth'

export async function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  const { pathname } = request.nextUrl

  // Define public paths
  const isLoginPage = pathname === '/login'
  const isPublicPath = isLoginPage || pathname.startsWith('/_next') || pathname.startsWith('/static');

  // Verify session
  const payload = session ? await decrypt(session) : null;

  // If not authenticated and trying to access protected route
  if (!payload && !isPublicPath) {
    // Allow Server Actions (POST requests) to pass through? 
    // No, secure actions should also be protected or handle auth internally.
    // But login action is public.
    
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // If authenticated and trying to access login page
  if (payload && isLoginPage) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

 
export const config = {
  matcher: [
    '/',
    '/login',
    '/master-data/:path*',
    '/create-letter/:path*',
    '/report/:path*',
  ],
}
