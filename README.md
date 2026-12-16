# Monetunes Homepage Hero Rebuild

A responsive, accessible, subtly animated rebuild of the **[Monetunes](https://www.monetunes.com/)** above-the-fold homepage experience — built to match Monetunes' exact production frontend stack.

## Tech Stack

- **React 18** + **TypeScript** (strict mode)
- **Vite 6** (with manual vendor chunk splitting for `react-vendor`, `framer-motion`, and `radix-ui`)
- **Tailwind CSS 3** (custom Monetunes dark & crimson brand tokens)
- **Radix UI** (`@radix-ui/react-dropdown-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-tooltip`)
- **Framer Motion** (entrance choreography, traveling SVG signal pulses, `AnimatePresence`, and `reducedMotion="user"`)
- **Lucide React** (UI iconography)

## Key UI/UX & Engineering Highlights

1. **Fixed Live Responsive Flaws**:
   - **1024px Laptop Navbar Overflow**: Tuned `lg` vs `xl` spacing so all links (`Pricing`, `Partners`, `How it works`, `Use Cases`, `Blog`, `Free Royalty Calculator`, `Book a demo`, `Sign in`, `Sign up`) fit cleanly with zero right-edge clipping.
   - **Balanced Tablet Headline**: Fluid display scale keeps *"Find royalties you’re owed."* on two crisp lines across desktop and tablet instead of wrapping into four tall lines.
   - **Mobile Conversion Focus (`<728px`)**: Hides the right-hand network graphic below `728px` to keep the artist lookup input, primary CTA, and society marquee cleanly above the fold on phones, while transitioning smoothly into the side-by-side 2-column hero layout from `728px+`.
   - **Zero Widget Overlap**: Omitted intrusive floating third-party overlays that collide with hero copy on tablet viewports, building keyboard & screen-reader accessibility directly into the markup and Radix primitives instead.
2. **Interactive Royalty Lookup Preview**:
   - Enter any artist name or Spotify artist URL (or click a quick-try example chip) to trigger an animated scanning state synced with the hub-and-spoke diagram's crimson signal pulses, revealing a clean demo territory breakdown (`PRS`, `GEMA`, `SACEM`, `JASRAC`).
3. **Interactive Hub-and-Spoke Society Diagram**:
   - Single unified aspect-ratio coordinate system (`560×380`) keeps SVG spokes and circular nodes mathematically aligned across every screen size.
   - Hovering or focusing any node illuminates its spoke and opens an accessible Radix UI tooltip with society territory and royalty stream details.
4. **Accessible Radix Primitives**:
   - `Use Cases` dropdown menu, mobile/tablet slide-over navigation drawer, society node tooltips, and `Book a demo` modal all support full keyboard navigation, focus management, and `Escape` dismissal.
5. **Respects Reduced Motion & Performance**:
   - Global `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)` pause for the dual-track infinite marquee.
   - Zero external image dependencies — all brand marks and society logos are lightweight inline SVGs.

## Getting Started

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy to Vercel

This repository includes a ready-to-use `vercel.json` with SPA rewrites and immutable asset cache headers:

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite (`npm run build` → `dist/`) and deploys with zero extra configuration.

## Project Structure (Feature-Sliced & Scalable)

```text
├── index.html                                    # SEO meta tags, OG tags, Inter font, JSON-LD
├── vercel.json                                   # Vercel SPA rewrite & immutable asset caching
├── PROPOSAL_ANSWERS.md                           # Full written application answers + 3-min Loom script
└── src/
    ├── main.tsx                                  # React 18 entry point
    ├── styles/globals.css                        # Tailwind layers, marquee keyframes, reduced-motion
    ├── app/
    │   ├── App.tsx                               # Root shell
    │   └── providers/AppProviders.tsx            # MotionConfig + Radix TooltipProvider (Router/Helmet ready)
    ├── pages/
    │   └── HomePage.tsx                          # Homepage composition
    ├── components/
    │   ├── _ui/                                  # Reusable design-system primitives (Button, Container)
    │   ├── layout/                               # Persistent chrome (header/Navbar, footer/Footer)
    │   └── icons/                                # Modular brand & collection society SVG marks
    ├── features/
    │   ├── hero/                                 # HeroSection, RoyaltySearchForm, SocietyNetworkDiagram + mockRoyaltyScan util
    │   ├── social-proof/                         # SocietyMarquee, BiggestNamesSection, VinylRecordCard
    │   ├── how-it-works/                         # HowItWorksSection (3-step flow + closing CTA)
    │   └── demo-booking/                         # BookDemoModal (Radix Dialog)
    ├── data/                                     # Contentful-ready typed domain modules (navigation, societies, catalog, howItWorks)
    ├── hooks/                                    # Reusable React hooks (useScrolled, useScrollToFocus)
    ├── lib/                                      # Shared utilities & motion constants (cn, motion)
    └── types/                                    # Centralized TypeScript domain interfaces (marketing.ts)
```
