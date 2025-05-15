import { NextRequest, NextResponse } from 'next/server';

// Simple feature flags configuration
const FEATURE_FLAGS = {
  'beta-feature': true,
  // Add more feature flags here
};

export async function GET(request: NextRequest) {
  try {
    const key = request.nextUrl.searchParams.get('key');
    
    if (!key) {
      return NextResponse.json(
        { error: 'Feature flag key is required' },
        { status: 400 }
      );
    }

    // Check if the feature flag exists
    const isEnabled = FEATURE_FLAGS[key as keyof typeof FEATURE_FLAGS] ?? false;

    return NextResponse.json({ isEnabled });
  } catch (error) {
    console.error('Error in feature flags API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic'; 