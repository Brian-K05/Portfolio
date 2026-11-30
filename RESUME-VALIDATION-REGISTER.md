# Resume validation register

Status: GATE 3 APPROVED by candidate (1 Dec 2026). Not yet published. Previous version: `resume-backup/2026-12-01-v2/`.
Master source of facts: `make-resumes.py` (edit there, rerun, reprint PDFs).

## Decisions (candidate, 1 December 2026)
- Primary identity: Software Developer (Full-Stack/Backend + AI integration). VA is secondary.
- Machica: led with one co-intern. Wording: "Led… with one co-intern".
- Apexed start: February 2026 (candidate states they joined then; the repo history only shows commits from 24 June 2026).
- Rene training: removed everywhere. TESDA: Computer Systems Servicing NC II.
- Independent developer on Sign2Text, Towards Safety, CSJS (stated once, under the freelance heading).
- Job target: local, hybrid, onsite, remote, international, client.

## Apexed: verified against local project folder (not shared publicly)
| Claim | Result |
|---|---|
| Laravel 10 backend | Verified (`backend/composer.json`) |
| TypeScript RAG engine (Node/Express/pg) and Next.js frontend | Verified |
| Supabase auth | Verified |
| Qdrant | Verified in RAG indexing code |
| OpenAI, DeepSeek, Gemini | Verified in source and dependencies |
| Meta Messenger / Graph API, signed webhooks | Verified |
| Render | Verified (`render.yaml`) |
| Claude API | NOT found. Removed. |
| Python at Apexed | NOT found. Python is claimed via PaperOut only. |
| Team size | Git shows 6 authors over the repo's life. Resume says "multi-developer team" with no number. |
| Contribution | Git: 80 of 443 commits by the candidate (about 18%): Messenger inbox, handoff, receipts, Facebook scheduler/OAuth, DeepSeek worker, Supabase OAuth, much frontend work. |
| Production status | Still in development. No customer or revenue claim. |

## Other accepted facts
- Sign2Text: Kotlin, MediaPipe, TensorFlow Lite (source seen earlier). Towards Safety, CSJS: prior resume and project docs. No adoption numbers claimed.
- Machica: 486 hours, three staff users at completion, desktop/printer support (candidate-stated; no public URL).
- SlotBook, DeskFlow, PaperOut: public demo and GitHub links. BSIT, Leyte Normal University, June 2026. Competence in Practicum Award.
- Skills added after verification: PHP, Express, Next.js, PostgreSQL, OpenAI, DeepSeek, Gemini. Flask stays in the PaperOut line only.

## Still open
1. RESOLVED: English line now reads "strongest in writing, conversational in speaking". Admin tool list confirmed.
2. RESOLVED: Apexed title is now "Software Developer (Part-Time, Contract)" (candidate approved).
3. Public repo clutter (GWA image, personal certificates): recommended removal is a Gate 5 task.

## Not added
Docker, Kubernetes, AWS, CI/CD, test frameworks, skill bars, photo, salary, ATS scores, interview guarantees.

## Layout check (v3 PDFs)
All three: 1 page A4, Arial 10.5 pt, selectable text, single column, 10 link annotations. No Rene, Claude API or "Sole developer" text.

## Gate 6 results (1 December 2026)
- Passed: HTML tags balanced; `script.js` parses; JSON-LD valid; no missing local files; three v3 PDFs are 1 page with 10 links each and selectable text; no "first client" or "Rene" text on the site; desktop hero renders correctly.
- FAILED (P0): SlotBook and PaperOut live demos return Railway 404 ("fallback"). They are no longer deployed. Every resume and the site link to them. DeskFlow (Render) and the four GitHub repos return 200.
- Not verified: rendered look of the new Work/Experience/Skills/Contact sections, mobile layout, case-study drawer opening, contact form submit, keyboard/accessibility. The CLI screenshot method could not render the animated page below the hero.
- Pre-existing: duplicate `id="preloader"` in index.html.
