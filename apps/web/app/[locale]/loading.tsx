import { Suspense } from 'react';

export default function Loading() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="animate-pulse text-center">
            <p className="text-lg">Loading...</p>
          </div>
        </div>
      }
    >
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-center">
          <p className="text-lg">Loading...</p>
        </div>
      </div>
    </Suspense>
  );
}
