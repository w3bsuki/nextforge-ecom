// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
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
      
      // Set debug to true for development environments
      debug: false,
      
      // Only enable Sentry in production
      enabled: process.env.NODE_ENV === 'production',
      
      // This instrumentation allows Sentry to report errors on request errors
      autoInstrumentServerFunctions: true,
    });
  } catch (error) {
    console.error('Failed to initialize Sentry server:', error);
  }
} else {
  console.info('Sentry DSN not provided. Server initialization skipped.');
} 