import { authMiddleware as clerkMiddleware } from '@clerk/nextjs/server';

export const authMiddleware = clerkMiddleware({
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
