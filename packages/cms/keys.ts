import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

// Hardcoded token for development
const HARDCODED_TOKEN = 'bshb_pk_e7mef5bhffhack6ljzm20noald8nizq5g6209f84u3q3l3x3lh5qrkqv4cezte28';

export const keys = () =>
  createEnv({
    server: {
      BASEHUB_TOKEN: z.string().min(1).startsWith('bshb_pk_'),
    },
    runtimeEnv: {
      BASEHUB_TOKEN: process.env.BASEHUB_TOKEN || HARDCODED_TOKEN,
    },
  });
