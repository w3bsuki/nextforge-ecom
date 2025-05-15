import type { OrganizationMembership } from '@clerk/nextjs';
import type { AuthObject } from '@clerk/nextjs/server';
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

export type { AuthObject };
export type { OrganizationMembership };
