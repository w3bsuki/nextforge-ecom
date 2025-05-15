'use client';

export const isDevelopment = process.env.NODE_ENV === 'development';
export const flagsSecret = process.env.NEXT_PUBLIC_FLAGS_SECRET || ''; 