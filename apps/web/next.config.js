// This file loads the TypeScript config file and exports it for Next.js
// This approach ensures both JS and TS configs are in sync

// Transpile the TypeScript config
require('@swc/register')({
  module: {
    type: 'commonjs',
  },
  jsc: {
    target: 'es2021',
    parser: {
      syntax: 'typescript',
    },
  },
});

// Re-export the TypeScript config
module.exports = require('./next.config.ts').default;
