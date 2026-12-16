import type { RefObject } from "react";
import { motion } from "framer-motion";
import { Button, Container } from "@/components/_ui";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { RoyaltySearchForm } from "./RoyaltySearchForm";
import { SocietyNetworkDiagram } from "./SocietyNetworkDiagram";

interface HeroSectionProps {
  searchInputRef: RefObject<HTMLInputElement>;
  isScanning: boolean;
  onScanningChange: (scanning: boolean) => void;
  onOpenDemo: () => void;
}

export function HeroSection({
  searchInputRef,
  isScanning,
  onScanningChange,
  onOpenDemo,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pb-16 pt-8 md:pt-24 lg:pt-16 lg:pb-8"
    >
      <Container>
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-2 md:items-center md:gap-x-8 md:gap-y-0 lg:gap-x-12 xl:gap-x-16">
          {/* Left Top — Headline & Subcopy */}
          <div className="md:col-start-1 md:row-start-1">
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
              className="max-w-2xl text-balance text-[2.75rem] font-extrabold leading-[1.0] tracking-tight text-[#FAFAFA] sm:text-5xl md:text-[2.75rem] lg:text-[3.85rem] xl:text-7xl xl:leading-[0.98]"
            >
              <span className="block md:whitespace-nowrap">Find royalties</span>
              <span className="block md:whitespace-nowrap">
                you’re <span className="text-brand-crimson">owed</span>.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#B8B8B8] md:mt-5 md:text-[15.5px] lg:mt-7 lg:max-w-[48ch] lg:text-lg"
            >
              Monetunes scans 200+ collection societies to find black box
              royalties that belong to you. Keep 100% ownership.
            </motion.p>
          </div>

          {/* Diagram — Above search field on mobile (< md), vertically balanced right column on md+ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mx-auto w-full max-w-[400px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none md:self-center"
          >
            <SocietyNetworkDiagram isScanning={isScanning} />
          </motion.div>

          {/* Left Bottom — Search Form & Book a Demo */}
          <div className="md:col-start-1 md:row-start-2 md:mt-7 lg:mt-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.15, ease: EASE_OUT_EXPO }}
            >
              <RoyaltySearchForm
                ref={searchInputRef}
                onScanningChange={onScanningChange}
                onClaimClick={onOpenDemo}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-3"
            >
              <span className="text-sm text-[#B8B8B8]">
                Label, publisher or manager?
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={onOpenDemo}
                className="px-3 sm:px-3.5"
              >
                Book a demo
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
