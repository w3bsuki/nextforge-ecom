import 'server-only';

import { createClient } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import ws from 'ws';
import { PrismaClient } from './generated/client';
import { keys } from './keys';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Configure the neon client to use WebSockets
const neonClient = createClient({
  connectionString: keys().DATABASE_URL,
  webSocketConstructor: ws as unknown as typeof WebSocket,
});

// Create the adapter with the neon client configuration
const adapter = new PrismaNeon({
  connectionString: keys().DATABASE_URL,
  client: neonClient,
});

export const database = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = database;
}

export * from './generated/client';
