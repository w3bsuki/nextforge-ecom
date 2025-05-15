import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'index.ts',
    'server.ts',
    'client.ts',
    'middleware.ts'
  ],
  format: ['cjs', 'esm'],
  dts: false,
  clean: true,
  external: [
    'react',
    'react-dom',
    'next',
    'next-themes',
    'server-only',
    '@clerk/nextjs',
    '@clerk/themes',
    '@clerk/types'
  ]
});
