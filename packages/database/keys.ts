import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

// Determine if we're in a build environment 
const isBuildEnv = process.env.VERCEL_ENV !== undefined || process.env.NODE_ENV === 'production';

export const keys = () =>
  createEnv({
    server: {
      // Always accept any string for DATABASE_URL during builds to prevent validation errors
      DATABASE_URL: z.string().min(1),
    },
    runtimeEnv: {
      DATABASE_URL: process.env.DATABASE_URL,
    },
    // Skip validation entirely during builds
    skipValidation: isBuildEnv,
  });
