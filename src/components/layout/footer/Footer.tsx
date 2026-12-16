import { Container } from "@/components/_ui";

interface FooterProps {
  onOpenDemo: () => void;
}

export function Footer({ onOpenDemo }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-brand-bg py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-xs text-zinc-400 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <a
            href="#top"
            className="flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            aria-label="Monetunes Home"
          >
            <img
              src="/monetunes-logo.png"
              alt="Monetunes"
              className="h-5 w-auto"
            />
          </a>
          <span className="text-zinc-600">·</span>
          <span>Global music royalty recovery</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <a href="#top" className="transition-colors hover:text-white">
            Royalty Calculator
          </a>
          <a href="#societies" className="transition-colors hover:text-white">
            Societies
          </a>
          <button
            type="button"
            onClick={onOpenDemo}
            className="transition-colors hover:text-white"
          >
            Book a demo
          </button>
        </nav>
      </Container>
    </footer>
  );
}
