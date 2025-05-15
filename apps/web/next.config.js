/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  transpilePackages: ['@repo/design-system', '@repo/auth', '@repo/database'],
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
  webpack: (config) => {
    config.externals = [
      ...(config.externals || []),
      'Application Data',
      'AppData',
      'Temp',
      'tmp',
    ];
    return config;
  },
};
