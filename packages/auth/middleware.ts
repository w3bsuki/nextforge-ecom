import { clerkMiddleware } from '@clerk/nextjs/server';
import type { NextRequest, NextResponse } from 'next/server';

// Define our middleware configuration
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

// Create a wrapper around clerkMiddleware to maintain our API
export const authMiddleware = (config?: AuthMiddlewareConfig) => {
  return clerkMiddleware(async (auth, req) => {
    // Apply beforeAuth logic if provided
    if (config?.beforeAuth) {
      const result = config.beforeAuth(req);
      if (result) return result;
    }

    // Check if the route is public
    if (config?.publicRoutes) {
      const isPublic = config.publicRoutes.some((pattern) => {
        // Simple pattern matching logic
        const regex = new RegExp(`^${pattern.replace('*', '.*')}$`);
        return regex.test(req.nextUrl.pathname);
      });

      if (isPublic) {
        return;
      }
    }

    // Check if the route is ignored
    if (config?.ignoredRoutes) {
      const isIgnored = config.ignoredRoutes.some((pattern) => {
        // Simple pattern matching logic
        const regex = new RegExp(`^${pattern.replace('*', '.*')}$`);
        return regex.test(req.nextUrl.pathname);
      });

      if (isIgnored) {
        return;
      }
    }

    // Default to protecting the route
    const { userId, redirectToSignIn } = await auth();
    if (!userId) {
      return redirectToSignIn();
    }
  });
};
