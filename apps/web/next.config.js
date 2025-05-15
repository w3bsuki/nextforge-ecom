/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@repo/design-system', '@repo/auth', '@repo/database'],
  images: {
    domains: ['images.unsplash.com', 'assets.basehub.com'],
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

export default nextConfig;
