// Simplified version without direct process checks
// that's compatible with Edge Runtime
export type ArcjetBotCategory =
  | 'good_bot'
  | 'search_engine'
  | 'social_media'
  | 'archive'
  | 'analytics';

export type ArcjetWellKnownBot =
  | 'google'
  | 'bing'
  | 'yandex'
  | 'baidu'
  | 'duckduckgo'
  | 'yahoo';

// Safe check for Edge Runtime that doesn't use process directly
const isEdgeRuntime =
  typeof globalThis.process === 'undefined' ||
  !('release' in globalThis.process);

export const secure = async (
  _allow: ReadonlyArray<ArcjetBotCategory | ArcjetWellKnownBot> = [],
  _sourceRequest?: Request
) => {
  // No-op in Edge Runtime to avoid errors
  if (isEdgeRuntime) {
    return;
  }

  // Only import and use Arcjet in Node.js environment
  try {
    // Dynamic import to avoid Edge Runtime errors
    const arcjetModule = await import('@arcjet/next');
    const arcjet = arcjetModule.default;
    const detectBot = arcjetModule.detectBot;
    const shield = arcjetModule.shield;
    const request = arcjetModule.request;

    const { keys } = await import('./keys');

    const arcjetKey = keys().ARCJET_KEY;

    if (!arcjetKey) {
      console.info('Arcjet key not provided. Bot detection skipped.');
      return;
    }

    const base = arcjet({
      // Get your site key from https://app.arcjet.com
      key: arcjetKey,
      // Identify the user by their IP address
      characteristics: ['ip.src'],
      rules: [
        // Protect against common attacks with Arcjet Shield
        shield({
          // Will block requests. Use "DRY_RUN" to log only
          mode: 'LIVE',
        }),
        // Other rules are added in different routes
      ],
    });

    try {
      const req = _sourceRequest ?? (await request());
      const aj = base.withRule(
        detectBot({
          mode: 'LIVE',
          // The type issue comes from Arcjet's typing not matching our own
          // This is a safe cast as both types contain the same values
          allow: _allow as unknown as (
            | ArcjetWellKnownBot
            | ArcjetBotCategory
          )[],
        })
      );

      const decision = await aj.protect(req);

      if (decision.isDenied()) {
        console.warn(
          `Arcjet decision: ${JSON.stringify(decision.reason, null, 2)}`
        );

        if (decision.reason?.isBot?.()) {
          throw new Error('No bots allowed');
        }

        if (decision.reason?.isRateLimit?.()) {
          throw new Error('Rate limit exceeded');
        }

        throw new Error('Access denied');
      }
    } catch (error) {
      // Handle request-specific errors but don't fail the whole function
      console.error('Arcjet request error:', error);
    }
  } catch (error) {
    // Handle module loading errors
    console.error('Arcjet module error:', error);
  }
};
