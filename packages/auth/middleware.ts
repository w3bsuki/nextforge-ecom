import { clerkMiddleware } from '@clerk/nextjs/server';
import type { NextMiddleware, NextRequest, NextResponse } from 'next/server';

export type AuthMiddlewareConfig = {
  beforeAuth?: (request: NextRequest) => Promise<NextResponse | undefined> | NextResponse | undefined;
  publicRoutes?: string[];
  ignoredRoutes?: string[];
};

export const authMiddleware = (config?: AuthMiddlewareConfig) => 
  clerkMiddleware(config) as unknown as NextMiddleware;
