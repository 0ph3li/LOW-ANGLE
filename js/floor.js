/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — the floor (p.040–051)
   the ruler's red mark drops 170 → 4 as each rule comes up,
   walk the floor: pinned, the shop slides by, thirty steps counted,
   the staff cards drop onto the page
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM } = LA;
  const G = window.gsap;
  const ON = !!G && !RM;
  const MAX = 170;

  /* ═══════════ the ruler: a tick every 5 cm, numbers every 10 ═══════════ */
  const scale = $('.js-scale'), mark = $('.js-mark'), hOut = $('.js-h');
  for (let c = 0; c <= MAX; c += 5) {
    const t = document.createElement('i');
    t.style.top = (1 - c / MAX) * 100 + '%';
    if (c % 10 === 0) t.classList.add('is-10');
    if (c % 50 === 0) t.classList.add('is-50');
    scale.appendChild(t);
    if (c % 10 === 0) { const s = document.createElement('span'); s.textContent = c; s.style.top = t.style.top; scale.appendChild(s); }
  }
  const items = $$('.rl-list li');
  /* where on the ruler a height sits (14 mm counts as 1.4 cm) */
  const yFor = (h) => {
    const box = scale.getBoundingClientRect(), ruler = scale.parentElement.getBoundingClientRect();
    return (box.top - ruler.top) + (1 - h / MAX) * box.height;
  };
  const state = { h: MAX };
  const paint = () => {
    mark.style.top = yFor(state.h) + 'px';
    hOut.textContent = state.h < 1.5 ? '1.4' : Math.round(state.h);
    $('span', mark).textContent = state.h < 1.5 ? 'cm · 14mm' : 'cm';
  };
  paint(); addEventListener('resize', paint);
  const goTo = (li) => {
    items.forEach((x) => x.classList.toggle('is-on', x === li));
    const h = li.dataset.h === '14' ? 1.4 : +li.dataset.h;
    if (ON) G.to(state, { h, duration: 0.9, ease: 'bounce.out', onUpdate: paint });
    else { state.h = h; paint(); }
  };

  /* ═══════════ motion ═══════════ */
  LA.ready();
  $$('.reg').forEach((el, i) => LA.reg(el, { from: 22, now: i === 0, delay: i === 0 ? 0.2 : 0 }));

  if (window.ScrollTrigger) {
    items.forEach((li) => ScrollTrigger.create({ trigger: li, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && goTo(li) }));
    goTo(items[0]);
  } else { items.forEach((li) => li.classList.add('is-on')); }
  if (!ON) return;

  /* opener: the words fall to the floor, 床 rises out of it */
  G.timeline()
    .fromTo('.fop-t span', { yPercent: -110 }, { yPercent: 0, duration: 1, ease: 'bounce.out', stagger: 0.15 }, 0.1)
    .fromTo('.fop-kana', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 0.55, duration: 1.4, ease: 'power3.out' }, 0)
    .fromTo('.fop-lede, .fop-n, .fop-down', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.7);
  G.to('.fop-down', { y: 8, repeat: -1, yoyo: true, duration: 0.7, ease: 'sine.inOut' });

  /* walk: pinned; the shop slides left, a step for every thirtieth of the way */
  const track = $('.js-track'), bar = $('.js-walk-bar'), steps = $('.js-steps');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  G.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: '.walk', pin: '.walk-pin', start: 'top top', end: () => '+=' + dist(), scrub: 0.5, invalidateOnRefresh: true,
      onUpdate: (s) => { bar.style.width = s.progress * 100 + '%'; steps.textContent = Math.round(s.progress * 30); },
    },
  });
  /* each frame bobs a little as you step past it */
  $$('.wk').forEach((w, i) => G.fromTo(w, { y: 30, rotation: i % 2 ? 2 : -2 }, { y: 0, rotation: 0, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: '.walk', start: 'top 70%', once: true }, delay: i * 0.06 }));

  /* staff: cards drop and land, the hours burst stamps */
  $$('.cw').forEach((c, i) => {
    G.timeline({ scrollTrigger: { trigger: '.crew-row', start: 'top 80%', once: true }, delay: i * 0.15 })
      .fromTo(c, { y: -120, opacity: 0, rotation: [-6, 5, -3][i] }, { y: 0, opacity: 1, rotation: 0, duration: 0.7, ease: 'bounce.out' })
      .fromTo($('.cw-hrs', c), { scale: 0, rotation: -120 }, { scale: 1, rotation: 12, duration: 0.45, ease: 'back.out(2.4)' }, '-=0.2');
  });

  G.timeline({ scrollTrigger: { trigger: '.bc', start: 'top 60%', once: true } })
    .fromTo('.bc-big span', { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.18 }, 0)
    .fromTo('.bc-mascot', { y: 120, opacity: 0, rotation: 8 }, { y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.5)' }, 0.5);
})();
