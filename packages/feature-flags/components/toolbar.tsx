'use client';

import dynamic from 'next/dynamic';
import { isDevelopment, flagsSecret } from '../config';

// Dynamically import the Vercel toolbar with no SSR
const VercelToolbar = dynamic(
  () => import('@vercel/toolbar/next').then((mod) => mod.VercelToolbar),
  { ssr: false }
);

export function Toolbar() {
  if (!isDevelopment || !flagsSecret) {
    return null;
  }

  return <VercelToolbar />;
}
