// This function hooks into Next.js's request lifecycle
export function onRequestError({
  request,
  error,
}: {
  request: Request;
  error: Error;
}) {
  // Log error instead of using Sentry for now
  console.error(`Request error: ${error.message}`, error);
}
