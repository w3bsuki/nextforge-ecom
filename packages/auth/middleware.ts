import { clerkMiddleware } from '@clerk/nextjs/server';

// Use a simple generic type approach to avoid complicated imports
export type AuthMiddlewareConfig = {
  beforeAuth?: (request: any) => Promise<any> | any;
  publicRoutes?: string[];
  ignoredRoutes?: string[];
};

export const authMiddleware = (config?: AuthMiddlewareConfig) => 
  clerkMiddleware(config) as any;
