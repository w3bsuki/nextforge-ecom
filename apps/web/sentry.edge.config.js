// This file configures the initialization of Sentry for edge runtimes
// The config you add here will be used whenever the edge runtime handles a request
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN || '',

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1.0,

  // Only enable Sentry in production
  enabled: process.env.NODE_ENV === 'production',
});
