/**
 * PORTFOLIO-007 Gate C interactions. Choreography of record: GATEC.md (choreograph + animation-performance).
 * - Capabilities and exhibition: APG tabs (roving tabindex, arrows, Home/End, automatic activation).
 *   Keyboard changes are instant; pointer changes on the exhibition crossfade 400ms (exit 250ms, popLayout).
 * - System flow: six step buttons; a chosen step shows its plain and technical lines.
 * - Camera push (html.cine only): GSAP + ScrollTrigger, loaded after first paint, never on phones or with reduced motion.
 */
type How = 'pointer' | 'key' | 'init' | 'scroll';
interface Cam { measure(): void; apply(t: number): void; reset(): void; last(): number }

const root = document.documentElement;
/* The camera push only where its monitor text stays readable (MOBILE-DEC-006): >= 1200px wide. Below that: the compact presentation. */
const CINE_Q = '(min-width: 1200px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
const compactMQ = matchMedia('(max-width: 1199px)');
const isCompact = () => compactMQ.matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s)!;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));
const how = (e: MouseEvent): How => (e.detail === 0 ? 'key' : 'pointer'); // keyboard-activated clicks report detail 0

function tabs(list: HTMLElement, tabEls: HTMLElement[], panels: HTMLElement[], o: { label: string; vertical?: boolean; hide?: boolean; onSelect?: (i: number, h: How) => void }) {
  let cur = 0;
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', o.label);
  if (o.vertical) list.setAttribute('aria-orientation', 'vertical');
  tabEls.forEach((t, i) => {
    t.setAttribute('role', 'tab');
    t.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', t.id);
  });
  const select = (i: number, h: How) => {
    cur = i;
    tabEls.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    if (o.hide) panels.forEach((p, k) => (p.hidden = k !== i));
    o.onSelect?.(i, h);
  };
  tabEls.forEach((t, i) => t.addEventListener('click', (e) => { e.preventDefault(); select(i, how(e)); }));
  list.addEventListener('keydown', (e) => {
    const k = tabEls.indexOf(document.activeElement as HTMLElement);
    if (k < 0) return;
    const n = tabEls.length;
    const next: Record<string, number> = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: n - 1 };
    if (!(e.key in next)) return;
    e.preventDefault();
    const j = (next[e.key] + n) % n;
    select(j, 'key');
    tabEls[j].focus();
  });
  select(0, 'init');
  return { select, index: () => cur };
}

/* ---------- Capabilities ---------- */
const capList = $('[data-caps]');
tabs(capList, $$('[data-cap-tab]'), $$('[data-cap-panel]'), { label: 'Capability groups', hide: true });

/* ---------- Exhibition ---------- */
const exTabs = $$('[data-project-tab]');
const exPanels = $$('[data-project-panel]');
const lights = $$('[data-light]');
const exStage = $('[data-ex-stage]');
const exStatus = $('[data-project-status]');
const ex = tabs($('[data-ex-tabs]'), exTabs, exPanels, {
  label: 'Projects', vertical: true,
  onSelect: (i, h) => {
    if (isCompact()) { // the swipe stage: selection follows the rail; buttons and tabs move the rail
      exPanels.forEach((p, k) => { p.classList.toggle('is-active', k === i); p.inert = k !== i; });
      if (h !== 'init') exStatus.textContent = `Project ${i + 1} of ${exPanels.length}: ${exTabs[i].dataset.title}`;
      if (h === 'pointer' || h === 'key') railTo(i, h === 'pointer');
      return;
    }
    exStage.classList.toggle('is-instant', h !== 'pointer');
    exPanels.forEach((p, k) => { p.classList.toggle('is-active', k === i); p.inert = k !== i; });
    lights.forEach((l, k) => l.classList.toggle('is-on', k === i));
    if (h !== 'init') exStatus.textContent = `Project ${i + 1} of ${exPanels.length}: ${exTabs[i].dataset.title}`;
  }
});
const step = (d: number) => (e: MouseEvent) => ex.select((ex.index() + d + exTabs.length) % exTabs.length, how(e));
$('[data-project-next]').addEventListener('click', step(1));
$('[data-project-prev]').addEventListener('click', step(-1));

/* ---------- System flow ---------- */
const nodes = $$('[data-node]');
const items = $$('[data-detail-item]');
const bubbles = $$('[data-bubble]');
let picked = -1, lit = -1, shown = 0;
const show = (i: number) => {
  shown = i;
  nodes.forEach((n, k) => n.setAttribute('aria-pressed', String(k === i)));
  items.forEach((d, k) => d.classList.toggle('is-sel', k === i));
};
nodes.forEach((n, i) => n.addEventListener('click', () => { picked = i; show(i); if (isCompact()) stageTo(i); }));
const setLit = (c: number, follow: boolean) => {
  if (c !== lit) {
    lit = c;
    nodes.forEach((n, k) => n.classList.toggle('is-on', k < c));
    bubbles.forEach((b) => b.classList.toggle('is-on', Number(b.dataset.bubble) <= c));
  }
  if (picked < 0 && follow) { const want = Math.max(0, c - 1); if (want !== shown) show(want); }
};

/* ---------- Camera push ---------- */
const cam = (window as unknown as { __noirCam?: Cam }).__noirCam;
const stage = $('[data-stage]');
const hero = $('[data-hero]');
const screenEl = $('[data-screen]');
const rail = $('[data-rail]');
const packet = $('[data-packet]');
const T0 = 0.75, STEP = 0.04; // the flow lights over the last quarter: one step every 4% of the scene
let progress = 0;

function onProgress(p: number) {
  progress = p;
  setLit(p < T0 ? 0 : Math.min(6, Math.floor((p - T0) / STEP + 1e-6) + 1), true);
  const k = Math.min(1, Math.max(0, (p - T0) / (STEP * 5)));
  rail.style.transform = `scaleX(${k})`;
  packet.style.transform = `translateX(${k * 100}%)`;
  packet.style.opacity = k > 0 && k < 1 ? '1' : '0';
  hero.classList.toggle('is-gone', p > 0.2);
}
function staticState() {
  cam?.reset();
  rail.style.transform = ''; packet.style.transform = ''; packet.style.opacity = '';
  hero.classList.remove('is-gone');
  setLit(6, false);
}
/* 2.4.11: focus never lands on something the scene hides. Keyboard moves are instant. */
const go = (p: number) => {
  const top = stage.getBoundingClientRect().top + scrollY;
  scrollTo({ top: top + p * (stage.offsetHeight - innerHeight), behavior: 'instant' as ScrollBehavior });
};
screenEl.addEventListener('focusin', () => { if (root.classList.contains('cine') && progress < 0.9) go(0.97); });
hero.addEventListener('focusin', () => { if (root.classList.contains('cine') && progress > 0.02) go(0); });

let loading = false;
async function loadCine() {
  if (loading || !cam) return;
  loading = true;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add(CINE_Q, () => {
      root.classList.add('cine');
      const proxy = { t: 0 };
      const sync = (p: number) => { cam.measure(); cam.apply(proxy.t); onProgress(p); };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        // a refresh (resize) sweeps progress through 0 and back: ignore those updates or the chat replays its fade-in
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => { if (!ScrollTrigger.isRefreshing) onProgress(s.progress); }, onRefresh: (s) => sync(s.progress) }
      });
      tl.to(proxy, { t: 1, duration: 0.65, ease: 'power2.inOut', onUpdate: () => cam.apply(proxy.t) }, 0.1)
        .to('[data-hero-copy]', { opacity: 0, x: -48, duration: 0.22 }, 0)
        .to('[data-cue]', { opacity: 0, duration: 0.06 }, 0)
        // foreground subject: the camera passes him, so he leaves the frame (moves outward, grows); he fades only once mostly out
        .to('[data-portrait-wrap]', { xPercent: 125, scale: 1.2, transformOrigin: '50% 100%', duration: 0.3, ease: 'power1.in' }, 0)
        .to('[data-portrait-wrap]', { opacity: 0, duration: 0.1 }, 0.2)
        .to('[data-scrim]', { opacity: 0, duration: 0.4 }, 0.05)
        .to('[data-shade]', { opacity: 0, duration: 0.6 }, 0.1)
        .to('[data-glow]', { opacity: 1, duration: 0.15 }, 0.6)
        .set({}, {}, 1);
      sync(tl.scrollTrigger?.progress ?? 0);
      return () => { root.classList.remove('cine'); staticState(); };
    });
  } catch {
    root.classList.remove('cine');
    staticState();
  }
}

const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const canObserve = 'IntersectionObserver' in window;

const mq = matchMedia(CINE_Q);
if (root.classList.contains('cine')) { onProgress(0); loadCine(); }
else { staticState(); mq.addEventListener('change', (e) => { if (e.matches) loadCine(); }); }

/* Scene entrances: once per visit, as each scene first enters view (CSS in noir.css, "Scene entrances"). */
if (motionOK && canObserve) {
  root.classList.add('rv');
  const rv = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); rv.unobserve(e.target); }
  }), { threshold: 0.15 });
  $$('[data-rv]').forEach((el) => rv.observe(el));
}

/* ---------- Phone menu (disclosure: button, Escape, outside click; links close it) ---------- */
const menuBtn = $('[data-menu-button]');
const menu = $('[data-menu]');
const setMenu = (open: boolean, refocus = false) => {
  menuBtn.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  if (!open && refocus) menuBtn.focus();
};
menuBtn.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false, true); });
document.addEventListener('click', (e) => { if (!menu.hidden && !(e.target as HTMLElement).closest('[data-menu], [data-menu-button]')) setMenu(false); });

/* ---------- Contact form: the live /contact/ logic (intent sets subject and field, validation on blur and send, "Sending…") ---------- */
const form = $<HTMLFormElement>('[data-form]');
const subject = $<HTMLInputElement>('[data-subject]', form);
const setSubject = () => {
  const v = (form.querySelector('input[name="intent"]:checked') as HTMLInputElement).value;
  subject.value = v === 'Project' ? 'Project enquiry (portfolio)' : 'Hiring enquiry (portfolio)';
};
form.addEventListener('change', setSubject);
const setIntent = (v: string) => { (form.querySelector(`input[value="${v}"]`) as HTMLInputElement).checked = true; setSubject(); };
if (new URLSearchParams(location.search).get('intent') === 'project') setIntent('Project'); else setSubject();
const checks: [string, (el: HTMLInputElement) => boolean][] = [
  ['f-name', (el) => el.value.trim().length > 0],
  ['f-email', (el) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())],
  ['f-msg', (el) => el.value.trim().length > 0]
];
const validate = (id: string, ok: (el: HTMLInputElement) => boolean) => {
  const el = document.getElementById(id) as HTMLInputElement;
  const valid = ok(el);
  el.setAttribute('aria-invalid', String(!valid));
  document.getElementById(id.replace('f-', 'e-'))!.hidden = valid;
  return valid;
};
checks.forEach(([id, ok]) => {
  const el = document.getElementById(id)!;
  el.addEventListener('blur', () => validate(id, ok));
  /* Clear a shown error as soon as the field becomes valid while typing. Clearing it only on blur moved the form up
     under the pointer between mousedown and mouseup on "Send note", so that click was lost (bug also on /contact/). */
  el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(id, ok); });
});
const send = $<HTMLButtonElement>('button[type="submit"]', form);
addEventListener('pageshow', (ev) => { if (ev.persisted) { send.textContent = 'Send note'; send.disabled = false; } });
form.addEventListener('submit', (e) => {
  const first = checks.map(([id, ok]) => validate(id, ok)).indexOf(false);
  if (first > -1) { e.preventDefault(); document.getElementById(checks[first][0])!.focus(); return; }
  send.textContent = 'Sending…'; send.disabled = true; // Formsubmit can be slow: show progress, block a duplicate send
});

/* =====================================================================================================
   Compact presentation ("Lit app": phones and tablets under 1200px). MOBILE-DEC-001..006.
   apple-design: native momentum (scroll-snap), press on pointer-down, sheet enters and leaves on one path.
   emil-design-eng / animate: transitions for repeated state, keyboard changes instant, exit faster than entry.
   better-accessibility: APG tabs for steppers and chapters, tabbed carousel, modal dialog with focus return.
   ===================================================================================================== */

/* System: one stage at a time. The connector fills to the stage, the packet travels there, that stage's messages arrive. */
function stageTo(i: number) {
  setLit(i + 1, false);
  bubbles.forEach((b) => b.classList.toggle('is-stage', Number(b.dataset.bubble) === i + 1));
  const k = i / (nodes.length - 1);
  rail.style.transform = `scaleX(${k})`;
  packet.style.transform = `translateX(${k * 100}%)`; // the packet spans the rail: no width read, no forced layout
  packet.style.opacity = '1';
}

/* Skills: a tool tile discloses where it was used (one open per category). */
$$('[data-tool-btn]').forEach((b) => b.addEventListener('click', () => {
  const li = b.closest('[data-tool]')!;
  const open = !li.classList.contains('is-open');
  li.parentElement!.querySelectorAll('[data-tool].is-open').forEach((o) => { o.classList.remove('is-open'); o.querySelector('[data-tool-btn]')!.setAttribute('aria-expanded', 'false'); });
  li.classList.toggle('is-open', open);
  b.setAttribute('aria-expanded', String(open));
}));

/* Process and About: a step/chapter navigator (APG tabs), only in the compact presentation; desktop and no-JS read the whole list. */
const bodyOf = (li: HTMLElement) => li.querySelector<HTMLElement>('.track__body, .path__body')!;
function stepper(bar: HTMLElement, panels: HTMLElement[], label: string) {
  const btns = $$('.stepper__b', bar);
  let cur = 0, on = false;
  const select = (i: number, h: How) => {
    cur = i;
    btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; b.classList.toggle('is-done', k < i); });
    panels.forEach((p, k) => p.classList.toggle('is-sel', k === i));
    if (h === 'pointer' && motionOK) { const p = panels[i]; p.classList.remove('is-anim'); void p.offsetWidth; p.classList.add('is-anim'); }
    if (h !== 'init' && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: btns[i].offsetLeft - (bar.clientWidth - btns[i].offsetWidth) / 2, behavior: h === 'pointer' && motionOK ? 'smooth' : ('instant' as ScrollBehavior) });
  };
  btns.forEach((b, i) => b.addEventListener('click', (e) => select(i, how(e))));
  bar.addEventListener('keydown', (e) => {
    const k = btns.indexOf(document.activeElement as HTMLElement);
    const n = btns.length;
    const next: Record<string, number> = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: n - 1 };
    if (k < 0 || !(e.key in next)) return;
    e.preventDefault();
    const j = (next[e.key] + n) % n;
    select(j, 'key'); btns[j].focus();
  });
  return {
    enable() {
      if (on) return; on = true;
      bar.hidden = false; bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', label);
      // an <li> can't be a tab panel: the panel role goes on the body inside each item; the list keeps its semantics
      btns.forEach((b, i) => { const body = bodyOf(panels[i]); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', body.id); body.setAttribute('role', 'tabpanel'); body.setAttribute('aria-labelledby', b.id); });
      select(cur, 'init');
    },
    disable() {
      if (!on) return; on = false;
      bar.hidden = true;
      panels.forEach((p) => { const body = bodyOf(p); body.removeAttribute('role'); body.removeAttribute('aria-labelledby'); p.classList.remove('is-sel', 'is-anim'); });
    }
  };
}
const procStepper = stepper($('[data-process-stepper]'), $$('.track__step'), 'Process steps');
const pathStepper = stepper($('[data-path-stepper]'), $$('.path__item'), 'Career chapters');

/* Work: the swipe stage (signature). Native scroll-snap carries the gesture; each frame maps every slide's distance from
   centre to its preview's perspective, its caption, the stage light and the background atmosphere, so they move as one. */
const exRail = $('[data-ex-rail]');
const arts = exPanels.map((p) => $('.ex__art', p));
const exCaps = exPanels.map((p) => $('.ex__cap', p));
const airs = $$('[data-air]');
let railOn = false, railRAF = 0, settleT = 0;
function railTo(i: number, smooth: boolean) {
  const s = exPanels[i];
  exRail.scrollTo({ left: s.offsetLeft - (exRail.clientWidth - s.offsetWidth) / 2, behavior: smooth && motionOK ? 'smooth' : ('instant' as ScrollBehavior) });
}
function railFrame() {
  railRAF = 0;
  const mid = exRail.scrollLeft + exRail.clientWidth / 2;
  let best = 0, bestD = Infinity;
  exPanels.forEach((s, k) => {
    const d = Math.max(-1.5, Math.min(1.5, (s.offsetLeft + s.offsetWidth / 2 - mid) / (s.offsetWidth + 14)));
    const a = Math.abs(d);
    if (a < bestD) { bestD = a; best = k; }
    const w = Math.max(0, 1 - a);
    lights[k].style.opacity = String(w);
    airs[k].style.opacity = String(w * 0.55);
    if (motionOK) {
      arts[k].style.transform = `perspective(1100px) translateX(${(-d * 6).toFixed(2)}%) rotateY(${(-d * 12).toFixed(2)}deg) scale(${(1 - Math.min(a, 1) * 0.08).toFixed(3)})`;
      exCaps[k].style.opacity = String(Math.max(0, 1 - a * 1.6));
      exCaps[k].style.transform = `translateX(${(d * 28).toFixed(1)}px)`;
    }
  });
  return best;
}
const settle = () => { const b = railFrame(); if (b !== ex.index()) ex.select(b, 'scroll'); };
const onRail = () => {
  if (!railRAF) railRAF = requestAnimationFrame(() => { railFrame(); });
  clearTimeout(settleT);
  settleT = window.setTimeout(settle, 120);
};
function railEnable() {
  if (railOn) return; railOn = true;
  exRail.addEventListener('scroll', onRail, { passive: true });
  exRail.addEventListener('scrollend', settle);
  ex.select(ex.index(), 'init');
  if (ex.index() !== 0) requestAnimationFrame(() => { railTo(ex.index(), false); railFrame(); }); // index 0 at scrollLeft 0 is already centred by CSS
}
function railDisable() {
  if (!railOn) return; railOn = false;
  exRail.removeEventListener('scroll', onRail);
  exRail.removeEventListener('scrollend', settle);
  [...arts, ...exCaps, ...lights, ...airs].forEach((el) => { el.style.transform = ''; el.style.opacity = ''; });
  ex.select(ex.index(), 'init');
}
addEventListener('resize', () => { if (railOn) { railTo(ex.index(), false); railFrame(); } });

/* Tab bar: the section in view is the current tab (the indicator slides; transitions, so rapid changes retarget). */
const tabLinks = $$('[data-tab]');
const tabInd = $('[data-tab-ind]');
const tabSections: [HTMLElement, number][] = [[hero, 0], [stage, 0], [$('#caps'), 2], [$('#work'), 1], [$('#process'), 1], [$('#about'), 0], [$('#work-with-me'), 3], [$('#contact'), 3]];
let tabCur = -1, tabRAF = 0;
function tabTrack() {
  tabRAF = 0;
  const line = innerHeight * 0.42;
  let t = tabCur < 0 ? 0 : tabCur;
  for (const [el, k] of tabSections) { const r = el.getBoundingClientRect(); if (r.top <= line && r.bottom > line) { t = k; break; } }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) t = 3;
  if (t === tabCur) return;
  tabCur = t;
  tabLinks.forEach((a, k) => (k === t ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
  tabInd.style.transform = `translateX(${t * 100}%)`;
  tabInd.classList.add('is-on');
}
addEventListener('scroll', () => { if (!tabRAF) tabRAF = requestAnimationFrame(tabTrack); }, { passive: true });
tabRAF = requestAnimationFrame(tabTrack);
/* Tab links: a smooth glide to the scene (instant under reduced motion), a real history entry, focus moved to the scene.
   Page-wide scroll-behavior stays off so keyboard focus scrolling is instant. */
tabLinks.forEach((a) => a.addEventListener('click', (e) => {
  const target = document.querySelector<HTMLElement>(a.getAttribute('href')!);
  if (!target) return;
  e.preventDefault();
  if (location.hash !== a.hash) history.pushState(null, '', a.hash);
  target.scrollIntoView({ behavior: motionOK ? 'smooth' : ('instant' as ScrollBehavior), block: 'start' });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}));
/* 2.4.11: browsers don't always honour scroll-padding when focus lands on a control that is already partly visible,
   so a focused control that would sit under the floating bar is lifted just above it (instant: keyboard moves are instant). */
const tabbar = $('[data-tabbar]');
document.addEventListener('focusin', (e) => {
  const el = e.target as HTMLElement;
  if (!el || tabbar.contains(el) || !tabbar.getClientRects().length || getComputedStyle(tabbar).visibility === 'hidden' || el.closest('dialog')) return;
  requestAnimationFrame(() => { // after the browser's own focus scroll
    const r = el.getBoundingClientRect(), t = tabbar.getBoundingClientRect();
    if (r.bottom > t.top - 8 && r.top < t.bottom) scrollBy({ top: r.bottom - (t.top - 16), behavior: 'instant' as ScrollBehavior });
  });
});

/* The virtual keyboard: the bar steps aside while a text field has focus, so it never covers what is being typed. */
const typingField = (el: Element | null) => !!el && (el as HTMLElement).matches?.('input:not([type="radio"]):not([type="checkbox"]):not([type="hidden"]), textarea');
document.addEventListener('focusin', (e) => { if (typingField(e.target as Element)) root.classList.add('typing'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!typingField(document.activeElement)) root.classList.remove('typing'); }, 60));

/* Contact: quick actions first; "Write a note" opens the existing form in a sheet (modal <dialog>, #write in history). */
const sheet = $<HTMLDialogElement>('[data-sheet]');
const sheetBody = $('[data-sheet-body]');
const formHome = $('[data-form-home]');
let sheetTrigger: HTMLElement | null = null;
function placeForm() {
  if (isCompact()) { if (form.parentElement !== sheetBody) sheetBody.append(form); return; }
  if (sheet.open) sheet.close();
  if (form.parentElement !== formHome) formHome.append(form);
}
function openSheet(intent?: string, fromHistory = false) {
  placeForm();
  if (intent) setIntent(intent);
  if (!sheet.open) {
    sheetTrigger = document.activeElement as HTMLElement | null;
    sheet.classList.remove('is-closing');
    sheet.showModal();
    root.classList.add('sheet-open');
  }
  if (!fromHistory && location.hash !== '#write') history.pushState({ sheet: 1 }, '', '#write');
}
function closeSheet() {
  if (!sheet.open || sheet.classList.contains('is-closing')) return;
  sheet.classList.add('is-closing'); // exit faster than entry: 220ms (150ms fade under reduced motion)
  setTimeout(() => sheet.close(), motionOK ? 220 : 150);
}
sheet.addEventListener('close', () => {
  sheet.classList.remove('is-closing');
  root.classList.remove('sheet-open', 'typing');
  sheetTrigger?.focus(); sheetTrigger = null;
  if (location.hash === '#write') history.back();
});
sheet.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });
$('[data-sheet-close]').addEventListener('click', closeSheet);
sheet.addEventListener('click', (e) => {
  if (e.target !== sheet) return;
  const r = sheet.getBoundingClientRect();
  if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right) closeSheet(); // a tap on the dimmed page
});
addEventListener('popstate', () => {
  if (location.hash === '#write') { if (isCompact()) openSheet(undefined, true); }
  else if (sheet.open) closeSheet();
});
$('[data-write]').addEventListener('click', () => openSheet());
$$('a[data-intent]').forEach((a) => a.addEventListener('click', (e) => {
  if (isCompact()) { e.preventDefault(); openSheet(a.dataset.intent); } else setIntent(a.dataset.intent!);
}));
if (window.visualViewport) {
  const vv = window.visualViewport;
  const fit = () => sheet.style.setProperty('--vvh', `${vv.height}px`);
  vv.addEventListener('resize', fit); fit();
}

/* Switching presentations (rotation, resizing): each part sets itself up or tears itself down. */
function applyMode() {
  placeForm();
  $('[data-ex-tabs]').setAttribute('aria-orientation', isCompact() ? 'horizontal' : 'vertical');
  if (isCompact()) {
    procStepper.enable(); pathStepper.enable(); railEnable();
    const i = picked >= 0 ? picked : 0;
    show(i); stageTo(i);
  } else {
    procStepper.disable(); pathStepper.disable(); railDisable();
    bubbles.forEach((b) => b.classList.remove('is-stage'));
    if (!root.classList.contains('cine')) staticState();
  }
}
compactMQ.addEventListener('change', applyMode);
applyMode();
if (isCompact() && location.hash === '#write') openSheet(undefined, true);
