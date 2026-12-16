import { useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X, ArrowUpRight } from "lucide-react";
import { Button, Container } from "@/components/_ui";
import { PRIMARY_NAV_LINKS, USE_CASE_ITEMS } from "@/data/navigation";
import { useScrolled } from "@/hooks";
import { cn } from "@/lib/cn";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface NavbarProps {
  onOpenDemo: () => void;
  onFocusSearch: () => void;
}

export function Navbar({ onOpenDemo, onFocusSearch }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileUseCasesOpen, setMobileUseCasesOpen] = useState(true);
  const scrolled = useScrolled(12);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-200",
        scrolled
          ? "border-b border-white/[0.07] bg-brand-bg/90 backdrop-blur-md"
          : "border-b border-transparent bg-brand-bg/95",
      )}
    >
      <Container className="flex h-16 items-center gap-4 md:gap-6">
        {/* Left: Brand + Desktop Navigation */}
        <a
          href="#top"
          className="flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
          aria-label="Monetunes Home"
        >
          <img
            src="/monetunes-logo.png"
            alt="Monetunes"
            className="h-7 w-auto"
          />
        </a>

        {/* Desktop Navigation — shown at xl (1280px+) so 1024px tablet landscape uses drawer */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 whitespace-nowrap xl:flex"
        >
          {PRIMARY_NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap px-2.5 py-2 text-sm font-medium text-[#B8B8B8] transition-colors duration-150 hover:text-[#FAFAFA] focus:outline-none focus-visible:text-white focus-visible:underline xl:px-3"
            >
              {item.label}
            </a>
          ))}

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="group inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-[#B8B8B8] transition-colors duration-150 hover:text-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson data-[state=open]:text-white xl:px-3"
              >
                <span>Use Cases</span>
                <ChevronDown
                  className="size-3.5 text-zinc-400 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-white"
                  aria-hidden="true"
                />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="start"
                sideOffset={14}
                className="z-50 w-[440px] rounded-xl border border-white/10 bg-[#141414]/95 p-2 shadow-2xl shadow-black/80 backdrop-blur-xl"
              >
                <div className="px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Use Cases
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {USE_CASE_ITEMS.map((item) => (
                    <DropdownMenu.Item key={item.title} asChild>
                      <a
                        href={item.href}
                        className="group flex flex-col gap-0.5 rounded-lg px-2.5 py-2 outline-none transition-colors hover:bg-white/[0.06] focus:bg-white/[0.06]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-white transition-colors group-hover:text-brand-crimson">
                            {item.title}
                          </span>
                          {item.badge ? (
                            <span className="rounded-full border border-brand-crimson/35 bg-brand-crimson/15 px-1.5 py-0.5 text-[9.5px] font-semibold text-brand-crimson">
                              {item.badge}
                            </span>
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100" />
                          )}
                        </div>
                        <span className="text-[11px] leading-snug text-zinc-400">
                          {item.description}
                        </span>
                      </a>
                    </DropdownMenu.Item>
                  ))}
                </div>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          <a
            href="#artists"
            className="whitespace-nowrap px-2.5 py-2 text-sm font-medium text-[#B8B8B8] transition-colors duration-150 hover:text-[#FAFAFA] focus:outline-none focus-visible:text-white focus-visible:underline xl:px-3"
          >
            Blog
          </a>

          <button
            type="button"
            onClick={onFocusSearch}
            className="ml-1 whitespace-nowrap rounded-sm border border-[hsl(351_78%_47%/0.18)] bg-[hsl(351_78%_47%/0.06)] px-2.5 py-1 text-sm font-semibold text-brand-crimson transition-colors duration-150 hover:bg-[hsl(351_78%_47%/0.10)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
          >
            Free Royalty Calculator
          </button>
        </nav>

        {/* Right: Desktop Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-3 xl:flex">
            <Button variant="primary" className="!text-[13px] px-3.5" size="sm" onClick={onOpenDemo}>
              Book a demo
            </Button>

            <div className="flex items-center gap-0 border-l border-[#2E2E2E]/80 pl-2.5">
              <a
                href="#sign-in"
                className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-sm px-3.5 text-[13px] font-normal text-[#808080] transition-colors duration-150 hover:bg-[hsl(0_0%_98%/0.06)] hover:text-[#B8B8B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                Sign in
              </a>

              <a
                href="#sign-up"
                onClick={(e) => {
                  e.preventDefault();
                  onFocusSearch();
                }}
                className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-sm px-3.5 text-[13px] font-normal text-[#808080] transition-colors duration-150 hover:bg-[hsl(0_0%_98%/0.06)] hover:text-[#B8B8B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                Sign up
              </a>
            </div>
          </div>

          {/* Mobile & Tablet (<1280px) Bar + Full-Screen Radix Drawer */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href="#sign-up"
              onClick={(e) => {
                e.preventDefault();
                onFocusSearch();
              }}
              className="inline-flex h-9 items-center rounded-sm border border-[hsl(0_0%_98%/0.2)] px-3 text-sm font-semibold text-[#FAFAFA] transition-colors duration-150 hover:border-[hsl(0_0%_98%/0.4)] hover:bg-[#212121]"
            >
              Sign up
            </a>

            <Dialog.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                >
                  <svg
                    viewBox="0 0 22 18"
                    className="h-5 w-5"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 3.5H20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 9H20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 14.5H12"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </Dialog.Trigger>

            <AnimatePresence>
              {mobileMenuOpen && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild>
                    <motion.div
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "100%" }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="fixed inset-y-0 right-0 z-50 flex w-[86vw] max-w-[380px] flex-col border-l border-white/10 bg-[#0A0A0A] shadow-2xl shadow-black/90 focus:outline-none"
                    >
                      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/[0.08] px-5 sm:px-6">
                        <a
                          href="#top"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center"
                        >
                          <img
                            src="/monetunes-logo.png"
                            alt="Monetunes"
                            className="h-7 w-auto"
                          />
                          <Dialog.Title className="sr-only">
                            monetunes
                          </Dialog.Title>
                        </a>

                        <Dialog.Close asChild>
                          <button
                            type="button"
                            aria-label="Close navigation menu"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </Dialog.Close>
                      </div>

                      <Dialog.Description className="sr-only">
                        Mobile navigation menu for Monetunes
                      </Dialog.Description>

                      <nav
                        aria-label="Mobile navigation"
                        className="flex-1 overflow-y-auto px-5 pb-6 pt-3 sm:px-6"
                      >
                        <div className="flex flex-col space-y-1">
                          {PRIMARY_NAV_LINKS.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="rounded-sm px-2.5 py-3 text-[15px] font-medium text-[#B8B8B8] transition-colors hover:bg-white/[0.04] hover:text-white"
                            >
                              {item.label}
                            </a>
                          ))}

                          <div>
                            <button
                              type="button"
                              aria-expanded={mobileUseCasesOpen}
                              onClick={() =>
                                setMobileUseCasesOpen((prev) => !prev)
                              }
                              className="flex w-full items-center justify-between rounded-sm px-2.5 py-3 text-[15px] font-medium text-[#B8B8B8] transition-colors hover:bg-white/[0.04] hover:text-white"
                            >
                              <span>Use Cases</span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 text-zinc-400 transition-transform duration-200",
                                  mobileUseCasesOpen &&
                                    "rotate-180 text-white",
                                )}
                                aria-hidden="true"
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {mobileUseCasesOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{
                                    duration: 0.22,
                                    ease: EASE_OUT_EXPO,
                                  }}
                                  className="overflow-hidden"
                                >
                                  <div className="flex flex-col space-y-0.5 pb-2 pl-5 pt-1">
                                    {USE_CASE_ITEMS.map((item) => (
                                      <a
                                        key={item.title}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="rounded-sm px-2 py-2.5 text-[14px] font-normal text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
                                      >
                                        {item.title}
                                      </a>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          <a
                            href="#artists"
                            onClick={() => setMobileMenuOpen(false)}
                            className="rounded-sm px-2.5 py-3 text-[15px] font-medium text-[#B8B8B8] transition-colors hover:bg-white/[0.04] hover:text-white"
                          >
                            Blog
                          </a>
                        </div>

                        <Button
                          variant="crimsonSoft"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onFocusSearch();
                          }}
                          className="mt-4 w-full justify-start rounded-sm px-4 py-3 text-[14.5px] font-semibold"
                        >
                          Free Royalty Calculator
                        </Button>
                      </nav>

                      <div className="shrink-0 border-t border-white/[0.08] px-5 pb-7 pt-5 sm:px-6">
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenDemo();
                          }}
                          className="w-full"
                        >
                          Book a demo
                        </Button>

                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <a
                            href="#sign-in"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex h-12 items-center justify-center rounded-sm border border-[hsl(0_0%_98%/0.22)] bg-transparent text-sm font-semibold text-[#FAFAFA] transition-colors duration-150 hover:border-[hsl(0_0%_98%/0.32)] hover:bg-[#212121]"
                          >
                            Sign in
                          </a>
                          <Button
                            variant="outline"
                            size="lg"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              onFocusSearch();
                            }}
                            className="w-full"
                          >
                            Sign up
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
            </Dialog.Root>
          </div>
        </div>
      </Container>
    </header>
  );
}
