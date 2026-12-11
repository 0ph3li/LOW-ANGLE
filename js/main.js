/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — shared
   smooth scroll, image slots, the osaka clock, the box,
   the callout cursor, the running head with the page number,
   starbursts and the four plates slipping out of register
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap;
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem('la-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem('la-' + k, JSON.stringify(v)); } catch (e) {} },
  };
  const LA = (window.LA = { $, $$, RM, store });

  if (G && window.ScrollTrigger) G.registerPlugin(ScrollTrigger);

  /* ═══════════ smooth scroll ═══════════ */
  if (window.Lenis && !RM) {
    const lenis = (LA.lenis = new Lenis({ duration: 1.1, smoothWheel: true }));
    lenis.stop();
    if (G) { lenis.on('scroll', ScrollTrigger.update); G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40 }); } }));
  }
  LA.ready = () => {
    document.body.classList.remove('is-loading');
    LA.lenis && LA.lenis.start();
    window.ScrollTrigger && ScrollTrigger.refresh();
  };

  /* ═══════════ image slots: if her file is there it goes in, if not the halftone stays ═══════════ */
  /* any of webp / png / jpg works: if the named one isn't there, the others are tried */
  LA.slot = (s) => {
    const base = s.dataset.img.replace(/\.\w+$/, ''), ext = (s.dataset.img.match(/\.(\w+)$/) || [, 'webp'])[1];
    const tries = [ext, ...['webp', 'png', 'jpg'].filter((e) => e !== ext)];
    const img = new Image();
    img.alt = s.dataset.alt || '';
    img.decoding = 'async';
    img.onload = () => { s.prepend(img); s.classList.add('has-img'); };
    img.onerror = () => { tries.shift(); if (tries.length) img.src = `img/${base}.${tries[0]}`; };
    img.src = `img/${base}.${tries[0]}`;
  };
  $$('.slot[data-img]').forEach(LA.slot);
  const page = document.body.dataset.page;
  $$('.hd-nav a').forEach((a) => { if (a.getAttribute('href') === page + '.html') a.setAttribute('aria-current', 'page'); });

  /* ═══════════ osaka clock: 12:00 — 21:00, closed wednesdays ═══════════ */
  LA.now = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', weekday: 'long', hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const h = +p.hour % 24, m = +p.minute;
    return { mins: h * 60 + m, hhmm: String(h).padStart(2, '0') + ':' + p.minute, weekday: p.weekday.toLowerCase() };
  };
  LA.isOpen = (n = LA.now()) => n.weekday !== 'wednesday' && n.mins >= 720 && n.mins < 1260;
  const tick = () => {
    const n = LA.now(), o = LA.isOpen(n);
    $$('.js-clock').forEach((el) => (el.textContent = n.hhmm));
    $$('.js-open').forEach((el) => {
      el.textContent = o ? 'open' : n.weekday === 'wednesday' ? 'standing up' : 'closed';
      el.closest('.burst')?.classList.toggle('is-closed', !o);
    });
  };
  tick(); setInterval(tick, 20000);
  $$('.js-year').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ═══════════ the box ═══════════ */
  LA.box = () => store.get('box', []);
  const paintBox = (bump) => $$('.js-box').forEach((b) => { b.textContent = LA.box().length; if (bump) { const p = b.parentElement; p.classList.remove('is-bump'); void p.offsetWidth; p.classList.add('is-bump'); } });
  LA.addToBox = (id) => { const b = LA.box(); if (!b.includes(id)) { b.push(id); store.set('box', b); } paintBox(true); };
  paintBox();

  /* ═══════════ starbursts: every one cut a little differently, like a cheap die ═══════════ */
  LA.rng = (seed) => () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  LA.star = (n, inner, seed) => {
    const r = LA.rng(seed), pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 ? inner + r() * 5 : 50 - r() * 3;
      pts.push(`${(50 + Math.cos(a) * rad).toFixed(1)}% ${(50 + Math.sin(a) * rad).toFixed(1)}%`);
    }
    return `polygon(${pts.join(',')})`;
  };
  $$('.burst').forEach((b, i) => { b.style.clipPath = LA.star(16 + (i % 3) * 2, 39, 7 + i * 13); b.classList.add('is-cut'); });

  /* ═══════════ the plates slip: headlines arrive out of register and snap in ═══════════ */
  LA.reg = (el, opts = {}) => {
    if (!G || RM || !el) return;
    G.fromTo(el, { '--mis': (opts.from || 16) + 'px' }, {
      '--mis': '0px', duration: opts.dur || 1.1, ease: 'elastic.out(1, .4)', delay: opts.delay || 0,
      scrollTrigger: opts.now ? undefined : { trigger: el, start: 'top 85%', once: true },
    });
  };

  /* ═══════════ cursor: the red callout arrow, it says what you're pointing at ═══════════ */
  const cur = $('.cur');
  if (cur && matchMedia('(pointer: fine)').matches && G) {
    document.documentElement.classList.add('has-cur');
    const lbl = $('.cur-l', cur);
    const x = G.quickTo(cur, 'x', { duration: 0.18, ease: 'power3' }), y = G.quickTo(cur, 'y', { duration: 0.18, ease: 'power3' });
    let base = 'これ!';
    addEventListener('pointermove', (e) => {
      x(e.clientX); y(e.clientY);
      const hot = e.target.closest('[data-cur]');
      const sec = e.target.closest('[data-cur-h]');
      if (sec) base = sec.dataset.curH;
      lbl.textContent = hot ? hot.dataset.cur : base;
      cur.classList.toggle('is-hot', !!hot);
      cur.classList.remove('is-off');
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('is-off'));
  }

  /* ═══════════ running head: hides on the way down, shows the page you're on ═══════════ */
  const hd = $('.hd'), pg = $('.js-page');
  if (hd) {
    let last = 0;
    const onS = (yy) => { const h = yy > 300 && yy > last; hd.classList.toggle('is-hidden', h); document.body.classList.toggle('hd-hidden', h); last = yy; };
    LA.lenis ? LA.lenis.on('scroll', (l) => onS(l.scroll)) : addEventListener('scroll', () => onS(scrollY), { passive: true });
  }
  if (pg && window.ScrollTrigger) {
    $$('[data-page]').forEach((s) => {
      if (!/^\d+$/.test(s.dataset.page)) return;
      ScrollTrigger.create({ trigger: s, start: 'top 50%', end: 'bottom 50%', onToggle: (st) => { if (st.isActive) { pg.textContent = s.dataset.page; G && G.fromTo(pg, { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35 }); } } });
    });
  }

  /* ═══════════ console: the editor's note ═══════════ */
  console.log('%cLOW ANGLE vol.04', 'font: 900 28px Anton, Impact; color: #ec1c24');
  console.log(`
        /\\_/\\
       ( o.o )   the cat reads the magazine on the floor.
        > ^ <    every shoe in here was shot from 4 cm.
       /  ♥  \\
      (_|   |_)  ghostly.grl ♥`);
})();
