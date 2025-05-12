import { clerkMiddleware } from '@clerk/nextjs/server';
import type { NextRequest, NextResponse } from 'next/server';

// Use a simple generic type approach to avoid complicated imports
export type AuthMiddlewareConfig = {
  beforeAuth?: (
    request: NextRequest
  ) =>
    | Promise<Response | NextResponse | undefined>
    | Response
    | NextResponse
    | undefined;
  publicRoutes?: string[];
  ignoredRoutes?: string[];
};

export const authMiddleware = (config?: AuthMiddlewareConfig) =>
  clerkMiddleware({
    publicRoutes: config?.publicRoutes || [],
    ignoredRoutes: config?.ignoredRoutes || [],
    beforeAuth: config?.beforeAuth,
  });
