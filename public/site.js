// sarmedrizvi.com motion: the hero console's timed replay, the card loops, the scorecard and the article TOC.
// Without this file (or with reduced motion) every piece shows its finished frame.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- hero console: three real replays, one after another, about 30 s a lap ---------- */
const PAUSE_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4v8M10.5 4v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const PLAY_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor"/></svg>';

function initConsole(cx) {
  const scenes = [...cx.querySelectorAll('.cx-scene')];
  const rows = [...cx.querySelectorAll('.cx-row')];
  const btn = cx.querySelector('[data-loop-toggle]');
  if (!scenes.length) return;
  let paused = false, visible = true, token = 0;

  const waitPlay = async ms => {
    const t = token;
    let left = ms;
    while (left > 0) {
      await sleep(100);
      if (t !== token) throw 0;
      if (!paused && visible && !document.hidden) left -= 100;
    }
  };
  const show = i => {
    scenes.forEach((s, j) => { s.hidden = j !== i; });
    const ch = scenes[i].dataset.cx;
    rows.forEach(r => r.classList.toggle('is-on', r.dataset.row === ch));
  };

  async function run() {
    cx.classList.add('is-playing');
    for (;;) {
      for (let i = 0; i < scenes.length; i++) {
        const steps = [...scenes[i].querySelectorAll('[data-step]')];
        steps.forEach(s => s.classList.remove('is-in'));
        show(i);
        await waitPlay(500);
        const msgs = steps.filter(s => s.closest('.cx-msgs'));
        const acts = steps.filter(s => !s.closest('.cx-msgs'));
        // interleave: each message, then the action it triggered
        const per = Math.ceil(acts.length / Math.max(msgs.length, 1));
        let a = 0;
        for (const m of msgs) {
          m.classList.add('is-in');
          await waitPlay(m.classList.contains('cx-msg--ai') ? 1300 : 1000);
          for (let k = 0; k < per && a < acts.length - 1; k++, a++) { acts[a].classList.add('is-in'); await waitPlay(450); }
        }
        while (a < acts.length) { acts[a++].classList.add('is-in'); await waitPlay(550); }
        await waitPlay(2600);
      }
    }
  }

  const setPaused = p => {
    paused = p;
    cx.classList.toggle('is-paused', p);
    btn.innerHTML = p ? PLAY_ICON : PAUSE_ICON;
    btn.setAttribute('aria-label', p ? 'Play the console' : 'Pause the console');
  };
  btn?.addEventListener('click', () => setPaused(!paused));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.15 }).observe(cx);
  run().catch(() => {});
}

/* ---------- card loops: the first card in a section plays on a cycle, the others replay on hover ---------- */
function playOnce(el) {
  if (el._busy) return el._busy;
  const steps = [...el.querySelectorAll('[data-step]')];
  const pipe = el.classList.contains('fx-pipe');
  el._busy = (async () => {
    el.classList.add('is-playing');
    steps.forEach(s => s.classList.remove('is-in'));
    if (pipe) { el.classList.add('is-reset'); await sleep(50); }
    await sleep(350);
    if (pipe) { el.classList.remove('is-reset'); await sleep(900); }
    for (const s of steps) { s.classList.add('is-in'); await sleep(Math.min(500, 2000 / steps.length)); }
    el._busy = null;
  })();
  return el._busy;
}

function initLoops() {
  const loops = [...document.querySelectorAll('[data-loop]')];
  const auto = new Set();
  document.querySelectorAll('[data-loop-group]').forEach(g => { const f = g.querySelector('[data-loop]'); if (f) auto.add(f); });
  loops.forEach(el => {
    const card = el.closest('.card') || el;
    const replay = () => playOnce(el);
    card.addEventListener('pointerenter', replay);
    card.addEventListener('focusin', replay);
  });
  // a fixed 4 s clock from page load, never started by scrolling; laps off screen are skipped
  auto.forEach(el => {
    let on = false;
    new IntersectionObserver(([e]) => { on = e.isIntersecting; }, { threshold: 0 }).observe(el);
    setInterval(() => { if (on && !document.hidden) playOnce(el); }, 4000);
  });
}

/* ---------- AI readiness scorecard ---------- */
const PICKS = {
  calls: ['An AI voice agent that answers and books every call', '/services/ai-voice-agents/'],
  speed: ['A speed-to-lead agent that texts new leads within a minute', '/services/sms-whatsapp-dm-agents/'],
  follow: ['Automated follow-up for no-shows and cold leads', '/services/ai-lead-generation/'],
  crm: ['CRM automation that logs every call, email and form', '/services/crm-workflow-automation/'],
  faq: ['A website and support agent trained on your own answers', '/services/custom-ai-agents-chatbots/'],
  social: ['A WhatsApp, Instagram and Facebook DM agent', '/services/sms-whatsapp-dm-agents/'],
  reports: ['An internal tool that builds your reports for you', '/services/ai-internal-tools/'],
};
const ORDER = ['calls', 'speed', 'follow', 'crm', 'faq', 'social', 'reports'];

function initScorecard(form) {
  const out = document.querySelector('.sc-result');
  if (!out) return;
  const score = out.querySelector('[data-sc-score]');
  const bar = out.querySelector('[data-sc-bar]');
  const count = out.querySelector('[data-sc-count]');
  const picks = out.querySelector('[data-sc-picks]');
  const total = form.querySelectorAll('fieldset').length;
  const update = () => {
    const data = new FormData(form);
    let yes = 0, answered = 0;
    for (const [, v] of data) { answered++; if (v === '1') yes++; }
    score.textContent = yes;
    bar.style.width = `${(yes / total) * 100}%`;
    const top = ORDER.filter(k => data.get(k) === '1').slice(0, 3);
    picks.innerHTML = top.map(k => `<li><a href="${PICKS[k][1]}">${PICKS[k][0]}</a></li>`).join('');
    if (answered < total) count.textContent = `${answered} of ${total} answered.${top.length ? ' Your first automations so far:' : ''}`;
    else if (!top.length) count.textContent = 'No urgent gaps. Book a call and we will look for the less obvious ones.';
    else count.textContent = yes >= 6 ? 'Strong fit. Start with the first one below:' : 'A good place to start:';
  };
  form.addEventListener('change', update);
}

/* ---------- article TOC: mark the section being read ---------- */
function initTocSafe(toc) {
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const heads = links.map(a => document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))));
  let raf = 0;
  const mark = () => {
    raf = 0;
    const line = innerHeight * 0.3;
    let on = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < line) on = i; });
    links.forEach((a, i) => a.classList.toggle('is-on', i === on));
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(mark); }, { passive: true });
  mark();
}

const smallScreen = matchMedia('(max-width: 639px)').matches;
if (!reduce) {
  document.querySelectorAll('[data-console]').forEach(initConsole);
  if (!smallScreen) initLoops();
}
document.querySelectorAll('[data-scorecard]').forEach(initScorecard);
document.querySelectorAll('.art-toc').forEach(initTocSafe);

/* =====================================================================
   Motion layer v2
   ===================================================================== */
const motion = document.documentElement.classList.contains('sx');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// wrap every word of an element's text in <span class="w"><span>word</span></span>, keeping child elements
function splitWords(el, start = 0) {
  let i = start;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = p; inner.style.setProperty('--i', i++);
          w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.classList.contains('hx-rot')) {
        const w = document.createElement('span'); w.className = 'w';
        const inner = document.createElement('span'); inner.style.setProperty('--i', i++);
        n.replaceWith(w); inner.append(n); w.append(inner);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  return i;
}

function initHero(hero) {
  const h1 = hero.querySelector('[data-split]');
  const nav = document.querySelector('header.nav');
  // nav turns dark while the hero sits under it
  if (nav) {
    const io = new IntersectionObserver(([e]) => nav.classList.toggle('nav--tone', e.isIntersecting), { rootMargin: `-${nav.offsetHeight}px 0px -100% 0px` });
    io.observe(hero);
  }
  if (!motion) return;
  if (h1) splitWords(h1);
  // the rotating word
  const rot = hero.querySelector('[data-rotate]');
  if (rot) {
    const words = JSON.parse(rot.dataset.rotate);
    const w = rot.querySelector('.hx-rot__w');
    let k = words.indexOf(w.textContent); if (k < 0) k = words.length - 1;
    const swap = () => {
      if (document.hidden) return;
      w.classList.remove('is-in'); w.classList.add('is-out');
      rot.classList.remove('is-swap');
      setTimeout(() => {
        k = (k + 1) % words.length; w.textContent = words[k];
        w.classList.remove('is-out'); void w.offsetWidth; w.classList.add('is-in');
        void rot.offsetWidth; rot.classList.add('is-swap');
      }, 480);
    };
    setTimeout(() => { swap(); setInterval(swap, 2600); }, 1400);
  }
  // pointer spotlight on the dot grid
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
  // the console stage: tilted back at the top, flat once scrolled into reading position
  const stage = hero.querySelector('[data-tilt] .hx-stage__inner');
  if (stage) {
    const phone = matchMedia('(max-width: 639px)').matches;
    const max = phone ? 10 : 22;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const top = stage.getBoundingClientRect().top;
      const p = clamp(1 - (top - innerHeight * 0.18) / (innerHeight * 0.55), 0, 1);
      stage.style.setProperty('--tilt', `${(max * (1 - p)).toFixed(2)}deg`);
      stage.style.setProperty('--scale', (0.9 + 0.1 * p).toFixed(3));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener('resize', tick);
    tick();
  }
}

function initMarquee() {
  document.querySelectorAll('[data-marquee] .mq__row').forEach(row => {
    [...row.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); row.append(c); });
  });
}

function initBand() {
  const band = document.querySelector('.band');
  if (!band || !motion) return;
  const spans = [...band.querySelectorAll('[data-drift]')];
  let raf = 0;
  const tick = () => {
    raf = 0;
    const r = band.getBoundingClientRect();
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    spans.forEach(s => s.style.setProperty('--x', `${(+s.dataset.drift) * (p - 0.5) * 40}vw`));
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  tick();
}

function initCounts() {
  const els = [...document.querySelectorAll('[data-count]')];
  if (!els.length || !motion) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, m = el.dataset.count.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    const end = +m[2], t0 = performance.now(), dur = 1600;
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1), ease = 1 - Math.pow(1 - p, 4);
      el.textContent = `${m[1]}${Math.round(end * ease)}${m[3]}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

function initReveals() {
  if (!motion) return;
  const below = el => el.getBoundingClientRect().top > innerHeight * 0.92;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  const skip = el => el.closest('.hx, .mq, #process, .nav, .cx');
  document.querySelectorAll('main h2, main .hero--inner h1, main .hero--svc h1, main .hero--article h1').forEach(h => {
    if (skip(h) || !below(h)) return;
    splitWords(h); h.classList.add('rv-h'); io.observe(h);
  });
  const groups = ['.grid', '.faq', '.rows', '.figures', '.checks', '.logo-wall', '.sc-list', '.prose'];
  const items = 'main .card, main .faq__item, main .rows > li, main .figures > div, main .quote, main .what-item, main .art-card, main .section-head > p, main .t-lead, main .btn-row, main .fit-row > *, main .case-facts, main .sc-q, main .fx-ir, main .tool-row, main .ir-list li';
  document.querySelectorAll(items).forEach(el => {
    if (skip(el) || !below(el) || el.closest('.rv')) return;
    const g = el.parentElement;
    const i = [...g.children].indexOf(el);
    el.style.setProperty('--i', Math.min(i, 8));
    el.classList.add('rv'); io.observe(el);
  });
  document.querySelectorAll('main .agents__photo, main .about__photo, main .frame--photo').forEach(el => {
    if (skip(el) || !below(el)) return;
    el.classList.add('rv-img'); io.observe(el);
  });
}

function initGlow() {
  document.querySelectorAll('.fx-panel, .case-card, .svc-card').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

function initMagnet() {
  if (!motion || matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('[data-magnet]').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

document.querySelectorAll('[data-hero]').forEach(initHero);
initMarquee();
initBand();
initCounts();
initReveals();
initGlow();
initMagnet();

// the lead quote: its words go from faint to ink as the quote scrolls up the screen
(function initHighlight() {
  if (!motion) return;
  document.querySelectorAll('[data-highlight] blockquote').forEach(q => {
    splitWords(q);
    const words = [...q.querySelectorAll('.w')];
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = q.getBoundingClientRect();
      const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    tick();
  });
})();

/* ---------- header: scrolled pill, hide on the way down, sliding link pill ---------- */
(function initHeader() {
  const nav = document.querySelector('header.nav');
  if (!nav) return;
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    if (Math.abs(y - lastY) > 6) {
      nav.classList.toggle('is-hidden', y > lastY && y > 320 && !document.querySelector('.nav__item:hover'));
      lastY = y;
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = nav.querySelector('.nav__links');
  const pill = links?.querySelector('.nav__pill');
  if (!pill) return;
  const moveTo = a => {
    const lr = nav.querySelector('.nav__bar').getBoundingClientRect(), r = a.getBoundingClientRect();
    links.style.setProperty('--px', `${r.left - lr.left}px`);
    links.style.setProperty('--pw', `${r.width}px`);
    pill.style.top = `${r.top - lr.top}px`;
    links.classList.add('has-pill');
  };
  links.querySelectorAll('.nav__item').forEach(item => {
    const a = item.querySelector('.nav__link');
    item.addEventListener('mouseenter', () => moveTo(a));
    a.addEventListener('focus', () => moveTo(a));
  });
  links.addEventListener('mouseleave', () => links.classList.remove('has-pill'));
})();

/* ---------- hero avatar: turns toward the cursor ---------- */
(function initMe() {
  const me = document.querySelector('[data-me]');
  if (!me || !motion || matchMedia('(hover: none)').matches) return;
  const orb = me.querySelector('.hx-me__orb'), shine = me.querySelector('.hx-me__shine');
  const hero = me.closest('[data-hero]') || document;
  let raf = 0, tx = 0, ty = 0;
  hero.addEventListener('pointermove', e => {
    const r = orb.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
    tx = Math.max(-1, Math.min(1, dx * 2.2)); ty = Math.max(-1, Math.min(1, dy * 2.2));
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      orb.style.setProperty('--rx', `${(tx * 16).toFixed(2)}deg`);
      orb.style.setProperty('--ry', `${(-ty * 12).toFixed(2)}deg`);
      shine.style.setProperty('--sx', `${50 - tx * 30}%`); shine.style.setProperty('--sy', `${45 - ty * 30}%`);
    });
  });
  hero.addEventListener('pointerleave', () => { orb.style.setProperty('--rx', '0deg'); orb.style.setProperty('--ry', '0deg'); });
})();

/* ---------- hero inbox: the thread replays, the AI "types" before each reply ---------- */
(function initInbox() {
  const ib = document.querySelector('[data-inbox]');
  if (!ib) return;
  const scroller = ib.querySelector('.ib-th-scroll');
  const steps = [...ib.querySelectorAll('.ib-th-scroll [data-step]')];
  const typing = ib.querySelector('.ib-typing');
  const toBottom = () => { scroller.scrollTop = scroller.scrollHeight; };
  if (!motion) { toBottom(); return; }
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(ib);
  const wait = async ms => { let left = ms; while (left > 0) { await sleep(100); if (visible && !document.hidden) left -= 100; } };
  const FIRST = 2;   // the day label and the first event show at once
  (async function loop() {
    for (;;) {
      steps.forEach((s, i) => { s.classList.toggle('is-hid', i >= FIRST); s.classList.remove('is-new'); });
      typing.classList.remove('is-on'); toBottom();
      await wait(1600);
      for (let i = FIRST; i < steps.length; i++) {
        const s = steps[i], kind = s.dataset.step;
        if (kind === 'ai') { typing.classList.add('is-on'); toBottom(); await wait(1300); typing.classList.remove('is-on'); }
        s.classList.remove('is-hid'); s.classList.add('is-new'); toBottom();
        await wait(kind === 'ev' ? 650 : kind === 'in' ? 1500 : 1700);
      }
      await wait(6000);
    }
  })();
})();

// scale fixed-size UI replicas (data-fit="WxH") to their frame
(function initFit() {
  const fits = document.querySelectorAll('[data-fit]');
  if (!fits.length) return;
  const set = el => { const [w, h] = el.dataset.fit.split('x').map(Number); const k = Math.min(el.clientWidth / w, el.clientHeight / h); if (k > 0) el.firstElementChild.style.setProperty('--k', k.toFixed(4)); };
  const ro = new ResizeObserver(es => es.forEach(e => set(e.target)));
  fits.forEach(el => { set(el); ro.observe(el); });
})();

// Click-to-load YouTube: no YouTube scripts or cookies until the visitor presses play.
document.querySelectorAll('[data-yt]').forEach(btn => btn.addEventListener('click', () => {
  if (btn.classList.contains('is-on')) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0&modestbranding=1`;
  f.title = btn.getAttribute('aria-label').replace(/^Play video: /, '');
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.allowFullscreen = true;
  btn.classList.add('is-on'); btn.replaceChildren(f);
}));

// Contra "Hire me" buttons: load Contra's SDK once, only when a button comes near the screen.
{
  const btns = document.querySelectorAll('.contra-hire-me-button');
  if (btns.length) {
    let loaded = false;
    const load = () => { if (loaded) return; loaded = true; const s = document.createElement('script'); s.async = true; s.charset = 'utf-8'; s.src = 'https://contra.com/static/embed/sdk.js'; document.body.appendChild(s); };
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { load(); io.disconnect(); } }, { rootMargin: '600px' });
    btns.forEach(b => io.observe(b));
  }
}
