'use client';

import { AuthProvider } from '@repo/auth';
import { Toolbar as CMSToolbar } from '@repo/cms';
import { DesignSystemProvider } from '@repo/design-system';
import { Toolbar } from '@repo/feature-flags';
import type { ReactNode } from 'react';
import { Suspense } from 'react';

export const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <AuthProvider>
      <DesignSystemProvider>
        {children}
      </DesignSystemProvider>
      <Suspense fallback={null}>
        <Toolbar />
        <CMSToolbar />
      </Suspense>
    </AuthProvider>
  );
}; 