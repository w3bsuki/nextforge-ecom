// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN || '',
  
  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1.0,
  
  // Set debug to true for development environments
  debug: false,
  
  // Only enable Sentry in production
  enabled: process.env.NODE_ENV === 'production',
  
  // This instrumentation allows Sentry to report errors on request errors
  autoInstrumentServerFunctions: true,
}); 