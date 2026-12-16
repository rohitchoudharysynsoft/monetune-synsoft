# Monetunes Homepage Hero Rebuild — Agent Guide

## Project Overview

Responsive, accessible, animated rebuild of the Monetunes homepage hero experience built with React 18, TypeScript, Vite 6, Tailwind CSS 3, Radix UI, Framer Motion, and Lucide React.

## Tech Stack & Tooling

- **Framework**: React 18 (`^18.3.1`) + TypeScript (`^5.6.3`, `strict: true`)
- **Bundler**: Vite 6 (`^6.0.3`) with path alias `@/*` mapped to `./src/*`
- **Styling**: Tailwind CSS 3 (`^3.4.15`) + custom brand tokens in `tailwind.config.ts` and `src/styles/globals.css`
- **Primitives**: Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tooltip`)
- **Motion**: Framer Motion (`^11.15.0`) wrapped globally in `<MotionConfig reducedMotion="user">`
- **Icons**: Lucide React (`^0.468.0`) + custom inline SVGs in `src/components/icons/`

## Verification Commands

Always run typechecking and build verification after code changes:

```bash
npm run typecheck   # tsc --noEmit
npm run build       # tsc --noEmit && vite build
npm run dev         # Local dev server
npm run preview     # Preview production build
```

## Project Structure

```text
src/
├── main.tsx                                    # Entry point
├── app/
│   ├── App.tsx                                 # Root application shell
│   └── providers/AppProviders.tsx              # MotionConfig + Radix Tooltip.Provider
├── pages/
│   └── HomePage.tsx                            # Homepage composition
├── components/
│   ├── _ui/                                    # Design-system primitives (Button, Container)
│   ├── layout/                                 # Navbar, Footer, MouseSpotlight
│   └── icons/                                  # MonetunesMark & SocietyMarks inline SVGs
├── features/
│   ├── hero/                                   # HeroSection, RoyaltySearchForm, SocietyNetworkDiagram, mockRoyaltyScan
│   ├── social-proof/                           # SocietyMarquee
│   └── demo-booking/                           # BookDemoModal (Radix Dialog)
├── data/                                       # Typed static data (catalog, navigation, societies)
├── hooks/                                      # useScrolled, useScrollToFocus
├── lib/                                        # cn.ts, motion.ts (EASE_OUT_EXPO)
├── styles/                                     # globals.css
└── types/                                      # marketing.ts
```

## Engineering Rules

1. **Strict TypeScript**: Respect `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, and `noUncheckedSideEffectImports`.
2. **Use Path Aliases**: Import internal modules with `@/...` rather than deep relative paths.
3. **Reuse Existing Primitives**: Use `Button`, `Container`, `cn()`, and `EASE_OUT_EXPO` instead of duplicating styles or utilities.
4. **Inline SVGs Only**: Keep brand and society logos as lightweight inline SVGs under `src/components/icons/` with zero external image dependencies.
5. **Stay Within Defined Design Skills**: For all UI, visual styling, layout, motion, and accessibility work, load and follow the workspace skills in `.agents/skills/`:
   - `monetunes-design-system` ([SKILL.md](./.agents/skills/monetunes-design-system/SKILL.md))
   - `monetunes-motion-and-accessibility` ([SKILL.md](./.agents/skills/monetunes-motion-and-accessibility/SKILL.md))

   **Do not go beyond these skills**: do not introduce unapproved color palettes, font families, external CSS/UI component libraries, or speculative animations/features outside what the defined skills and existing codebase specify.
