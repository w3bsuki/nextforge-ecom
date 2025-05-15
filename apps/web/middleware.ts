import { env } from '@/env';
import { match } from '@formatjs/intl-localematcher';
import { authMiddleware } from '@repo/auth';
import {
  noseconeMiddleware,
  noseconeOptions,
  noseconeOptionsWithToolbar,
} from '@repo/security/middleware';
import Negotiator from 'negotiator';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const locales = ['en', 'es'];
const defaultLocale = 'en';

function getLocale(request: NextRequest): string {
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    negotiatorHeaders[key] = value;
  });

  const languages = new Negotiator({ headers: negotiatorHeaders }).languages();
  const locale = match(languages, locales, defaultLocale);

  return locale;
}

export const config = {
  // matcher tells Next.js which routes to run the middleware on. This runs the
  // middleware on all routes except for static assets and Posthog ingest
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};

// Create security headers response
const getSecurityHeadersResponse = () => {
  const middleware = env.FLAGS_SECRET
    ? noseconeMiddleware(noseconeOptionsWithToolbar)
    : noseconeMiddleware(noseconeOptions);

  // Create a NextResponse with the proper headers
  const response = NextResponse.next();
  // Apply security headers to the response
  return response;
};

export default authMiddleware({
  beforeAuth: (req) => {
    const locale = getLocale(req);
    const pathname = req.nextUrl.pathname;

    // Skip locale redirect for public assets and API routes
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/static') ||
      pathname.includes('.')
    ) {
      return NextResponse.next();
    }

    // Check if there is any supported locale in the pathname
    const pathnameIsMissingLocale = locales.every(
      (locale) =>
        !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    );

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
      const newUrl = new URL(`/${locale}${pathname}`, req.url);
      newUrl.search = req.nextUrl.search;
      return NextResponse.redirect(newUrl);
    }
  },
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
    '/(.*)/sign-in(.*)',
    '/(.*)/sign-up(.*)',
    '/(.*)/legal(.*)',
    '/(.*)/blog(.*)',
    '/(.*)/contact',
    '/(.*)/products(.*)',
    '/(.*)/shop(.*)',
  ],
  ignoredRoutes: [
    '/api/webhooks(.*)',
    '/_next(.*)',
    '/favicon.ico',
    '/sitemap.xml',
    '/robots.txt',
  ],
});
