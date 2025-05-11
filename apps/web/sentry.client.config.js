// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN || '',

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1.0,

  // Enable this for more context to be collected for Sentry
  replaysOnErrorSampleRate: 1.0,

  // Set debug to true for development environments
  debug: false,

  // Only enable Sentry in production
  enabled: process.env.NODE_ENV === 'production',
});
