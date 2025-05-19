import type { OrganizationMembership } from '@clerk/nextjs';
// import type { AuthObject } from '@clerk/nextjs/server';
import type { NextRequest, NextResponse } from 'next/server';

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

// Create our own version of AuthObject compatible with older Clerk versions
export interface AuthObject {
  userId: string | null;
  sessionId: string | null;
  orgId?: string | null;
  getToken: (options?: { template?: string }) => Promise<string | null>;
}

export type { OrganizationMembership };
