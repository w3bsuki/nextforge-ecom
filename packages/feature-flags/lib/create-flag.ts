import { cache } from 'react';

type FeatureFlag = {
  key: string;
  defaultValue: boolean;
};

const checkFeatureFlag = cache(async (key: string): Promise<boolean> => {
  try {
    const response = await fetch(`/api/feature-flags?key=${encodeURIComponent(key)}`, {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.isEnabled;
  } catch (error) {
    console.error('Error checking feature flag:', error);
    return false;
  }
});

export const createFlag = (key: string): FeatureFlag & { check: () => Promise<boolean> } => {
  return {
    key,
    defaultValue: false,
    check: () => checkFeatureFlag(key)
  };
};
