/**
 * BaseHub CMS Next.js configuration
 */

const DEFAULT_TOKEN =
  'bshb_pk_e7mef5bhffhack6ljzm20noald8nizq5g6209f84u3q3l3x3lh5qrkqv4cezte28';

/**
 * Middleware function to add BaseHub configuration to Next.js config
 */
function withCMS(nextConfig = {}) {
  // Set the BaseHub token if not already set in the environment
  if (!process.env.BASEHUB_TOKEN) {
    process.env.BASEHUB_TOKEN = DEFAULT_TOKEN;
    console.log('BaseHub token set from next-config.js fallback');
  }

  // Merge the provided config with our BaseHub-specific settings
  return {
    ...nextConfig,
    // Add BaseHub to image domains if not already present
    images: {
      ...(nextConfig.images || {}),
      remotePatterns: [
        ...(nextConfig.images?.remotePatterns || []),
        {
          protocol: 'https',
          hostname: 'assets.basehub.com',
        },
      ],
    },
  };
}

module.exports = {
  withCMS,
};
