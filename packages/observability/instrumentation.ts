import { init } from '@sentry/nextjs';
import { keys } from './keys';

export const initializeSentry = () => {
  try {
    const sentryKeys = keys();
    const dsn = sentryKeys.NEXT_PUBLIC_SENTRY_DSN;

    // Only initialize Sentry if DSN is provided
    if (!dsn) {
      console.info('Sentry DSN not provided. Sentry initialization skipped.');
      return;
    }

    const opts = {
      dsn,
      // Adjust this value based on your application needs
      tracesSampleRate: 0.1,
      // Only capture errors in production
      enabled: process.env.NODE_ENV === 'production',
    };

    if (process.env.NEXT_RUNTIME === 'nodejs') {
      init(opts);
    }

    if (process.env.NEXT_RUNTIME === 'edge') {
      init(opts);
    }
  } catch (error) {
    // Safely handle initialization errors
    console.error('Failed to initialize Sentry:', error);
  }
};
