// import type { OrganizationMembership } from '@clerk/nextjs';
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

/**
 * Create our own version of AuthObject compatible with older Clerk versions
 * This interface aims to be compatible with multiple versions of Clerk
 */
export interface AuthObject {
  userId: string | null;
  sessionId: string | null;
  orgId?: string | null;
  orgRole?: string | null;
  orgSlug?: string | null;
  getToken: (options?: { template?: string }) => Promise<string | null>;
  has?: {
    role: (role: string) => boolean;
    permission: (permission: string) => boolean;
  };
  organization?: {
    id: string;
    role: string;
    permissions: string[];
  };
}

// Create our own OrganizationMembership type for compatibility
export interface OrganizationMembership {
  id: string;
  role: string;
  organization: {
    id: string;
    name: string;
    slug?: string;
  };
  publicMetadata?: Record<string, unknown>;
  privateMetadata?: Record<string, unknown>;
  publicUserData?: {
    firstName?: string;
    lastName?: string;
    identifier?: string;
    userId?: string;
    imageUrl?: string;
  };
}
