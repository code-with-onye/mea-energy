'use client';

import { useState, useCallback } from 'react';
import LoadingOverlay from './LoadingOverlay';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [showOverlay, setShowOverlay] = useState(true);

  const handleComplete = useCallback(() => {
    setShowOverlay(false);
  }, []);

  return (
    <>
      {showOverlay && <LoadingOverlay onComplete={handleComplete} />}
      {children}
    </>
  );
}
