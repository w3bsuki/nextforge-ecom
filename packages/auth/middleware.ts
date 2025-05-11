import { clerkMiddleware } from '@clerk/nextjs/server';
// Import from next types directly
import type { NextRequest, NextResponse } from 'next/types';

// Use a simple generic type approach to avoid complicated imports
export type AuthMiddlewareConfig = {
  beforeAuth?: (
    request: NextRequest
  ) => Promise<NextResponse | undefined> | NextResponse | undefined;
  publicRoutes?: string[];
  ignoredRoutes?: string[];
};

export const authMiddleware = (config?: AuthMiddlewareConfig) =>
  clerkMiddleware({
    publicRoutes: config?.publicRoutes || [],
    ignoredRoutes: config?.ignoredRoutes || [],
    beforeAuth: config?.beforeAuth,
  });
