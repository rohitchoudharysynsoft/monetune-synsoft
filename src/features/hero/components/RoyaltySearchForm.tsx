import { forwardRef, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  Loader2,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/_ui";
import { SAMPLE_ARTISTS } from "@/data/catalog";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { MockScanResult } from "@/types/marketing";
import { generateMockScanResult } from "../utils/mockRoyaltyScan";

interface RoyaltySearchFormProps {
  onScanningChange: (scanning: boolean) => void;
  onClaimClick: () => void;
}

export const RoyaltySearchForm = forwardRef<
  HTMLInputElement,
  RoyaltySearchFormProps
>(function RoyaltySearchForm({ onScanningChange, onClaimClick }, ref) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<MockScanResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const runLookup = (targetQuery: string) => {
    const cleaned = targetQuery.trim();
    if (!cleaned) {
      setErrorMessage(
        "Enter an artist name or paste a Spotify artist link to scan.",
      );
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setErrorMessage(null);
    setIsFocused(false);
    setResult(null);
    setIsScanning(true);
    onScanningChange(true);

    timerRef.current = window.setTimeout(() => {
      setResult(generateMockScanResult(cleaned));
      setIsScanning(false);
      onScanningChange(false);
    }, 1050);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runLookup(query);
  };

  const handleSampleClick = (sample: string) => {
    setQuery(sample);
    runLookup(sample);
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setQuery("");
    setResult(null);
    setErrorMessage(null);
    setIsScanning(false);
    onScanningChange(false);
  };

  return (
    <div className="relative w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Find unclaimed music royalties"
        className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row"
      >
        <div className="relative flex-1">
          <label htmlFor="artist-royalty-search" className="sr-only">
            Artist name or Spotify link
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#B8B8B8]"
            aria-hidden="true"
          />
          <input
            ref={ref}
            id="artist-royalty-search"
            type="text"
            value={query}
            onFocus={() => setIsFocused(true)}
            onBlur={() => window.setTimeout(() => setIsFocused(false), 160)}
            onChange={(e) => {
              setQuery(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder="Artist name or Spotify link"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="h-12 w-full rounded-lg border border-[hsl(0_0%_98%/0.14)] bg-[#141414] pl-11 pr-9 text-sm text-[#FAFAFA] placeholder:text-[#B8B8B8] transition-colors focus:border-brand-crimson focus:outline-none sm:text-[15px]"
          />
          {query && !isScanning && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <AnimatePresence>
            {isFocused && !query && !isScanning && !result && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16 }}
                className="absolute left-0 right-0 top-[52px] z-30 rounded-lg border border-white/12 bg-[#131317]/95 p-1.5 shadow-2xl shadow-black/80 backdrop-blur-xl"
              >
                <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Quick demo lookup
                </div>
                {SAMPLE_ARTISTS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSampleClick(sample);
                    }}
                    className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <span className="truncate">{sample}</span>
                    <span className="ml-2 shrink-0 text-[10px] text-brand-crimson">
                      Scan →
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isScanning}
          className="h-12 shrink-0 rounded-lg px-7 text-[15px] disabled:cursor-wait"
        >
          {isScanning ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Scanning…</span>
            </>
          ) : (
            <span>Find my royalties</span>
          )}
        </Button>
      </form>

      {errorMessage && (
        <p role="alert" className="mt-2 text-xs font-medium text-brand-crimson">
          {errorMessage}
        </p>
      )}

      <AnimatePresence mode="wait">
        {isScanning && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-3.5 rounded-xl border border-brand-crimson/35 bg-[#121216] p-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                <Sparkles className="h-3.5 w-3.5 text-brand-crimson" />
                Querying 200+ collection societies…
              </span>
              <span className="font-mono text-[11px] text-brand-crimson">
                PRS · GEMA · SACEM · JASRAC
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-brand-crimson"
                initial={{ width: "12%" }}
                animate={{ width: "96%" }}
                transition={{ duration: 0.95, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}

        {result && !isScanning && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="mt-3.5 overflow-hidden rounded-xl border border-white/12 bg-[#121216]/95 shadow-2xl shadow-black/60"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-brand-crimson"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-white">
                    {result.artistLabel}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                    Demo preview
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {result.sourceLabel} · {result.societiesScanned} societies
                  scanned · {result.matchedTerritories} territories flagged
                </p>
              </div>

              <div className="text-right">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Est. Unclaimed Pool
                </div>
                <div className="text-base font-bold text-brand-crimson">
                  {result.totalEstimate}
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/[0.06] px-4">
              {result.rows.map((row) => (
                <div
                  key={row.society}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-zinc-100">
                      {row.society}{" "}
                      <span className="font-normal text-zinc-500">
                        · {row.territory}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {row.streamType}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-semibold text-white">
                      {row.estimatedRange}
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      {row.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Search another artist
              </button>
              <Button size="sm" onClick={onClaimClick} className="rounded-lg text-xs">
                Claim your royalties
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
