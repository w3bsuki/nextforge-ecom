'use client';

import { useEffect, useState } from 'react';
import { showBetaFeature } from '@repo/feature-flags';

export const BetaBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    showBetaFeature().then(setShowBanner).catch(console.error);
  }, []);

  if (!showBanner) return null;

  return (
    <div className="w-full bg-black py-2 text-center text-white">
      New user discount: 10% off your first purchase with code WELCOME10
    </div>
  );
}; 