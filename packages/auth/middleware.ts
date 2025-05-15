export const authConfig = {
  publicRoutes: [
    '/',
    '/products(.*)',
    '/categories(.*)',
    '/blog(.*)',
    '/about(.*)',
    '/api/webhooks(.*)',
    '/sign-in(.*)',
    '/sign-up(.*)',
    '/(.*)/sign-in(.*)',
    '/(.*)/sign-up(.*)',
  ],
  ignoredRoutes: [
    '/api/webhooks(.*)',
    '/_next(.*)',
    '/favicon.ico',
    '/sitemap.xml',
  ],
};

// Define local AuthMiddlewareConfig type
export interface AuthMiddlewareConfig {
  publicRoutes?: string[] | RegExp[];
  ignoredRoutes?: string[] | RegExp[];
}

export const authMiddleware = (config?: AuthMiddlewareConfig) => {
  return {
    matcher: [
      /*
       * Match all request paths except for the ones starting with:
       * - _next/static (static files)
       * - _next/image (image optimization files)
       * - favicon.ico (favicon file)
       * - public folder
       */
      '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
    ...authConfig,
    ...config,
  };
};
