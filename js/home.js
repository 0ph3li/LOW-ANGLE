/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — home
   the press (four plates land in register, the cover is printed),
   cover lines slapped on, the catalogue's price stamps,
   the ranking bars, snaps rising off the floor, the lens dropping
   170 → 4 cm, reader cards thrown on the counter pile
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, store } = LA;
  const G = window.gsap;
  const ON = !!G && !RM;

  /* ═══════════ cover ═══════════ */
  const coverIn = () => {
    if (!ON) return;
    const tl = G.timeline();
    tl.fromTo('.cv-mast span', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 0)
      .fromTo('.cv-mast', { '--mis': '34px' }, { '--mis': '0px', duration: 1.6, ease: 'elastic.out(1, .35)' }, 0.15)
      .fromTo('.cv-top, .cv-kana', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.4)
      .fromTo('.cv-kid', { scale: 1.25, y: '12vh', opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1.2, ease: 'expo.out' }, 0.25);
    /* the cover lines get slapped on one by one, each at its own angle */
    $$('.cv-line').forEach((l, i) => {
      const rot = G.getProperty(l, 'rotation');
      tl.fromTo(l, { scale: 2.2, opacity: 0, rotation: rot + (i % 2 ? 24 : -24) }, { scale: 1, opacity: 1, rotation: rot, duration: 0.42, ease: 'back.out(2.2)' }, 0.75 + i * 0.12);
    });
    tl.fromTo('.cv-call-l', { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power3.out' }, 1.45)
      .fromTo('.cv-call span', { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.35 }, 1.6)
      .fromTo('.cv-code', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 1.6);

    /* the cover has depth: masthead at the back, the kid in the middle, cover lines on top */
    const cv = $('.cover');
    if (cv && matchMedia('(pointer: fine)').matches) {
      const layers = [['.cv-mast', -10], ['.cv-kid', 12], ['.cv-line, .cv-call', 26]].map(([s, d]) => [G.quickTo(s, 'x', { duration: 0.9, ease: 'power3' }), G.quickTo(s, 'y', { duration: 0.9, ease: 'power3' }), d]);
      cv.addEventListener('pointermove', (e) => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        layers.forEach(([qx, qy, d]) => { qx(x * d); qy(y * d * 0.6); });
      });
    }
    G.timeline({ scrollTrigger: { trigger: '.cover', start: 'top top', end: 'bottom top', scrub: 0.6 } })
      .fromTo('.cv-mast span', { yPercent: 0 }, { yPercent: -30, ease: 'none', immediateRender: false }, 0)
      .fromTo('.cv-kid', { scale: 1 }, { scale: 1.12, ease: 'none', immediateRender: false }, 0);
  };

  /* ═══════════ loader: the press ═══════════ */
  const ld = $('.ld');
  const seen = (() => { try { return sessionStorage.getItem('la-seen'); } catch (e) { return null; } })();
  const done = () => { LA.ready(); coverIn(); };
  if (!ld || !ON) { ld && ld.remove(); LA.ready(); }
  else {
    try { sessionStorage.setItem('la-seen', 1); } catch (e) {}
    const sp = seen ? 0.5 : 1;
    const plate = $('.js-ld-plate'), n = $('.js-ld-n');
    const step = (p, i) => () => { plate.textContent = p; n.textContent = i; };
    const tl = G.timeline({ onComplete: () => ld.remove() });
    tl.set('.ld-p--c', { x: -46, y: -24 }).set('.ld-p--m', { x: 40, y: 22 }).set('.ld-p--y', { x: -18, y: 34 })
      .fromTo('.ld-p--c', { opacity: 0 }, { opacity: 1, duration: 0.25 * sp })
      .add(step('C', 1)).to('.ld-sw .c', { scaleY: 1, duration: 0.2 }, '<')
      .fromTo('.ld-p--m', { opacity: 0 }, { opacity: 1, duration: 0.25 * sp }, '+=0.05')
      .add(step('M', 2)).to('.ld-sw .m', { scaleY: 1, duration: 0.2 }, '<')
      .fromTo('.ld-p--y', { opacity: 0 }, { opacity: 1, duration: 0.25 * sp }, '+=0.05')
      .add(step('Y', 3)).to('.ld-sw .y', { scaleY: 1, duration: 0.2 }, '<')
      /* register: every plate slides home */
      .to('.ld-p--c, .ld-p--m, .ld-p--y', { x: 0, y: 0, duration: 0.7 * sp, ease: 'elastic.out(1, .45)', stagger: 0.06 }, '+=0.1')
      .add(step('K', 4)).to('.ld-p--k', { opacity: 1, duration: 0.15 }, '-=0.35').to('.ld-sw .k', { scaleY: 1, duration: 0.2 }, '<')
      .add(done, '+=0.15')
      /* the page turns: the printed sheet lifts off to show the cover */
      .to(ld, { yPercent: -100, rotation: -4, transformOrigin: '0% 100%', duration: 0.85, ease: 'power4.inOut' }, '<');
  }

  /* ═══════════ every headline arrives out of register ═══════════ */
  $$('.reg').forEach((el) => { if (!el.classList.contains('cv-mast')) LA.reg(el, { from: 18 }); });

  /* ═══════════ p.003 contents: the lines slide in from the page edge ═══════════ */
  if (ON) G.fromTo('.toc-list li', { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.toc-list', start: 'top 80%', once: true } });

  /* ═══════════ p.008 catalogue: the pairs drop on the page, then the price gun stamps them ═══════════ */
  const items = $$('.it');
  if (ON) {
    G.set(items, { y: -70, opacity: 0, rotation: (i) => [-6, 5, -4, 7, -5, 4][i % 6] });
    ScrollTrigger.batch(items, {
      start: 'top 88%', once: true,
      onEnter: (b) => b.forEach((it, i) => {
        const pr = $('.it-price', it), note = $('.it-note', it), pr0 = G.getProperty(pr, 'rotation'), n0 = note ? G.getProperty(note, 'rotation') : 0;
        G.timeline({ delay: i * 0.12 })
          .to(it, { y: 0, opacity: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.4)' })
          .fromTo(pr, { scale: 0, rotation: pr0 - 120 }, { scale: 1, rotation: pr0, duration: 0.45, ease: 'back.out(2.4)' }, '-=0.15')
          .add(note ? G.fromTo(note, { scale: 2, opacity: 0, rotation: n0 + 20 }, { scale: 1, opacity: 1, rotation: n0, duration: 0.35, ease: 'back.out(2)' }) : G.timeline(), '-=0.1');
      }),
    });
  }
  const inBox = LA.box();
  items.forEach((it) => {
    const pr = $('.it-price', it), lab = $('small', pr);
    const mark = () => { pr.classList.add('is-in'); lab.textContent = 'in the box ✓'; };
    if (inBox.some((x) => x.split('@')[0] === it.dataset.id)) mark();
    pr.addEventListener('click', () => {
      LA.addToBox(it.dataset.id); mark();
      ON && G.fromTo(pr, { scale: 1.45 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1.2, .35)' });
    });
  });

  /* ═══════════ p.016 ranking: the bars fill, the counts run ═══════════ */
  const rows = $$('.rank-list li');
  const max = Math.max(...rows.map((r) => +r.dataset.n));
  rows.forEach((r, i) => {
    const w = +r.dataset.n / max, n = $('.js-n', r), bar = $('.rank-bar i', r);
    if (!ON) { bar.style.setProperty('--w', w); n.textContent = r.dataset.n; return; }
    const o = { v: 0 };
    G.timeline({ scrollTrigger: { trigger: r, start: 'top 85%', once: true }, delay: i * 0.06 })
      .fromTo(r.querySelector('.rank-no'), { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' }, 0)
      .fromTo(bar, { '--w': 0 }, { '--w': w, duration: 1.1, ease: 'power3.out' }, 0.1)
      .to(o, { v: +r.dataset.n, duration: 1.1, ease: 'power3.out', onUpdate: () => (n.textContent = Math.round(o.v)) }, 0.1);
  });
  if (ON) G.fromTo('.crown', { y: -60, rotation: -50, opacity: 0 }, { y: 0, rotation: -14, opacity: 1, duration: 0.7, ease: 'bounce.out', scrollTrigger: { trigger: '.rank-list', start: 'top 75%', once: true }, delay: 0.9 });

  /* ═══════════ p.024 snap: the kid rises from the floor, the snaps come up after ═══════════ */
  if (ON) {
    G.timeline({ scrollTrigger: { trigger: '.snap-feat', start: 'top 60%', once: true } })
      .fromTo('.snap-kid', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out' }, 0)
      .fromTo('.snap-kana', { xPercent: -120 }, { xPercent: 0, duration: 0.6, ease: 'expo.out' }, 0.3)
      .fromTo('.snap-data', { y: 60, opacity: 0, rotation: 6 }, { y: 0, opacity: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.6)' }, 0.5);
    G.to('.snap-t', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.snap-feat', start: 'top top', end: 'bottom top', scrub: true } });
    G.from('.sn', { y: 140, opacity: 0, duration: 0.8, ease: 'back.out(1.3)', stagger: 0.08, scrollTrigger: { trigger: '.snap-grid', start: 'top 85%', once: true } });
  }

  /* ═══════════ p.040 the rule: the lens comes down 170 → 4 cm as you read ═══════════ */
  const cm = $('.js-rule-cm'), meter = $('.rule-meter');
  if (cm && ON) {
    const o = { v: 170 };
    G.timeline({ scrollTrigger: { trigger: '.rule-stage', start: 'top 75%', end: 'bottom 35%', scrub: 0.5 } })
      .to(o, { v: 4, ease: 'none', onUpdate: () => (cm.textContent = Math.round(o.v)) }, 0)
      .to('.rule-lens', { y: () => meter.offsetHeight - 28, ease: 'none' }, 0);
    G.from('.rule-steps li', { y: 60, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.rule-steps', start: 'top 85%', once: true } });
  } else if (cm) cm.textContent = 4;

  /* ═══════════ p.048 reader cards: the counter pile ═══════════ */
  const pile = $('.pile'), form = $('.pc');
  const TONES = ['', 'rc--c', 'rc--y', '', 'rc--m', ''];
  const SEED = [
    { name: 'yuzu', size: '24', pair: 'air max muse' }, { name: 'kana', size: '24.5', pair: 'xt-6' },
    { name: 'mo', size: '26', pair: 'old skool' }, { name: 'dj nori', size: '28', pair: '1906r' },
    { name: 'sora', size: '25.5', pair: 'mexico 66' }, { name: 'aki', size: '23.5', pair: 'gel-1130' },
  ];
  const mine = () => store.get('cards', []);
  let count = 0;
  const card = (c, isNew) => {
    const r = LA.rng(31 + count * 17), el = document.createElement('div');
    const no = String(1283 + count).padStart(5, '0');
    el.className = `rc ${TONES[count % TONES.length]}${isNew ? ' is-new' : ''}`;
    el.innerHTML = `<p class="rc-hd"><span>reader card</span><b>no.${no}</b></p><p class="rc-n"></p><p class="rc-p"><small></small></p>`;
    $('.rc-n', el).textContent = c.name;
    $('.rc-p', el).prepend(document.createTextNode(c.pair));
    $('.rc-p small', el).textContent = c.size ? c.size + ' cm' : '';
    const narrow = pile.offsetWidth < 520;
    el.style.left = (narrow ? 2 + r() * 34 : 4 + r() * 52) + '%';
    el.style.top = (isNew ? 30 + r() * 20 : 4 + r() * 46) + '%';
    el.style.zIndex = ++count;
    const rot = -14 + r() * 28;
    G ? G.set(el, { rotation: rot }) : (el.style.transform = `rotate(${rot}deg)`);
    pile.appendChild(el);
    return { el, rot };
  };
  if (pile) {
    [...SEED, ...mine()].forEach((c) => card(c));
    if (ON) G.from($$('.rc', pile), { y: -120, opacity: 0, duration: 0.5, ease: 'back.out(1.5)', stagger: 0.07, scrollTrigger: { trigger: pile, start: 'top 80%', once: true } });
  }
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const c = { name: d.name.trim().toLowerCase().slice(0, 14) || 'anon', size: (d.size || '').trim().slice(0, 4), pair: d.pair };
    store.set('cards', [...mine(), c].slice(-20));
    $$('.rc.is-new', pile).forEach((x) => x.classList.remove('is-new'));
    const { el, rot } = card(c, true);
    if (ON) {
      const f = form.getBoundingClientRect(), p = pile.getBoundingClientRect();
      G.fromTo(el, { x: f.left - p.left - el.offsetLeft, y: f.top - p.top - el.offsetTop, rotation: -40, scale: 1.2 }, { x: 0, y: 0, rotation: rot, scale: 1, duration: 0.8, ease: 'power3.out' });
      G.fromTo('.pc-stamp', { scale: 1.8, rotation: -30 }, { scale: 1, rotation: 8, duration: 0.5, ease: 'back.out(2.4)' });
    }
    form.reset();
  });

  /* ═══════════ p.052 shop: the pin drops on the map ═══════════ */
  if (ON) {
    G.timeline({ scrollTrigger: { trigger: '.shop', start: 'top 65%', once: true } })
      .fromTo('.map-park', { scale: 0, transformOrigin: '50% 60%' }, { scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, 0)
      .fromTo('.map-pin', { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'bounce.out' }, 0.3)
      .fromTo('.map-dot', { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2.4)', stagger: 0.1 }, 0.7)
      .fromTo('.shop-open', { scale: 0, rotation: -90 }, { scale: 1, rotation: 12, duration: 0.5, ease: 'back.out(2.2)' }, 0.5);
  }

  /* ═══════════ back cover: GET DOWN. falls to the floor ═══════════ */
  if (ON) {
    G.timeline({ scrollTrigger: { trigger: '.bc', start: 'top 60%', once: true } })
      .fromTo('.bc-big span', { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.18 }, 0)
      .fromTo('.bc-mascot', { y: 120, opacity: 0, rotation: 8 }, { y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.5)' }, 0.5)
      .fromTo('.bc-next', { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' }, 0.8);
  }
})();
