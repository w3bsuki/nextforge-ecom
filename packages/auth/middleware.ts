import { clerkMiddleware } from '@clerk/nextjs/server';

// Use a simple generic type approach to avoid complicated imports
export type AuthMiddlewareConfig = {
  beforeAuth?: (
    request: Request
  ) => Promise<Response | undefined> | Response | undefined;
  publicRoutes?: string[];
  ignoredRoutes?: string[];
};

export const authMiddleware = (config?: AuthMiddlewareConfig) =>
  clerkMiddleware({
    publicRoutes: config?.publicRoutes || [],
    ignoredRoutes: config?.ignoredRoutes || [],
    beforeAuth: config?.beforeAuth as any,
  });
