import { useState } from 'react';
import { Footer, MouseSpotlight, Navbar } from '@/components/layout';
import { BookDemoModal } from '@/features/demo-booking';
import { HeroSection } from '@/features/hero';
import { SocietyMarquee } from '@/features/social-proof';
import { useScrollToFocus } from '@/hooks';

export function HomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const { targetRef: searchInputRef, scrollAndFocus: handleFocusSearch } =
    useScrollToFocus<HTMLInputElement>();

  return (
    <div className="relative flex min-h-screen flex-col bg-brand-bg text-white">
      <MouseSpotlight />
      <a
        href="#hero-heading"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenDemo={() => setDemoModalOpen(true)}
        onFocusSearch={handleFocusSearch}
      />

      <main className="relative z-10 flex-1">
        <HeroSection
          searchInputRef={searchInputRef}
          isScanning={isScanning}
          onScanningChange={setIsScanning}
          onOpenDemo={() => setDemoModalOpen(true)}
        />
        <SocietyMarquee />
      </main>

      <Footer onOpenDemo={() => setDemoModalOpen(true)} />

      <BookDemoModal open={demoModalOpen} onOpenChange={setDemoModalOpen} />
    </div>
  );
}
