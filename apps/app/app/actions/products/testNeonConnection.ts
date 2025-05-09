'use server';

import { database } from '@repo/database';

export async function testNeonConnection() {
  console.log('[testNeonConnection] Attempting to connect and fetch categories...');
  try {
    const categories = await database.category.findMany();
    console.log('[testNeonConnection] Successfully fetched categories:', categories);
    return { success: true, count: categories.length };
  } catch (error) {
    console.error('[testNeonConnection] Error fetching categories:', error);
    if (error instanceof Error) {
      console.error('[testNeonConnection] Error name:', error.name);
      console.error('[testNeonConnection] Error message:', error.message);
    }
    return { 
      success: false, 
      error: 'Failed to fetch categories', 
      errorMessage: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
} 