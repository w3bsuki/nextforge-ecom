import 'server-only';

export {
  auth,
  currentUser,
  clerkClient,
} from '@clerk/nextjs/server';

// AuthObject is not available in this version of Clerk
// export type { AuthObject } from '@clerk/nextjs/server';

export type { OrganizationMembership } from './types';

// Re-export auth config
export { authConfig } from './middleware';

// Use middleware directly
export { authMiddleware } from './middleware';
