'use client';
// import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import type { FC, ReactNode } from 'react';

interface AuthProviderProps {
  children: ReactNode;
}

interface AppearanceProps {
  baseTheme: typeof dark;
}

// Use a temporary wrapper to avoid type issues with older Clerk version
const ClerkProviderWrapper: FC<{ children: ReactNode; appearance?: { baseTheme: typeof dark } }> = ({
  children,
  appearance,
}) => {
  // This is a wrapper component to handle the older version of Clerk
  // @ts-ignore - Ignoring type issues for compatibility
  const ClerkProvider = require('@clerk/nextjs').ClerkProvider;
  return <ClerkProvider appearance={appearance}>{children}</ClerkProvider>;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  return (
    <ClerkProviderWrapper appearance={{ baseTheme: dark }}>
      {children}
    </ClerkProviderWrapper>
  );
};
