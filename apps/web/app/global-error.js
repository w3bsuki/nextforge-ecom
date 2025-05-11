'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // Log the error to Sentry
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div className="grid min-h-screen place-items-center px-6">
          <div className="space-y-6 text-center">
            <h1 className="font-bold text-4xl">Something went wrong!</h1>
            <p className="text-gray-500">
              An unexpected error occurred. Our team has been notified.
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="rounded bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
