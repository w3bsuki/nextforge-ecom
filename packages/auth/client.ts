'use client';

// Re-export client-side components and hooks from Clerk
export {
  ClerkProvider,
  SignIn,
  SignUp,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
  useAuth,
  OrganizationSwitcher,
} from '@clerk/nextjs';

// Re-export themes
export { dark } from '@clerk/themes';

// Re-export types
export type { UserResource } from '@clerk/types';

// Export our custom provider
export { AuthProvider } from './provider';
