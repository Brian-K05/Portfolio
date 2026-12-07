/**
 * PORTFOLIO-007 shared behaviour for every Cinematic Noir page (homepage and interior pages, Gate E).
 * - Phone menu (disclosure: button, Escape, outside click; links close it).
 * - Tab bar: steps aside while a text field has focus (virtual keyboard); a focused control is never left under it (2.4.11).
 * - Contact form: the live /contact/ logic (intent sets subject and field, ?intent=project, ?sent=1, validation on blur and
 *   on input once shown, focus to the first error, "Sending…" blocks a duplicate send).
 * - Flow steps (interior pages with a flow screen and no camera stage): a chosen step shows its detail and its messages.
 * Every part is optional: it does nothing on a page without its elements.
 */
const root = document.documentElement;
const q = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const qa = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

/* ---------- Phone menu ---------- */
const menuBtn = q('[data-menu-button]');
const menu = q('[data-menu]');
if (menuBtn && menu) {
  const setMenu = (open: boolean, refocus = false) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    if (!open && refocus) menuBtn.focus();
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false, true); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !(e.target as HTMLElement).closest('[data-menu], [data-menu-button]')) setMenu(false); });
}

/* ---------- Input modality: keyboard-started state changes are instant (motion-interaction rule 5; review-animations
   standard 2). html.kbd is set by any key and cleared by the next pointer press; CSS drops the transitions under it. */
document.addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) root.classList.add('kbd'); }, true);
document.addEventListener('pointerdown', () => root.classList.remove('kbd'), true);

/* ---------- Tab bar: virtual keyboard and focus ---------- */
const typingField = (el: Element | null) => !!el && (el as HTMLElement).matches?.('input:not([type="radio"]):not([type="checkbox"]):not([type="hidden"]), textarea');
document.addEventListener('focusin', (e) => { if (typingField(e.target as Element)) root.classList.add('typing'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!typingField(document.activeElement)) root.classList.remove('typing'); }, 60));
const tabbar = q('[data-tabbar]');
if (tabbar) {
  /* browsers don't always honour scroll-padding when focus lands on a control that is already partly visible */
  document.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement;
    if (!el || tabbar.contains(el) || !tabbar.getClientRects().length || getComputedStyle(tabbar).visibility === 'hidden' || el.closest('dialog')) return;
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect(), t = tabbar.getBoundingClientRect();
      if (r.bottom > t.top - 8 && r.top < t.bottom) scrollBy({ top: r.bottom - (t.top - 16), behavior: 'instant' as ScrollBehavior });
    });
  });
}

/* ---------- Contact form ---------- */
const form = q<HTMLFormElement>('[data-form]');
const noop = () => {};
export let setIntent: (v: string) => void = noop;
if (form) {
  const subject = q<HTMLInputElement>('[data-subject]', form)!;
  const setSubject = () => {
    const v = (form.querySelector('input[name="intent"]:checked') as HTMLInputElement).value;
    subject.value = v === 'Project' ? 'Project enquiry (portfolio)' : 'Hiring enquiry (portfolio)';
  };
  form.addEventListener('change', setSubject);
  setIntent = (v: string) => { (form.querySelector(`input[value="${v}"]`) as HTMLInputElement).checked = true; setSubject(); };
  const params = new URLSearchParams(location.search);
  if (params.get('intent') === 'project') setIntent('Project'); else setSubject();
  const sent = q('[data-sent]');
  if (sent && params.get('sent') === '1') sent.hidden = false;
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
    /* clear a shown error while typing, so nothing moves under the pointer on "Send note" (the PORTFOLIO-007 fix) */
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(id, ok); });
  });
  const send = q<HTMLButtonElement>('button[type="submit"]', form)!;
  addEventListener('pageshow', (ev) => { if (ev.persisted) { send.textContent = 'Send note'; send.disabled = false; } });
  form.addEventListener('submit', (e) => {
    const first = checks.map(([id, ok]) => validate(id, ok)).indexOf(false);
    if (first > -1) { e.preventDefault(); document.getElementById(checks[first][0])!.focus(); return; }
    send.textContent = 'Sending…'; send.disabled = true;
  });
}

/* ---------- Flow steps on interior pages (the homepage drives its own with the camera) ---------- */
const screen = q('[data-screen]');
if (screen && !q('[data-stage]')) {
  const nodes = qa('[data-node]', screen), items = qa('[data-detail-item]', screen), bubbles = qa('[data-bubble]', screen);
  const fill = q('[data-rail]', screen), packet = q('[data-packet]', screen);
  const show = (i: number) => {
    nodes.forEach((n, k) => { n.setAttribute('aria-pressed', String(k === i)); n.classList.toggle('is-on', k <= i); });
    items.forEach((d, k) => d.classList.toggle('is-sel', k === i));
    bubbles.forEach((b) => b.classList.toggle('is-stage', Number(b.dataset.bubble) === i + 1));
    const k = i / Math.max(1, nodes.length - 1);
    if (fill) fill.style.transform = `scaleX(${k})`;
    if (packet) { packet.style.transform = `translateX(${k * 100}%)`; packet.style.opacity = '1'; }
  };
  nodes.forEach((n, i) => n.addEventListener('click', () => show(i)));
  show(0);
}

/* ---------- Entrances on interior pages (the homepage runs its own in noir.ts) ----------
   motion-interaction: once per visit, only as a section first comes into view; reduced motion and no-JS get the static
   page (CSS in noir-pages.css, "Motion"). A keyboard user who tabs into a waiting section reveals it at once. */
if (!document.body.classList.contains('is-home') && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const waiting = qa('[data-rv]');
  if (waiting.length) {
    document.documentElement.classList.add('rv');
    const reveal = (el: Element) => { el.classList.add('is-in'); io.unobserve(el); };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) reveal(e.target); }), { rootMargin: '0px 0px -8% 0px' });
    waiting.forEach((el) => io.observe(el));
    document.addEventListener('focusin', (e) => { const t = (e.target as Element).closest?.('[data-rv]:not(.is-in)'); if (t) reveal(t); });
  }
}
