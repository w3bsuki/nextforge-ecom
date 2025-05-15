import { cache } from 'react';
import { createFlag } from './create-flag';

const betaFeatureFlag = createFlag('beta-feature');

export const showBetaFeature = cache(async (): Promise<boolean> => {
  try {
    return await betaFeatureFlag.check();
  } catch (error) {
    console.error('Error checking beta feature flag:', error);
    return false;
  }
}); 