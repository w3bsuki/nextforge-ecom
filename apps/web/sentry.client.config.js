// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

// Only initialize if DSN is available
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN || '';

if (dsn) {
  try {
    Sentry.init({
      dsn,

      // Adjust this value in production, or use tracesSampler for greater control
      tracesSampleRate: 0.1,

      // Enable this for more context to be collected for Sentry
      replaysOnErrorSampleRate: 1.0,

      // Set debug to true for development environments
      debug: false,

      // Only enable Sentry in production
      enabled: process.env.NODE_ENV === 'production',
    });
  } catch (error) {
    console.error('Failed to initialize Sentry client:', error);
  }
} else {
  console.info('Sentry DSN not provided. Client initialization skipped.');
}
