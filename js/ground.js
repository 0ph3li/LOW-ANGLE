/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — ground shots (p.024–039)
   every feature photo starts zoomed on the shoes and pulls out
   to the person as you scroll (the camera stands up, just once);
   the contact sheet lifts on hover / tap; osaka's sunset, live
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM } = LA;
  const G = window.gsap;
  const ON = !!G && !RM;

  /* ═══════════ the dots sit on the shoes ═══════════ */
  $$('.ft-ph').forEach((ph) => {
    const x = ph.dataset.x, y = ph.dataset.y;
    ph.style.setProperty('--x', x + '%'); ph.style.setProperty('--y', y + '%');
    ph.style.setProperty('--ox', x + '%'); ph.style.setProperty('--oy', y + '%');
    if (+x > 55) $('.ft-dot', ph).classList.add('is-left');
  });

  /* ═══════════ shoes only: tap lifts on touch screens ═══════════ */
  $$('.fo').forEach((f) => f.addEventListener('click', () => {
    const was = f.classList.contains('is-up');
    $$('.fo').forEach((o) => o.classList.remove('is-up'));
    if (!was) f.classList.add('is-up');
  }));

  /* ═══════════ today's light in osaka (34.67 n, 135.50 e) — noaa sunset, close enough for a photo ═══════════ */
  const sunset = (d) => {
    const rad = Math.PI / 180, lat = 34.672, lon = 135.501;
    const start = Date.UTC(d.getUTCFullYear(), 0, 0);
    const n = Math.floor((d - start) / 864e5);
    const g = (2 * Math.PI / 365) * (n - 1 + 0.5);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(dec)) - Math.tan(lat * rad) * Math.tan(dec)) / rad;
    return 720 - 4 * (lon - ha) - eq + 9 * 60;   /* minutes after midnight, osaka time */
  };
  const hm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
  const ss = sunset(new Date());
  $('.js-sunset').textContent = hm(ss);
  $('.js-golden').textContent = hm(ss - 35);

  /* ═══════════ motion ═══════════ */
  LA.ready();
  $$('.reg').forEach((el, i) => LA.reg(el, { from: 22, now: i === 0, delay: i === 0 ? 0.2 : 0 }));
  if (!ON) return;

  G.timeline()
    .fromTo('.gop-t span', { yPercent: 105 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0)
    .fromTo('.gop-kana', { y: -80, opacity: 0, rotation: 6 }, { y: 0, opacity: 1, rotation: 0, duration: 0.7, ease: 'bounce.out' }, 0.4)
    .fromTo('.gop-lede, .gop-n', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.5)
    .fromTo('.gop-data div', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }, 0.6)
    ;
  $$('.gop-data b').forEach((b) => { const n = +b.textContent; G.fromTo(b, { textContent: 0 }, { textContent: n, snap: { textContent: 1 }, duration: 1.1, delay: 0.6, ease: 'power2.out' }); });
  /* the tape crawls like a ticker */
  const tape = $('.gop-tape');
  tape.textContent = (tape.textContent + '   ★   ').repeat(6);
  G.fromTo(tape, { textIndent: 0 }, { textIndent: '-50%', duration: 30, ease: 'none', repeat: -1 });

  /* the camera stands up: each photo starts at 3x on the shoes and pulls back to the whole person */
  $$('.ft').forEach((ft) => {
    const ph = $('.ft-ph', ft), slot = $('.ft-img', ph), dot = $('.ft-dot', ph);
    const run = () => {
      const img = $('img', slot);
      if (!img) return;
      G.fromTo(img, { scale: 3.1 }, {
        scale: 1, ease: 'none', immediateRender: true,
        scrollTrigger: { trigger: ph, start: 'top 85%', end: 'center 45%', scrub: 0.6 },
      });
    };
    if ($('img', slot)) run(); else new MutationObserver((m, o) => { if ($('img', slot)) { o.disconnect(); run(); ScrollTrigger.refresh(); } }).observe(slot, { childList: true });
    G.set($('span', dot), { scale: 0 });
    ScrollTrigger.create({
      trigger: ph, start: 'center 45%', once: true,
      onEnter: () => G.to($('span', dot), { scale: 1, duration: 0.5, ease: 'back.out(2.4)' }),
    });
    G.from($$('.ft-dl dt, .ft-dl dd', ft), { x: 30, opacity: 0, duration: 0.4, stagger: 0.04, scrollTrigger: { trigger: $('.ft-dl', ft), start: 'top 85%', once: true } });
    G.from($('.ft-q', ft), { scale: 0.6, rotation: -12, opacity: 0, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: $('.ft-q', ft), start: 'top 90%', once: true } });
  });

  /* contact sheet: frames slide up from the floor line, one by one */
  G.from('.fo', { y: 60, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.feet-row', start: 'top 85%', once: true } });

  /* get shot: the numbers stamp, the sun sinks as you read */
  G.from('.get-steps li', { x: -50, opacity: 0, duration: 0.5, stagger: 0.12, scrollTrigger: { trigger: '.get-steps', start: 'top 80%', once: true } });
  G.from('.get-steps b', { scale: 0, rotation: -90, duration: 0.5, stagger: 0.12, ease: 'back.out(2.6)', scrollTrigger: { trigger: '.get-steps', start: 'top 80%', once: true } });
  G.fromTo('.sun-ball', { y: -200 }, { y: 30, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.sun', start: 'top 90%', end: 'bottom 30%', scrub: true } });

  G.timeline({ scrollTrigger: { trigger: '.bc', start: 'top 60%', once: true } })
    .fromTo('.bc-big span', { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.18 }, 0)
    .fromTo('.bc-mascot', { y: 120, opacity: 0, rotation: 8 }, { y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.5)' }, 0.5);
})();
