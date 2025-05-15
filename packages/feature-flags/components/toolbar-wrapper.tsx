'use client';

import { useEffect, useState } from 'react';
import { Toolbar } from './toolbar';

export const ToolbarWrapper = () => {
  const [isDevelopment, setIsDevelopment] = useState(false);

  useEffect(() => {
    // Check if we're in development mode on the client side
    setIsDevelopment(process.env.NODE_ENV === 'development');
  }, []);

  if (!isDevelopment) return null;
  
  return <Toolbar />;
}; 