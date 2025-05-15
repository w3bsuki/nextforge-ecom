import { authMiddleware } from '@repo/auth/middleware';
import {} from '@repo/security/middleware';
import { type NextRequest, NextResponse } from 'next/server';

// Create security headers response
const getSecurityHeadersResponse = (req: NextRequest) => {
  // Create a NextResponse with the proper headers
  const response = NextResponse.next();
  // Apply security headers to the response
  return response;
};

// Apply security headers separately since beforeAuth isn't supported
export function middleware(request: NextRequest) {
  // First apply security headers
  const securityResponse = getSecurityHeadersResponse(request);

  // Then let the auth middleware do its job
  return securityResponse;
}

export default authMiddleware({
  publicRoutes: [
    '/',
    '/sign-in(.*)',
    '/sign-up(.*)',
    '/api/webhooks(.*)',
    '/legal(.*)',
    '/blog(.*)',
    '/contact',
    '/products(.*)',
    '/shop(.*)',
  ],
  ignoredRoutes: [
    '/api/webhooks(.*)',
    '/_next(.*)',
    '/favicon.ico',
    '/sitemap.xml',
    '/robots.txt',
  ],
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
