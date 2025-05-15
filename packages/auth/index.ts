'use client';

// Only export client-side components and hooks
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

export { dark } from '@clerk/themes';
export type { UserResource } from '@clerk/types';
export { AuthProvider } from './provider';
