import { env } from '@/env';
import { withCMS } from '@repo/cms/next-config';
import { withToolbar } from '@repo/feature-flags/lib/toolbar';
import { config, withAnalyzer } from '@repo/next-config';
import { withLogging, withSentry } from '@repo/observability/next-config';
import type { NextConfig } from 'next';

let nextConfig: NextConfig = {
  ...withToolbar(withLogging(config)),
  staticPageGenerationTimeout: 1000,
};

// Add third-party image domains
if (!nextConfig.images) {
  nextConfig.images = {};
}

if (!nextConfig.images.remotePatterns) {
  nextConfig.images.remotePatterns = [];
}

// Add Basehub domain
nextConfig.images.remotePatterns.push({
  protocol: 'https',
  hostname: 'assets.basehub.com',
});

// Add Unsplash for images (for all environments)
nextConfig.images.remotePatterns.push({
  protocol: 'https',
  hostname: 'images.unsplash.com',
});

if (process.env.NODE_ENV === 'production') {
  const redirects: NextConfig['redirects'] = async () => [
    {
      source: '/legal',
      destination: '/legal/privacy',
      statusCode: 301,
    },
  ];

  nextConfig.redirects = redirects;
}

if (env.VERCEL) {
  nextConfig = withSentry(nextConfig);
}

if (env.ANALYZE === 'true') {
  nextConfig = withAnalyzer(nextConfig);
}

export default withCMS(nextConfig);
