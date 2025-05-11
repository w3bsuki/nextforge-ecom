import { clerkMiddleware } from '@clerk/nextjs/server';
import type { NextMiddleware } from 'next/server';

export const authMiddleware = (config?: Parameters<typeof clerkMiddleware>[0]) => 
  clerkMiddleware(config) as unknown as NextMiddleware;
