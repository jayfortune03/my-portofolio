# PROJECT KNOWLEDGE BASE

**Generated:** 2026-12-21
**Commit:** 6df1c98
**Branch:** main

## OVERVIEW
Portfolio for Nicholas Fortune: Next.js 15 App Router + React 19 + TypeScript, Tailwind v4 + shadcn/ui (Radix), Framer Motion (LazyMotion), a scroll-driven 3D journey via three / R3F / drei, one static case-study page per project, plus an OpenAI-backed Q&A assistant with local fallback. Deployed on Vercel. Visual direction and antislop rules live in `DESIGN.md`.

## STRUCTURE
```
my-portofolio/
├── app/
│   ├── api/assistant/route.ts   # POST chat endpoint: rate limit, safety filter, OpenAI Responses API, local FAQ fallback
│   ├── components/              # all UI, server-first (see app/components/AGENTS.md)
│   ├── projects/[slug]/page.tsx # SSG case studies, metadata + JSON-LD per project
│   ├── sitemap.ts / robots.ts   # SEO routes built from projects
│   ├── data/
│   │   ├── portfolio.ts         # single source of truth: projects, journeyStops, workSteps, stack, links
│   │   └── assistantTraining.ts # server-only assistant knowledge (route.ts is the only importer)
│   ├── globals.css              # Tailwind v4 theme tokens (light :root, .dark), route-line motif, keyframes
│   ├── layout.tsx               # metadata/SEO, canonical URL resolution, Vercel Analytics
│   ├── opengraph-image.tsx / twitter-image.tsx  # next/og routes rendering SocialPreviewImage
│   └── icon.svg
├── middleware.ts                # rewrites every non-allow-listed path to "/"
├── public/cv/                   # CV HTML source + hand-exported PDF
└── public/certificates/         # Hacktiv8 certificate PDF
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| Edit projects, experience, stack, links, journey stops | `app/data/portfolio.ts` | UI, case pages, sitemap and assistant all read it |
| Change what the chatbot knows | `app/data/assistantTraining.ts` | `websiteStructure`, `stackKnowledge`, `projectTraining`, `assistantTrainingRules` |
| Chatbot prompt, limits, fallback intents | `app/api/assistant/route.ts` | constants at top; `getLocalIntents()` is the keyword FAQ |
| SEO title/description/keywords | `app/layout.tsx` | OG/Twitter images are routes, not static files |
| Security headers | `next.config.ts` | `X-Frame-Options: DENY`, COOP same-origin |
| New route or public path | `middleware.ts` | add to `ALLOWED_EXACT_PATHS` / `ALLOWED_PREFIXES` |
| CV content | `public/cv/nicholas-fortune-cv.html` | then re-print the PDF manually |

## CODE MAP
| Symbol | Type | Location | Refs | Role |
|--------|------|----------|------|------|
| `portfolio.ts` exports (`projects`, `journeyStops`, `workSteps`, `navLinks`, `cvFiles`, `profileLinks`...) | data | app/data/portfolio.ts | most components | content source of truth |
| `POST` | route handler | app/api/assistant/route.ts | client fetch | assistant API, `runtime = "nodejs"` |
| `getLocalAnswer` / `getLocalIntents` | fn | app/api/assistant/route.ts | 4 call sites | no-key / failure fallback |
| `isSensitiveAssistantQuestion` | fn | app/api/assistant/route.ts | 1 | short-circuits secret/prompt-injection asks |
| `Home` | page | app/page.tsx | route `/` | server-rendered section composition |
| `middleware` | middleware | middleware.ts | all paths | SPA-style catch-all rewrite |

## CONVENTIONS
- Import with the `@/` alias (`@/app/data/portfolio`, `@/lib/utils`).
- `/api/assistant` response shape: `{ answer, actions?, source: "openai" | "local" | "safety", model? }`; errors are `{ error }` with 400/413/415/429. All responses go through `assistantJson()` (`no-store`, `nosniff`).
- Assistant degrades, never fails: missing `OPENAI_API_KEY`, timeout (10s), non-OK, or empty output all fall back to `getLocalAnswer`.
- Content claims follow `assistantTrainingRules`: official Lion Parcel title is Frontend Engineer, selected-menu migration is partial, LioJastip launched at IMBEX 2026 (frontend role on a team).
- Commits use conventional prefixes (`feat(scope):`, `fix:`, `perf:`, `refactor(scope):`, `docs:`).

## ANTI-PATTERNS (THIS PROJECT)
- Never expose `OPENAI_API_KEY` through `NEXT_PUBLIC_`; the key stays inside the route handler.
- Never import `assistantTraining.ts` from client code (bundle size + it is server-only knowledge).
- Do not add a page route without updating `middleware.ts`, or it silently renders the home page.
- Do not inflate content: no invented metrics, deployment status, ownership, salary, or availability (mirrored in the LLM instructions and training rules).
- Do not emit assistant action links to hosts missing from `SAFE_EXTERNAL_ACTION_HOSTS` in `PortfolioAssistant.tsx`; the client drops them.

## UNIQUE STYLES
- Bilingual assistant: English default, Indonesian when the visitor uses it; plain text only, no Markdown.
- Dark-first theme via `.dark` on `<html>` (set before paint by `themeInitScript`); tokens in `app/globals.css`.

## COMMANDS
```bash
npm install
npm run dev      # http://127.0.0.1:3000
npm run lint     # next lint (core-web-vitals + typescript)
npm run build    # production build; the only type-check gate
```
No test suite exists; `lint` + `build` are the quality gate.

## NOTES
- Pushing to `main` triggers a Vercel production deploy. Keep exploratory work on other branches.
- Env: `OPENAI_API_KEY`, optional `OPENAI_MODEL` (default `gpt-5.4-nano`), `NEXT_PUBLIC_SITE_URL` for canonical URLs (falls back to Vercel URLs, then localhost).
- Assistant rate limit (12 req/min per IP) is an in-memory `Map`: per serverless instance and reset on cold start.
- `public/cv/nicholas-fortune-cv.pdf` is NOT generated: print the HTML to A4, no headers/footers, background graphics on, and check for 2 pages with selectable text.
- Claims about LioJastip are public-only (IMBEX launch, features, the user-provided 4 months vs 3 weeks); no commit counts or internal metrics.
- `<body suppressHydrationWarning>` is intentional (browser-extension attribute mismatches).
