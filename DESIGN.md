# Design system: Cinematic Noir

Canonical from PORTFOLIO-007 Gate D (2 Dec 2026).

**History:** Signal (PORTFOLIO-002) → Ticket (PORTFOLIO-004/006, archived in `DESIGN-ticket.md`, still used by the interior pages until Gate E) → Cinematic Noir.

**Records:** `_build-sprint/portfolio-007/GATEB.md` (concept), `GATEC.md` (desktop prototype), `GATEC-MOBILE.md` (Lit app).

## 1. Idea
A directed night scene in the founder's approved workspace, lit by warm amber. On desktop the camera moves once, from the founder into the right monitor, where the systems he builds run as live HTML. Projects stand on a lit stage. About returns to the portrait. Contact closes under the lamp.

On phones and tablets the same identity is recomposed for touch (the "Lit app"): one composed screen per scene, detail one tap away, and a swipeable lit stage as the signature moment.

## 2. Colour
Sampled from the assets.

| Token | Hex | Role |
|---|---|---|
| Night | `#0D1320` | page ground |
| Charcoal | `#1E2229` | raised surfaces |
| Umber | `#3A2418` | warm shadow |
| Amber | `#E39A4C` | the one accent: primary button, focus ring, active states, light |
| Ivory | `#E9DCCB` | text (13.8:1 on Night) |
| Mist | `#A3A9B4` | muted text (7.9:1 on Night) |
| Signal | `#6EA8FF` | data responses inside the system demo only |

- Never violet in the design's own colours. A real brand mark keeps its own.
- No neon.
- Light always has a source in the scene: lamp, monitor, window.

## 3. Type
- **Display:** Archivo expanded 800 (`font-stretch: 125%`), line-height 1.02–1.06, tracking −0.01em, balanced.
- **Text and UI:** Schibsted Grotesk 400–700.
- **Mono:** Spline Sans Mono, only inside UI shown on screens (the system demo, artefacts).
- Self-hosted woff2. Sentence case, no all-caps eyebrows.
- Nothing under 12px. Inputs 16px. Body 15–18px; measure under 75ch.

## 4. Presentations (one markup)
| Presentation | When | What changes |
|---|---|---|
| Desktop | ≥1200×600, motion allowed (`html.cine`) | Sticky hero and stage, scroll-scrubbed camera push into the monitor; capabilities as importance-sized glass panels; exhibition list + stage |
| Desktop static | ≥1200 with reduced motion or a short screen | Same scenes, no push; a cut to the monitor close-up |
| Compact ("Lit app") | <1200 (`noir-compact.css`) | See §6 |
| No JS | any | Every scene static and complete; the form inline |

The push runs only where its monitor text stays at least ~14px at the end of the push (MOBILE-DEC-006).

## 5. Composition (desktop)
- Real depth planes: environment (darkened, scrim measured for contrast), glass (blur 12–14px, edge `rgb(233 220 203 / .16)`), subject (the portrait cut-out).
- **Capabilities:** panels sized by importance, never a uniform grid.
- **Exhibition:** every title visible and selectable. Each project re-lights the stage. Real screenshots for public builds, labelled illustrations for private work.

## 6. Compact presentation (phones and tablets)
- **Tab bar** (phones; and touch tablets, `pointer: coarse`):
  - Home, Work, Skills, Contact (Lucide icons, labels, the current section indicated).
  - Hidden while the contact sheet is open or a text field has focus.
  - `scroll-padding` plus a focus guard keep focus above it.
  - The Menu holds every scene, About included.
- **Hero:** head-and-shoulders portrait over the lamp-side workspace crop; copy below it, never covered. The lamp warms once on load.
- **Progressive disclosure:**
  - flow stages (3×2 on phones, one row on tablets, connector and packet);
  - skill chips with a real-icon grid ("Used at" opens under a tile);
  - process stations;
  - career chapters;
  - offers on a swipe row.
- **Signature:** the project stage. Native scroll-snap; each frame maps a slide's distance from centre to the preview's perspective (±12°), the caption, the stage light and the background atmosphere. Dots, Prev/Next and a live status. No autoplay.
- **Contact:** quick actions first; "Write a note" opens the existing form in a modal sheet (`#write`, Back closes it).
- **Tablets:** split hero (portrait in its own half), wider rails, 5-column skills, 3-column actions.

## 7. Motion
Values come from the animate, choreograph, apple-design, emil-design-eng and animation-performance skills.

- **One effect per presentation:** desktop, the camera push; compact, the hero light. Plus at most two dealt moments (the system demo, the project stage).
- **Hero:** enters once on load (600ms, `cubic-bezier(.23,1,.32,1)`, lead 16px, support 8–10px, delays 0/110/190ms).
- **Scene entrances:** once per visit, one per container, CSS on transform/opacity/clip-path. On compact, repeated fade-ups are dropped.
- **Keyboard-initiated changes are instant.** Pointer swaps cross-fade (exhibition 400ms in / 250ms out); indicators use transitions; the sheet enters in 340ms (`--ease-drawer`) and exits in 220ms.
- **Reduced motion:** static compositions, instant changes, no perspective; the sheet fades.
- **Performance:**
  - only transform and opacity animate;
  - `will-change` only on layers measured to need it (the swipe stage);
  - no GSAP below 1200px.

## 8. Assets
- Approved originals stay in `src/portfolio-007-assets/` (gitignored, never committed, never regenerated).
- Optimised derivatives (crops only, same geometry) live in `public/p7/`. The workspace upscale was verified against the original before use.
- Environments are digital artwork; the footer says so.

## 9. Truth
- CLAUDE.md truth rules and `recruiter-client-ux` apply.
- Illustrations carry visible "Illustration" / "Illustration, sample data" labels.
- Verified technologies only (`src/data/capabilities.ts`).
- Facts only from `src/data/*`.

## 10. Accessibility and performance
- **Accessibility:** WCAG 2.2 AA targets (no conformance claim without manual tests). APG patterns: tabs, tabbed carousel, disclosure, modal dialog. Contrast is measured over the rendered backgrounds (5th percentile).
- **Budgets:** mobile LCP ≤2.5s, CLS ≤0.1, INP ≤200ms; homepage JS ≤60KB gzipped (desktop; phones load ~7KB).
