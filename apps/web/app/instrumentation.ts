import * as Sentry from '@sentry/nextjs';

// This function hooks into Next.js's request lifecycle
export function onRequestError({
  request,
  error,
}: {
  request: Request;
  error: Error;
}) {
  // This captures errors during server-side requests with proper context
  Sentry.captureRequestError(error, request);
}
