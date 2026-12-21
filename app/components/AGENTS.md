# app/components

## OVERVIEW
All client UI for the single-page portfolio. It earned its own file (score ~8, separate area) because of its section-folder layout, memo/export conventions, and tight coupling to `app/globals.css`.

## STRUCTURE
```
components/
├── PortfolioPage.tsx        # owns ALL page state: theme, active section, mobile menu, 3D gating
├── CodeScene.tsx            # R3F 3D journey (default export, dynamic ssr:false)
├── CodeSceneFallback.tsx    # static fallback + dynamic() loading placeholder
├── PortfolioAssistant.tsx   # chat widget -> POST /api/assistant (default export, dynamic ssr:false)
├── SocialPreviewImage.tsx   # JSX for next/og ImageResponse (OG + Twitter routes)
├── shared/                  # SectionHeading, fadeUp variants
└── <section>/               # hero, journey, projects, stack, certification, impact, contact, navigation
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| Add/reorder a page section | `PortfolioPage.tsx` render + `navLinks` in `app/data/portfolio.ts` | section `id` must equal `navLinks.href.slice(1)` for active-nav tracking |
| Theme colors (MUI) | `makeTheme()` in `PortfolioPage.tsx` | CSS-side colors live in `globals.css` |
| 3D on/off rules | `PortfolioPage.tsx` `updateRichScenePreference` | WebGL + no reduced-motion + >767px + >4 cores + >4GB memory |
| 3D pause offscreen | `sceneInView` via IntersectionObserver on `heroVisualRef` | passed through `HeroSection` forwardRef |
| Chat link safety | `PortfolioAssistant.tsx` `SAFE_INTERNAL_ACTION_PREFIXES` / `SAFE_EXTERNAL_ACTION_HOSTS` | server-suggested actions are dropped if not allow-listed |
| Project card visuals | `projects/ProjectPreview.tsx` + `.project-preview-*` in `globals.css` | |

## CONVENTIONS
- Section files: `function XSectionComponent()` + `export const XSection = memo(XSectionComponent)` (named export). Hero adds `memo(forwardRef(...))`.
- Default exports ONLY for `next/dynamic` targets (`CodeScene`, `PortfolioAssistant`) and `PortfolioPage`.
- Every interactive file starts with `"use client"`. `SocialPreviewImage` must stay server/OG-safe (no hooks, no MUI, inline styles only).
- Sections read content directly from `../../data/portfolio`; no props drilling of content, only UI state from `PortfolioPage`.
- Styling = Tailwind utilities for layout + semantic classes (`site-nav-*`, `assistant-*`, `scene-*`, `journey-*`, `project-*`) defined in `globals.css`.
- Markup is written dark-first (`text-white`, `#7ef7b9`); light mode is applied by `.portfolio-shell[data-theme="light"] ...` overrides in `globals.css`.
- Entry animations reuse `fadeUp` from `shared/animation.ts` with `whileInView` + `viewport={{ once: true }}`.

## ANTI-PATTERNS
- Do not add hardcoded colors without a matching `[data-theme="light"]` override; light mode will break silently.
- Do not import `three` / R3F outside `CodeScene.tsx`; that would pull the 3D bundle into the main chunk.
- Do not import `app/data/assistantTraining.ts` here; it stays server-only to keep the client bundle small.
- Do not render server-provided hrefs in the assistant without `isSafeActionHref`.
- Do not lift new state into sections; scroll/resize listeners belong in `PortfolioPage` (rAF-throttled, passive).
