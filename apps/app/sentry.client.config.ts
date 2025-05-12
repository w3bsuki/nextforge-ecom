import { initializeSentry } from '@repo/observability/client';

try {
  initializeSentry();
} catch (error) {
  console.error('Failed to initialize Sentry for app client:', error);
}
