// This file configures the initialization of Sentry for edge runtimes
// The config you add here will be used whenever the edge runtime handles a request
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

      // Only enable Sentry in production
      enabled: process.env.NODE_ENV === 'production',
    });
  } catch (error) {
    console.error('Failed to initialize Sentry edge:', error);
  }
} else {
  console.info('Sentry DSN not provided. Edge initialization skipped.');
}
