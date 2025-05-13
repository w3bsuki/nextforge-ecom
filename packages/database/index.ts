import 'server-only';

import { createClient, neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import ws from 'ws';
import { PrismaClient } from './generated/client';
import { keys } from './keys';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Configure Neon to use the WebSocket implementation
neonConfig.webSocketConstructor = ws as unknown as typeof WebSocket;

// Get the connection string
const connectionString = keys().DATABASE_URL;

// Create the Neon client
const neon = createClient({ connectionString });

// Create the adapter with the neon client
const adapter = new PrismaNeon({ driver: neon });

export const database = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = database;
}

export * from './generated/client';
