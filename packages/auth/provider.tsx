'use client';
// import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import type { FC, ReactNode } from 'react';

interface AuthProviderProps {
  children: ReactNode;
}

// Use a temporary wrapper to avoid type issues with older Clerk version
const ClerkProviderWrapper: FC<{
  children: ReactNode;
  appearance?: { baseTheme: typeof dark };
  publishableKey?: string;
}> = ({ children, appearance, publishableKey }) => {
  // This is a wrapper component to handle compatibility with different Clerk versions
  // @ts-ignore - Ignoring type issues for compatibility
  const ClerkProvider = require('@clerk/nextjs').ClerkProvider;

  // Get the publishable key from environment if not provided
  const key =
    publishableKey || process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || '';

  return (
    <ClerkProvider appearance={appearance} publishableKey={key}>
      {children}
    </ClerkProvider>
  );
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  return (
    <ClerkProviderWrapper appearance={{ baseTheme: dark }}>
      {children}
    </ClerkProviderWrapper>
  );
};
