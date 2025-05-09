import { database } from '@repo/database';

export const GET = async () => {
  try {
    // Perform a simple, low-impact query to test database connectivity
    await database.$queryRaw`SELECT 1`;
    console.log('Keep-alive cron successfully pinged database.');
    return new Response('OK', { status: 200 });
  } catch (error) {
    console.error('Keep-alive cron database ping failed:', error);
    return new Response('Error pinging database', { status: 500 });
  }
};
