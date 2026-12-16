import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import * as Tooltip from '@radix-ui/react-tooltip';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Centralized provider composition root (ready to wrap HelmetProvider,
 * BrowserRouter, Analytics/ConsentProvider, and QueryClientProvider at scale).
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Provider delayDuration={140} skipDelayDuration={300}>
        {children}
      </Tooltip.Provider>
    </MotionConfig>
  );
}
