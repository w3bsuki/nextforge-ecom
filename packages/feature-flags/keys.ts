import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const keys = () =>
  createEnv({
    client: {
      NEXT_PUBLIC_FLAGS_SECRET: z.string().optional().default(''),
    },
    experimental__runtimeEnv: {
      NEXT_PUBLIC_FLAGS_SECRET: process.env.NEXT_PUBLIC_FLAGS_SECRET,
    },
  });
