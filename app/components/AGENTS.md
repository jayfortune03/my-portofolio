# app/components

## OVERVIEW
All UI for the portfolio, grouped by role. It has its own file because of the server/client split, the motion and 3D rules, and the token coupling with `app/globals.css` and `DESIGN.md`.

## STRUCTURE
```
components/
├── site/        # SiteHeader (client: active nav, mobile Sheet, scroll progress), SiteFooter, ThemeToggle (+ themeInitScript), MotionProvider, Reveal
├── sections/    # Hero, FeaturedWork, HowIWork (client), StackAndContact, SectionHeading; mostly server components
├── journey/     # CareerJourney (client: pinned scroll + 2D fallback), JourneyScene (R3F, default export, dynamic ssr:false)
├── projects/    # ProjectsExplorer (client filter), FlowDiagram (client, scroll-filled route)
├── assistant/   # AssistantLauncher (client) -> PortfolioAssistant (default export, loaded on first click)
├── ui/          # shadcn/ui anatomy: button (cva), sheet (Radix Dialog)
└── SocialPreviewImage.tsx  # JSX for next/og (OG + Twitter routes)
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| Add a home section | `app/page.tsx` + `navLinks` in `app/data/portfolio.ts` | section `id` must equal the nav hash for active-nav tracking |
| 3D on/off rules | `journey/CareerJourney.tsx` `canRenderScene` | >=1024x640, WebGL, no reduced motion, >4 cores, >4GB memory |
| Camera path / parcels | `journey/JourneyScene.tsx` | camera follows `curve.getPoint(progress)`; stop i sits at t = i/(n-1) |
| Theme colours | `app/globals.css` `:root` / `.dark` tokens | 3D palette is duplicated in `JourneyScene.tsx` (WebGL cannot read CSS vars) |
| Chat link safety | `assistant/PortfolioAssistant.tsx` `SAFE_*` | server-suggested actions are dropped if not allow-listed |

## CONVENTIONS
- Server components by default; add `"use client"` only for state, scroll or browser APIs.
- Framer Motion runs under `LazyMotion strict`: use `m.*`, never `motion.*` (strict mode throws).
- `MotionConfig reducedMotion="user"` is global; scroll-linked effects must also have a static path (see `TimelineJourney`).
- Imports use the `@/` alias (`@/app/...`, `@/lib/utils`).
- Colours come from tokens (`bg-primary`, `text-muted-foreground`, `bg-milestone`); `milestone` (amber) is only for launch markers.
- Tap targets are at least 44px (`h-11`, `size-11`).

## ANTI-PATTERNS
- Do not import `three` / R3F outside `journey/JourneyScene.tsx`.
- Do not import `app/data/assistantTraining.ts` here; it is server-only.
- No glass/blur, grid backgrounds, glows, accent outlines on cards or em dashes in copy (antislop rules, see `DESIGN.md`).
- No numbers or claims without a source in `app/data/portfolio.ts`.
