import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Unified max-w-7xl (1280px) marketing layout container matching monetunes.com
 * vertical grid alignment across Navbar, Hero, Society Marquee, How It Works, and Footer.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-6', className)}>
      {children}
    </div>
  );
}
