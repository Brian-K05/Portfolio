> **Archived (PORTFOLIO-007 Gate D, 2 Dec 2026).** Superseded by `DESIGN.md` (Cinematic Noir) for the homepage. The interior pages still use Ticket until PORTFOLIO-007 Gate E.

# DESIGN.md — Brian Kyle Salor portfolio

Direction: **Ticket** (approved PORTFOLIO-004 Gate 3). Supersedes the Signal direction.
Headline: **"I build the systems behind the counter."**

## 1. Idea
The site is the working counter of a small business. Its artefacts are the ones Brian's systems actually move: customer messages, order slips, receipts, stamps, time cards, a duplicate order pad. The signature is a receipt that prints the real path a customer message takes through the live AC Shop of Flowers system, ending in a perforated stub: **tear off to download the CV**.

Everything visual must be one of those artefacts or plain typography. No decoration that isn't paper, print or a real system step.

## 2. Colour (contrast measured; AA text pairs)
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--desk` | `#E8E8E1` | page background (the counter top) | — |
| `--slip` | `#F6F6F1` | paper: receipts, tickets, pads | — |
| `--ink` | `#1B1D22` | text, printer, primary UI | 13.7 on desk |
| `--grey` | `#5A5D64` | secondary text | 5.4 on desk |
| `--carbon` | `#2340A6` | the one accent: carbon-copy blue for links, chips, CTA, receipt highlights | 7.2 on desk, 8.9 white-on |
| `--stamp` | `#B4362A` | outcome stamps only ("Live", "Used by staff") | 4.9 on desk |
| `--carbon-wash` | `#C9D2EE` | carbon-copy texture, selection; never text | decorative |

One light theme. No gradients except the paper shadow.

## 3. Type
- **Familjen Grotesk** (OFL) for everything: display 700, text 400/500, UI 500/600.
- **Spline Sans Mono** (OFL) **only inside receipts and printed slips**, where it is the thermal-printer vernacular. Never for labels, eyebrows or metadata elsewhere.
- Scale (fluid 360→1440): display 44→80 (lh .96, −0.035em) · h1 40→60 · h2 30→44 · h3 21→26 · lede 18→20 (lh 1.45) · body 17 (lh 1.55) · small 14.5.
- Sentence case everywhere. No all-caps labels, except text physically stamped on paper.
- Line length ≤ 70ch for prose.

## 4. Layout
- 12-column grid, 1440 max, margins 20→72, gutter 16→24.
- Composition: left text column + right "object" (receipt, ticket rail, time card, order pad). Objects sit on the desk with a real paper shadow and a slight, intentional rotation (±1.5° max).
- Radius by material: paper 2px · chips and buttons pill · device frames 10px. Never one radius for everything.
- Shadow by material: paper `0 1px 0 rgb(0 0 0 / .04), 0 24px 40px -18px rgb(30 35 60 / .35)`; nothing else casts a shadow.

## 5. Components
- **Printer + receipt** (hero): slip with a left-aligned header ("Order path", shop name) and the stamp to its right, mono line items, perforation, tear-off stub (a real `<a download>`). Receipt scripts, every line traceable to `src/data/cases.ts`:
  - *Roses for Saturday pickup?* Message received (Messenger), Signature checked (verified), Catalog searched (roses), Agent replied (Claude), Order drafted (Saturday pickup), Payment QR sent (shop account), Staff review (on the desk).
  - *How do I pay?* Message received, Signature checked, Agent replied (Claude), Payment QR sent (shop account), Payment proof in (from customer), Staff review (approve or reject), Receipt sent (Messenger).
  - *Can I add a card message?* Message received, Signature checked, Agent replied (Claude), Card message saved (on the order), Order drafted (pickup or delivery), Staff review (on the desk), Receipt sent (Messenger).
- **Message chips**: three sample customer messages (illustration; no shop-policy claims): "Roses for Saturday pickup?", "How do I pay?", "Can I add a card message?".
- **Stamp**: rotated outline text in `--stamp`; outcome words only.
- **Ticket**: project card on the work rail; status chip; stack lines in receipt mono.
- **Time card**: experience timeline as punched entries (dates, hours).
- **Order pad**: contact form styled as a duplicate pad; the copy line shows in carbon blue.
- **Menu board**: Work with me offers (no prices, ever).
- **Buttons**: pill; primary carbon, secondary ink outline. `:active` scale .97.
- **Carbon Copy** (homepage, PORTFOLIO-006): a duplicate pad. Top sheet = what a customer or staff member sees (sample data, labelled "Illustration with sample data, not a screenshot"); carbon copy = what the system did, in carbon-blue mono, facts from `src/data/pads.ts` (restates `cases.ts`). Three tabs: Messenger agent (AC Shop), Follow-ups (Machica), Request desk (DeskFlow). Proof and case link sit in the carbon sheet's footer. Component: `src/components/CarbonCopy.astro`.
- **Exhibit** (Work gallery and case headers, PORTFOLIO-006 Gate E): one code-drawn piece per project in `src/components/Exhibit.astro`. AC Shop is the order-path receipt with its Live stamp. Machica (DEC-17) is one insurance record fanned by dotted carbon connectors to what people received: an email (To and Subject header, carbon top rule), an SMS bubble, and a spreadsheet grid with the changed row tinted carbon-wash. Apexed (DEC-17) is a sample Messenger thread (question, mono system note "searched the catalog", answer, "order created", receipt) beside a Page post schedule (Published, Failed with a Retry pill, Scheduled). Each output takes its own medium's shape, never identical cards. Exhibit microcopy never goes below 12px (project minimum, DEC-25). Both carry a screen-reader sentence describing the drawing, and both are static: a one-time pass was considered and rejected because the connectors and the thread order already explain the sequence. In the gallery (`md`) they show the essence (Machica without the email body; Apexed's thread up to the answer); the case page (`lg`) shows everything. Towards Safety is the citizen app → responder view. Sign2Text is a 21-point hand landmark above the letter tiles. CSJS is the quiz plus rankings. Public builds are the three real screenshots. Every piece carries a visible label: "Illustration" (AC Shop), "Illustration, sample data", "Concept illustration" or "Real screenshots from local runs, demo data". Drawings stack by the exhibit's own width (container query at 380px), not the viewport. Gallery links are named by the project title, with the kind line and summary as the description. Sizes `sm`, `md` and `lg`; `lg` scales the drawing itself (CSS `zoom` 1.45 from 1024px), not just the frame.
- **Linked steps** (AC Shop case only): `src/components/LinkedSteps.astro` + `src/data/steps.ts` (restates `cases.ts`). Six steps, each with a plain line for a shop owner and a carbon-blue mono line for an engineer, beside a sample Messenger chat (labelled). On desktop the step being read lights its chat moment; Previous/Next buttons step through it with a polite status announcement; the buttons stay pinned to the viewport bottom while the steps are on screen, so focus is never scrolled away (WCAG 2.4.11). In forced colours the current step number is painted `Highlight`. Without JS, all steps are readable and the buttons stay hidden. Its section has `id="steps"`; its intro says it follows the homepage receipt's sample order (DEC-18), and Carbon Copy's first tab links to it ("Follow it step by step").
- **Doors** (`src/components/Doors.astro`): the contextual closing call to action on interior pages, two large links side by side (who it's for, what you get, the action). Each door's accessible name is its visible title followed by its action ("Take the CV with you Download CV (PDF)"), with the audience line as its description (DEC-24, WCAG 2.5.3). It replaces the old site-wide "Hiring, or have a project?" band, which has been removed from `Base.astro`. Pairings: client cases get "Start a project" + CV; internship and contract cases get CV + the AC Shop case; Work gets CV + Work with me; public builds get CV + GitHub; About gets CV + contact. Work with me ends with Start a project and a CV text link.
- **Contact paths**: the hiring/project radios are two large door labels (title + what the form will ask); the unselected card border is `#85888F` (3.55:1 on the card, 3.27:1 on the pad). They stay native radios named `intent`, so the Formsubmit subject and field swap are unchanged. Under Send note: "Your note goes through Formsubmit, a third-party form service, to my Gmail inbox (…). This website has no database and does not store it." It claims nothing about what Formsubmit retains (not verified) No reply-time promise (DEC-21).
- **Case dossier** (DEC-16): under the title, "In short" (The problem, What I did, Where it is now; from `cases.ts` `problem`, `did`, `outcome`) on 7 columns beside the facts on a slip panel (5 columns). After the exhibit, the body is two columns: "What I built" on the leading side; "How it fits together", "Reliability" and the "Not claimed" note on the trailing side. One column below 1024px, DOM order kept.

## 6. Motion
Tokens: `--ease-out: cubic-bezier(.23,1,.32,1)` (enters, presses) · `--ease-in-out: cubic-bezier(.77,0,.175,1)` (on-screen moves) · `--ease-drawer: cubic-bezier(.32,.72,0,1)` (pull/tear) · durations 160 (press) · 220 (line print, chips) · 320 (page/shared element) · 600 (slip feed, once).

### Choreography (from `choreograph`)
**Page load** (as built, Gate 5): headline, lede, CTAs, chips are static (visible at first paint; LCP). Lead = receipt, which prints the default message once.
| Element | Role | Starts | Duration | Motion | Relationship |
|---|---|---|---|---|---|
| Slip header | Lead | 150ms | 420ms | paper unrolls: clip-path bottom edge reveals header and customer line, ease-drawer | — |
| Lines 1–7 | Lead | 520ms + 0, 140, 270, 390, 500, 600, 690 | 220ms each | text clip-path reveal left→right; paper edge advances one line with each | Overlap; gaps shrink 140→90ms; edge Together with its line |
| Stamp, perforation + stub | Decoration / Support | 1300ms | 260 / 220ms | stamp settles with overshoot; stub fades + 4px rise | Together, landing with line 7 |
| Printer, chips, text | Static | — | — | — | Visible immediately |
Before the script runs, `html.js` holds the paper unprinted (motion users only) with a 3s CSS failsafe that reveals it.

**Pick a message** — cause → effect, so a sequence is meaningful (the steps are the explanation).
| Element | Role | Starts | Duration | Motion | Relationship |
|---|---|---|---|---|---|
| Chip | Support | 0ms | 160ms | press scale .97, fill to carbon | Synced to click |
| Old slip | Support | 0ms | 180ms | torn off and drops (translateY 28px, rotate 1.5°, fade) | Together with chip press |
| Header | Lead | 100ms | 240ms | unrolls, ease-drawer | Overlaps the drop |
| Lines 1–7 | Lead | 260ms + 0, 140, 270, 390, 500, 600, 690 | 220ms | clip-path reveal, edge advances | Overlap, gaps 140→90ms (eased) |
| Stamp "Live" | Decoration | 1040ms | 260ms | scale 1.25→1 + rotate settle, slight overshoot | Lands with line 7 |
| Perforation + stub | Support | 1040ms | 220ms | fade + 4px rise | Together with stamp |
Interruption: a new chip cancels in-flight animations (WAAPI `cancel()`); the old slip is torn off and drops (translateY 28px, rotate 1.5°, fade, 180ms ease-out) while the new header starts unrolling at 100ms. Never stacks.

**Pull a ticket → case page** — cross-document View Transition. The ticket title and card carry `view-transition-name: case-<slug>` on both pages; shared element morphs 320ms ease-in-out; the rest crossfades 200ms. Hover (pointer: fine only, and only without reduced motion): ticket rotation settles to 0 and lifts 3px, 220ms ease-out; Work gallery exhibits lift 3px the same way. State changes driven by the keyboard (contact path radios, tabs) do not animate.

**Tear off the CV** — the download starts on click immediately (never delayed). The stub separates along the perforation: translateY(12px) rotate(3deg) opacity→0, 260ms ease-out; a replacement stub reading "CV downloading" fades in at the same position from 120ms (no empty frame). Optional drag-to-tear on pointer devices (velocity > 0.11 tears); click and Enter always work.

**Carbon Copy lift** (PORTFOLIO-006 Gate D). Overlay only in `html.cc-sd`, set in `<head>` before first paint (CSS scroll-driven animation supported, motion allowed); otherwise both sheets stack and stay readable (Firefox today, reduced motion, no JS).
| Element | Role | Trigger | Motion | Relationship |
|---|---|---|---|---|
| Top sheet | Lead | Scroll, view timeline `cover 34%` to `62%` of the pad | `rotateX` 0 to 95deg from the top edge, toward the viewer, then leaning past vertical; linear timing (measured: a strong ease-in-out puts 62.5deg into one wheel notch) | — |
| Sheet shade | Support | Same | Opacity 0 to .16 | Together with the sheet |
| Carbon lines | Static | — | Revealed by the moving sheet (carry) | — |
| Stamp | Decoration | Scroll `cover 56%` to `64%` | Settles with slight overshoot | Lands with the sheet |
Manual control: the button (label always names its action: "Lift the top sheet" / "Lower the top sheet", no `aria-pressed`) or a drag (1:1, rubber-band, commit on > 0.11 px/ms or 40%) switches the pad to manual; lift 400ms, lower 350ms, drawer curve. Tabs: instant swap (keyboard-driven, so no animation; /review-animations). Build note: keep `animation-timeline` in its own rule (`@supports`); minifiers merge it into the `animation` shorthand, which browsers reject.

**One-time arrivals** (homepage, desktop): rail tickets hang onto the rail (320ms, spring via `linear()`; tickets use a static `box-shadow`, never a `filter`, because they move), the time card's "Open to work" stamp lands (260ms). Triggered just before they scroll into view; never a hidden start state; none under reduced motion.

**Navigation**: mobile menu opens in 250ms and closes in 150ms (opacity plus an 8px drop from the bar; opacity only under reduced motion).

**What doesn't move**: headline/lede/CTAs (recruiters reach the CV at first paint) · nav (high frequency) · ticket rail itself (only the picked ticket moves) · body text in case pages · footer.

**Reduced motion**: no feed, no line reveals, no stamp landing; the full receipt for the selected message appears at once (frames, not animation); chip switch is an instant swap with a 150ms opacity change; view transitions reduced to a 150ms crossfade.

## 7. Assets (all original, code-made; register in `_build-sprint/portfolio-004/GATE4.md`)
Printer and receipt (CSS mask perforation) · stamps · ticket rail with hooks · paper clip (for real screenshots) · time card · order pad · menu board · voided receipt (404) · favicon (stamp mark) · OG cards. Real screenshots only for SlotBook, DeskFlow, PaperOut (labelled "local run, demo data"). Private and client work: illustrations and diagrams labelled as such. No stock photography, no AI images.

## 8. Writing
Plain, first person, sentence case, active verbs. Buttons say what happens ("Download CV", "Send note"). No "→" appended to links, no "A · B · C" meta strings, no eyebrow labels above headings. Facts come only from `src/data/*` and the truth rules in CLAUDE.md.

## 9. Do not
Near-black + single acid accent · hairline-rule broadsheet layouts · ALL-CAPS mono eyebrows · middle-dot meta strings · arrows appended to links · identical rounded cards with the same grey shadow · numbered markers on non-sequences · gradient washes · preloaders or loading counters · custom cursors · motion on keyboard actions.

## 10. Accessibility and performance
WCAG 2.2 AA; visible focus (2px carbon ring + 2px offset); targets ≥ 24px (44px on touch); everything works without JS (static receipt for the default message, plain download link); the receipt's start state is applied only under `html.js` so the no-JS and pre-JS paint shows the finished receipt; content never gated by animation. Budgets: CSS ≤ 40 KB gz, home JS ≤ 60 KB gz, fonts ≤ 120 KB, LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms (lab).
