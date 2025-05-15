import { NextRequest, NextResponse } from 'next/server';

// Simple feature flags configuration
const FEATURE_FLAGS = {
  'beta-feature': true,
  // Add more feature flags here
};

// Helper function to create CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
};

export async function GET(request: NextRequest) {
  try {
    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new NextResponse(null, { headers: corsHeaders });
    }

    const key = request.nextUrl.searchParams.get('key');
    
    if (!key) {
      return NextResponse.json(
        { error: 'Feature flag key is required' },
        { 
          status: 400,
          headers: corsHeaders
        }
      );
    }

    // Check if the feature flag exists
    const isEnabled = FEATURE_FLAGS[key as keyof typeof FEATURE_FLAGS] ?? false;

    return NextResponse.json(
      { isEnabled },
      { headers: corsHeaders }
    );
  } catch (error) {
    console.error('Error in feature flags API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { 
        status: 500,
        headers: corsHeaders
      }
    );
  }
}

// Handle OPTIONS requests
export async function OPTIONS() {
  return new NextResponse(null, { headers: corsHeaders });
}

// Use edge runtime for better performance
export const runtime = 'edge';

// Ensure the route is always dynamic
export const dynamic = 'force-dynamic'; 