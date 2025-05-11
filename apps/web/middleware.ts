import { env } from '@/env';
import { authMiddleware } from '@repo/auth/middleware';
import { internationalizationMiddleware } from '@repo/internationalization/middleware';
import { parseError } from '@repo/observability/error';
import { secure } from '@repo/security';
import {
  noseconeMiddleware,
  noseconeOptions,
  noseconeOptionsWithToolbar,
} from '@repo/security/middleware';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export const config = {
  // matcher tells Next.js which routes to run the middleware on. This runs the
  // middleware on all routes except for static assets and Posthog ingest
  matcher: ['/((?!_next/static|_next/image|ingest|favicon.ico).*)'],
};

// Create security headers middleware function
const getSecurityHeaders = () => {
  return env.FLAGS_SECRET
    ? noseconeMiddleware(noseconeOptionsWithToolbar)
    : noseconeMiddleware(noseconeOptions);
};

export default authMiddleware({
  beforeAuth: async (request: NextRequest) => {
    const i18nResponse = internationalizationMiddleware(request);
    if (i18nResponse) {
      return i18nResponse;
    }

    if (!env.ARCJET_KEY) {
      // Apply security headers without passing request parameter
      return getSecurityHeaders()(request);
    }

    try {
      await secure(
        [
          // See https://docs.arcjet.com/bot-protection/identifying-bots
          'CATEGORY:SEARCH_ENGINE', // Allow search engines
          'CATEGORY:PREVIEW', // Allow preview links to show OG images
          'CATEGORY:MONITOR', // Allow uptime monitoring services
        ],
        request
      );

      // Apply security headers without passing request parameter
      return getSecurityHeaders()(request);
    } catch (error) {
      const message = parseError(error);

      return NextResponse.json({ error: message }, { status: 403 });
    }
  },
  publicRoutes: [
    '/',
    '/blog(.*)',
    '/legal(.*)',
    '/contact',
    '/products(.*)',
    '/shop(.*)',
  ],
  ignoredRoutes: [
    '/_next(.*)',
    '/favicon.ico',
    '/sitemap.xml',
    '/robots.txt',
  ],
});
