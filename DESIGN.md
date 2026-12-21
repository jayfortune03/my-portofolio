# DESIGN.md - Nicholas Fortune portfolio

Direction comes from the owner (Nicholas): a full revamp with smooth scroll animation, a 3D work/career journey, a better project presentation, strong performance and SEO, shadcn/ui instead of MUI, and case-study pages. The existing identity (mint on deep green-black) is kept because it is already his.

## 1. Identity
- Audience: recruiters and engineering leads scanning for proof of shipped work.
- Personality: practical, calm, evidence-first. The work is logistics, CRM and operations software, so the site reads like a well-run operations tool, not a showroom.
- Identity motif: the **route line**. A dashed path with stops (like a parcel route) links career stops in the 3D journey, the hero timeline and the case-study timelines. Reason: Nicholas ships logistics software at Lion Parcel and the site is about a journey.

## 2. Dials
- ENERGY 2: one bold headline per screen, everything else quiet.
- RHYTHM 3: sections change composition on purpose (split hero, full-bleed featured case, pinned journey, filterable list, two-column practice, compact stack).
- MOTION 3: scroll-linked progress, a pinned 3D journey and section reveals. Every motion maps to scroll position or an arrival; all of it stops under `prefers-reduced-motion`.

## 3. Colour roles (both themes)
| Role | Dark | Light | Why |
|---|---|---|---|
| background | #07100d | #f6faf7 | green-tinted neutral, keeps the existing identity |
| surface (card) | #0d1a16 | #ffffff | one elevation step, no shadows needed |
| foreground | #edf7f1 | #0c1714 | 15:1+ on background |
| muted text | #9fb5ab | #4a5d55 | >= 4.5:1 on background and surface |
| primary (mint) | #7ef7b9 | #047857 | the brand accent: links, primary button, active route stop |
| secondary (sky) | #7dd3fc | #0369a1 | data/tech chips and the second route line only |
| milestone (amber) | #f5b94a | #a15c00 | used only for launch/milestone markers (IMBEX launch) |
| border | #1e2f29 | #d9e4de | 1px hairlines between groups |

Dark is the default because the existing brand is dark and the 3D journey reads best on it; the light theme is fully supported via the toggle.

## 4. Type
- Display: Bricolage Grotesque (700/800). Reason: a grotesque with some warmth, gives headlines personality without looking like a template.
- Body: IBM Plex Sans (400/500/600). Reason: engineering heritage, very readable at paragraph length.
- Meta: IBM Plex Mono (500) for dates, periods and stack tags only, never headings.
- Scale: 14 / 16 / 18 / 22 / 30 / 44 / 64 px. Sentence case everywhere; no wide-tracked uppercase labels.

## 5. Layout and components
- Max content width 1200px, 20px gutters on mobile, 32px on desktop. Spacing tiers 8/16/24/48/96.
- Radius: 6px controls, 10px cards. No pills except stack tags.
- Components follow shadcn/ui anatomy (Button, Badge, Sheet) restyled with these tokens.
- Cards only where items are compared (project list). Featured case studies are full-width rows, not cards.
- Icons: lucide-react, functional only (menu, close, theme, external link, send, download). Reason: one consistent stroke set already used by shadcn; no decorative icons.

## 6. Motion
- Scroll progress bar under the header: shows position in a long page.
- Journey: section pins on desktop, scroll drives the camera along the route; the active stop's detail updates. Mobile, reduced-motion or no WebGL: vertical route timeline, same content.
- Reveals: headings and rows slide 16px + fade once, 0.45s ease-out. Not applied to every element.
- Hover: colour and underline changes only, no scaling.

## 7. Surfaces
Flat surfaces with 1px borders. No glass, no grid backgrounds, no glows, no mesh gradients.
No project screenshots (owner's call): projects link to the live site instead, so visitors open the real product themselves.

## 8. Accepted debt
- none yet
