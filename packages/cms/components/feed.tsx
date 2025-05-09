import type React from 'react';

interface FeedProps<T = unknown> {
  queries: Promise<T>[];
  children: (data: T[]) => React.ReactNode | Promise<React.ReactNode>;
}

export const Feed = async <T = unknown>({
  queries,
  children,
}: FeedProps<T>) => {
  try {
    const resolvedData = await Promise.all(queries);
    // The children function might be async or return a Promise<Element>
    const result = children(resolvedData);
    return <>{await result}</>;
  } catch (error) {
    console.error('Error resolving queries in Feed component:', error);
    // In a real scenario, you might want to render a specific error UI
    return <div>Error loading data for Feed.</div>;
  }
};

// Default export can be removed if not specifically needed elsewhere,
// or kept if desired.
// For now, let's keep it simple and rely on the named export
// which is what the import site expects.
// export default Feed;
