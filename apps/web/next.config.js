/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@repo/ui', '@repo/design-system'],
  images: {
    domains: ['images.unsplash.com', 'assets.basehub.com'],
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  env: {
    SENTRY_SUPPRESS_GLOBAL_ERROR_HANDLER_FILE_WARNING: '1',
  },
  serverExternalPackages: [
    '@prisma/client',
    'prisma',
    'sharp',
    '@clerk/nextjs',
    '@clerk/themes',
  ],
  webpack: (config, { isServer }) => {
    // Exclude system directories from being scanned
    config.watchOptions = {
      ...config.watchOptions,
      ignored: [
        '**/node_modules/**',
        '**/Application Data/**',
        '**/AppData/**',
        '**/Temp/**',
        '**/tmp/**',
      ],
    };

    // Additional webpack configuration to exclude problematic directories
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }

    return config;
  },
};

export default nextConfig;
