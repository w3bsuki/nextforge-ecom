import { clerkMiddleware } from '@clerk/nextjs/server';
import type { NextRequest } from 'next/server';

// Use a simple generic type approach to avoid complicated imports
export type AuthMiddlewareConfig = {
  beforeAuth?: (
    request: NextRequest
  ) => Promise<Response | undefined> | Response | undefined;
  publicRoutes?: string[];
  ignoredRoutes?: string[];
};

export const authMiddleware = (config?: AuthMiddlewareConfig) =>
  clerkMiddleware({
    publicRoutes: config?.publicRoutes || [],
    ignoredRoutes: config?.ignoredRoutes || [],
    beforeAuth: config?.beforeAuth,
  });
