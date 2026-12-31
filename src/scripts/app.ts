// Author: Ahmad Shaukat
// Client behaviour for the whole site. Each feature looks for its own markup and returns if it
// is absent, and every page stays usable with this script blocked: content, navigation and the
// evidence trail all work without it.
import { evaluate, type Scenario } from '../lib/signin';
import { renderResult, summarise } from '../lib/signin-render';

const qs = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Run a handler at most once per animation frame. */
const perFrame = (fn: () => void) => {
  let queued = false;
  return () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      fn();
    });
  };
};

function initHeader() {
  const header = qs('[data-header]');
  if (!header) return;
  const update = perFrame(() => header.toggleAttribute('data-scrolled', window.scrollY > 8));
  update();
  window.addEventListener('scroll', update, { passive: true });
}


function initMorph() {
  const hn = qs('[data-morph]');
  if (!hn) return;
  const HOLD = 1800;
  const FLIP = 750;
  let state: 'handle' | 'name' = 'handle';
  let hovering = false;
  let visible = true;
  let timer = 0;

  const measure = () => {
    hn.setAttribute('data-measuring', '');
    const size = parseFloat(getComputedStyle(hn).fontSize) || 16;
    for (const slot of qsa('.fl', hn)) {
      const a = qs('.fl-a', slot)?.getBoundingClientRect().width ?? 0;
      const b = qs('.fl-b', slot)?.getBoundingClientRect().width ?? 0;
      slot.style.setProperty('--wa', `${(a / size).toFixed(4)}em`);
      slot.style.setProperty('--wb', `${(b / size).toFixed(4)}em`);
    }
    const who = qs('.hn-who > span', hn)?.getBoundingClientRect().width ?? 0;
    hn.style.setProperty('--who-w', `${(who / size).toFixed(4)}em`);
    hn.removeAttribute('data-measuring');
    void hn.offsetWidth;
    hn.setAttribute('data-ready', '');
  };

  const flip = () => {
    state = state === 'handle' ? 'name' : 'handle';
    hn.dataset.state = state;
  };

  const schedule = () => {
    window.clearTimeout(timer);
    // With reduced motion the changing letters fade. Nothing slides.
    const calm = reducedMotion();
    timer = window.setTimeout(
      () => {
        if (!hovering && visible && !document.hidden) {
          if (calm) {
            hn.setAttribute('data-fading', '');
            window.setTimeout(() => {
              flip();
              // Two frames, so the new letter widths are in place before anything shows.
              requestAnimationFrame(() => requestAnimationFrame(() => hn.removeAttribute('data-fading')));
            }, 340);
          } else flip();
        }
        schedule();
      },
      calm ? 3400 : HOLD + FLIP,
    );
  };

  hn.addEventListener('click', () => {
    flip();
    schedule();
  });
  hn.addEventListener('pointerenter', () => (hovering = true));
  hn.addEventListener('pointerleave', () => (hovering = false));
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(hn);

  const start = () => {
    measure();
    schedule();
  };
  if (document.fonts?.ready) document.fonts.ready.then(start, start);
  else start();
}




/* The sky behind the lighthouse moves on its own, so it needs a way to stop. The choice is remembered in this browser.
   With reduced motion it holds still until someone presses the button. */
function initSky() {
  const hero = qs('.hero:has(.sky)');
  const box = hero && qs('[data-sky-btns]', hero);
  if (!hero || !box) return;
  const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-sky-do]')];
  let state: string | null = null;
  try {
    state = localStorage.getItem('sky');
  } catch {
    /* storage can be blocked */
  }
  if (state !== 'on' && state !== 'off') state = reducedMotion() ? 'gentle' : 'on';
  const show = () => {
    hero.dataset.sky = state!;
    for (const b of buttons) b.hidden = b.dataset.skyDo === state;
  };
  box.hidden = false;
  show();
  for (const b of buttons)
    b.addEventListener('click', () => {
      state = b.dataset.skyDo!;
      try {
        localStorage.setItem('sky', state);
      } catch {
        /* the choice then lasts until the page closes */
      }
      show();
      buttons.find((x) => !x.hidden)?.focus();
    });
  new IntersectionObserver(([entry]) => hero.toggleAttribute('data-away', !entry.isIntersecting)).observe(hero);
}

function initSim() {
  const sim = qs('[data-sim]');
  const out = sim && qs('[data-sim-out]', sim);
  const live = sim && qs('[data-sim-live]', sim);
  if (!sim || !out) return;
  const value = (name: string) => qs<HTMLInputElement>(`input[name="sim-${name}"]:checked`, sim)?.value ?? '';

  sim.addEventListener('change', () => {
    const scenario = {
      person: value('person'),
      place: value('place'),
      device: value('device'),
      app: value('app'),
      risk: value('risk'),
      mode: value('mode'),
    } as Scenario;
    const keepOpen = qs<HTMLDetailsElement>('details', out)?.open ?? false;
    const result = evaluate(scenario);
    out.innerHTML = renderResult(result);
    if (keepOpen) qs<HTMLDetailsElement>('details', out)?.setAttribute('open', '');
    if (live) live.textContent = summarise(result);
  });
}

function initAccess() {
  const root = qs('[data-access]');
  const out = root && qs('[data-access-out]', root);
  if (!root || !out) return;
  const [q, v, why] = Array.from(out.children) as HTMLElement[];
  const show = (btn: HTMLButtonElement) => {
    for (const b of qsa('button[aria-pressed="true"]', root)) b.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-pressed', 'true');
    const d = btn.dataset;
    q.textContent = d.q ?? '';
    const layer = document.createElement('span');
    layer.textContent = `Decided by: ${d.layer}`;
    v.replaceChildren(d.v ?? '', layer);
    why.textContent = d.why ?? '';
    out.dataset.v = d.v;
  };
  root.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('button[data-v]');
    if (btn) show(btn);
  });
  // Changing the action keeps the same identity and environment selected.
  root.addEventListener('change', (e) => {
    const act = (e.target as HTMLInputElement).value;
    const now = qs<HTMLButtonElement>('button[aria-pressed="true"]', root);
    const next = qsa<HTMLButtonElement>(`[data-act="${act}"] button`, root).find(
      (b) => b.dataset.who === now?.dataset.who && b.dataset.env === now?.dataset.env,
    );
    if (next) show(next);
  });
}

function initCheck() {
  const root = qs('[data-check]');
  const out = root && qs('[data-check-out]', root);
  if (!root || !out) return;
  // Each audit has its own list of questions. Only the chosen one is counted.
  const chosen = () => qs<HTMLInputElement>('.chk-audit input:checked', root)?.value ?? 'any';
  const rows = () => qsa(`[data-set="${chosen()}"] > li`, root);
  const count = qs('[data-n]', out)!;
  const say = qs('[data-say]', out)!;
  const gapsBox = qs('[data-gaps]', out)!;
  const list = qs('ol', gapsBox)!;
  const copy = qs<HTMLButtonElement>('[data-copy-gaps]', out)!;
  const words: Record<string, string> = { no: 'No', maybe: 'Not sure' };
  const intro = say.textContent ?? '';

  const read = () =>
    rows().map((li) => ({
      name: li.dataset.name ?? '',
      first: li.dataset.first ?? '',
      file: li.dataset.file ?? '',
      answer: qs<HTMLInputElement>('input:checked', li)?.value ?? '',
    }));

  const verdict = (yes: number, left: number, total: number) => {
    if (left === total) return intro;
    if (left) return `${left} ${left === 1 ? 'question' : 'questions'} left. "Not sure" counts as a gap, because an auditor will ask you to show it.`;
    if (yes === total) return 'All eight are covered. Now ask someone to open the evidence for each one. If a file takes more than five minutes to find, treat it as a gap.';
    if (yes >= 5) return 'You have most of what they look for first. Close the gaps below before the date.';
    if (yes >= 2) return "That's fixable. The list below is in the order I'd fix it, so you can start at the top and ignore the rest for now.";
    return "Don't book the audit yet. Do the first item this week and leave the rest alone until it's finished.";
  };

  const update = () => {
    const all = read();
    const yes = all.filter((r) => r.answer === 'yes').length;
    const left = all.filter((r) => !r.answer).length;
    const gaps = all.filter((r) => r.answer in words);
    count.textContent = `${yes} of ${all.length}`;
    say.textContent = verdict(yes, left, all.length);
    gapsBox.hidden = gaps.length === 0;
    list.replaceChildren(
      ...gaps.map((g) => {
        const li = document.createElement('li');
        li.textContent = g.name;
        return li;
      }),
    );
  };

  copy.addEventListener('click', async () => {
    const gaps = read().filter((r) => r.answer in words);
    const audit = qs('.chk-audit input:checked + span', root)?.textContent ?? '';
    const text = [
      `Audit check from ${root.dataset.source}`,
      `Audit: ${audit}`,
      `Covered: ${count.textContent}`,
      'Gaps, in the order to fix them:',
      ...gaps.map((g, i) => `${i + 1}. ${g.name} (${words[g.answer]}). ${g.first} Evidence: ${g.file}.`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy failed';
    }
    window.setTimeout(() => (copy.textContent = 'Copy the list'), 1800);
  });

  // On the check page the address names the audit, so /check/#pci opens the PCI DSS questions.
  const linked = location.pathname.startsWith('/check/');
  const open = () => {
    const pick = linked && qsa<HTMLInputElement>('.chk-audit input', root).find((i) => i.value === location.hash.slice(1));
    if (pick) pick.checked = true;
  };
  root.addEventListener('change', (e) => {
    if (linked && (e.target as HTMLElement).closest('.chk-audit')) history.replaceState(null, '', `#${chosen()}`);
    update();
  });
  window.addEventListener('hashchange', () => (open(), update()));
  open();
  update();

  // The audit picked on the first screen is the one the questions further down open with.
  qsa<HTMLInputElement>('.hero [name="audit"]').forEach((input) =>
    input.addEventListener('change', () => {
      const same = qsa<HTMLInputElement>('.chk-audit input', root).find((i) => i.value === input.value);
      if (same) same.checked = true;
      update();
    }),
  );
}

function initPrint() {
  const btn = qs<HTMLButtonElement>('[data-print]');
  if (!btn) return;
  btn.hidden = false;
  btn.addEventListener('click', () => window.print());
}

function initPalette() {
  const dialog = qs<HTMLDialogElement>('[data-palette]');
  const openBtn = qs<HTMLButtonElement>('[data-palette-open]');
  if (!dialog || !openBtn || typeof dialog.showModal !== 'function') return;
  const input = qs<HTMLInputElement>('[data-palette-input]', dialog);
  const empty = qs('[data-palette-empty]', dialog);
  const items = qsa<HTMLAnchorElement>('[data-palette-item]', dialog);
  if (!input || !empty) return;

  if (/Mac|iPhone|iPad/.test(navigator.platform)) {
    const kbd = qs('[data-palette-kbd]', openBtn);
    if (kbd) kbd.textContent = '⌘ K';
  }
  openBtn.hidden = false;

  let shown = items;
  let active = 0;

  const paint = () => {
    for (const a of items) a.removeAttribute('data-active');
    const current = shown[active];
    if (current) {
      current.setAttribute('data-active', '');
      current.setAttribute('aria-selected', 'true');
      current.scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', current.id);
    } else input.removeAttribute('aria-activedescendant');
    for (const a of items) if (a !== current) a.removeAttribute('aria-selected');
  };

  const filter = () => {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    shown = [];
    for (const a of items) {
      const text = a.dataset.text ?? '';
      const match = terms.every((t) => text.includes(t));
      (a.parentElement as HTMLElement).hidden = !match;
      if (match) shown.push(a);
    }
    empty.hidden = shown.length > 0;
    active = 0;
    paint();
  };

  const open = () => {
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  };

  const typing = (t: EventTarget | null) =>
    t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

  openBtn.addEventListener('click', open);
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    } else if (e.key === '/' && !dialog.open && !typing(e.target)) {
      e.preventDefault();
      open();
    }
  });
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      active = Math.min(active + 1, shown.length - 1);
      paint();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = Math.max(active - 1, 0);
      paint();
    } else if (e.key === 'Enter' && shown[active]) {
      e.preventDefault();
      window.location.href = shown[active].href;
    }
  });
  for (const a of items) {
    a.addEventListener('pointermove', () => {
      const i = shown.indexOf(a);
      if (i >= 0 && i !== active) {
        active = i;
        paint();
      }
    });
  }
  // A click on the backdrop lands on the dialog element itself.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}


function initReading() {
  const bar = qs('[data-read-progress]');
  const article = qs('.prose');
  if (bar && article) {
    const update = perFrame(() => {
      const r = article.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight * 0.55);
      const p = Math.min(1, Math.max(0, -r.top / span));
      bar.style.setProperty('--p', p.toFixed(4));
    });
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  const links = qsa<HTMLAnchorElement>('[data-toc] a');
  if (!links.length) return;
  const byHeading = new Map<HTMLElement, HTMLAnchorElement[]>();
  for (const a of links) {
    const heading = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!heading) continue;
    byHeading.set(heading, [...(byHeading.get(heading) ?? []), a]);
  }
  const headings = [...byHeading.keys()];
  const spy = perFrame(() => {
    let current = headings[0];
    for (const h of headings) if (h.getBoundingClientRect().top < 150) current = h;
    for (const a of links) a.removeAttribute('aria-current');
    for (const a of byHeading.get(current) ?? []) a.setAttribute('aria-current', 'true');
  });
  spy();
  window.addEventListener('scroll', spy, { passive: true });
}

function initCopy() {
  for (const pre of qsa('.prose pre')) {
    const wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.parentNode?.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy this code');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent ?? '');
        btn.textContent = 'Copied';
        btn.setAttribute('data-done', '');
      } catch {
        // Clipboard refused: select the code so Ctrl+C works.
        const range = document.createRange();
        range.selectNodeContents(pre);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        btn.textContent = 'Selected';
      }
      window.setTimeout(() => {
        btn.textContent = 'Copy';
        btn.removeAttribute('data-done');
      }, 1800);
    });
    wrap.appendChild(btn);
  }
}

initHeader();
initMorph();
initSky();
initSim();
initAccess();
initCheck();
initPrint();
initPalette();
initReading();
initCopy();
