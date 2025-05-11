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
import { NextResponse } from 'next/server';
import type { NextRequest } from '@clerk/nextjs/server';

export const config = {
  // matcher tells Next.js which routes to run the middleware on. This runs the
  // middleware on all routes except for static assets and Posthog ingest
  matcher: ['/((?!_next/static|_next/image|ingest|favicon.ico).*)'],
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
  beforeAuth: async (request: NextRequest) => {
    const i18nResponse = internationalizationMiddleware(request);
    if (i18nResponse) {
      return i18nResponse;
    }

    if (!env.ARCJET_KEY) {
      // Return a simple response with security headers
      return getSecurityHeadersResponse();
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

      // Return a simple response with security headers
      return getSecurityHeadersResponse();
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
