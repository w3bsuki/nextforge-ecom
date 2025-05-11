// Simplified version without direct process checks
// that's compatible with Edge Runtime
export type ArcjetBotCategory = string;
export type ArcjetWellKnownBot = string;

// Safe check for Edge Runtime that doesn't use process directly
const isEdgeRuntime =
  typeof globalThis.process === 'undefined' ||
  !('release' in globalThis.process);

export const secure = async (
  _allow: (ArcjetWellKnownBot | ArcjetBotCategory)[],
  _sourceRequest?: Request
) => {
  // No-op in Edge Runtime to avoid errors
  if (isEdgeRuntime) {
    return;
  }

  // Only import and use Arcjet in Node.js environment
  try {
    // Dynamic import to avoid Edge Runtime errors
    const {
      default: arcjet,
      detectBot,
      shield,
      request,
    } = await import('@arcjet/next');
    const { keys } = await import('./keys');

    const arcjetKey = keys().ARCJET_KEY;

    if (!arcjetKey) {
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

    const req = _sourceRequest ?? (await request());
    const aj = base.withRule(detectBot({ mode: 'LIVE', allow: _allow }));
    const decision = await aj.protect(req);

    if (decision.isDenied()) {
      console.warn(
        `Arcjet decision: ${JSON.stringify(decision.reason, null, 2)}`
      );

      if (decision.reason.isBot()) {
        throw new Error('No bots allowed');
      }

      if (decision.reason.isRateLimit()) {
        throw new Error('Rate limit exceeded');
      }

      throw new Error('Access denied');
    }
  } catch (error) {
    console.error('Arcjet error:', error);
  }
};
