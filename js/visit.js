/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — visit (p.052–063)
   the headline lies down on the pavement as you leave it,
   the way here is walked in soles (one print per step, they're counted),
   the four landmarks get picked up off the ground,
   the week on one strip with a red line where osaka is right now,
   and the counter printer feeds out your slot.
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, store } = LA;
  const G = window.gsap;
  const ON = !!G && !RM;
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ═══════════ osaka time, as days ═══════════ */
  const OPEN = 720, CLOSE = 1260; // 12:00 — 21:00
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const KANJI = ['日', '月', '火', '水', '木', '金', '土'];
  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const osaka = (plusDays = 0) => new Date(Date.now() + 9 * 3600e3 + plusDays * 86400e3); // read with getUTC*
  const iso = (d) => d.toISOString().slice(0, 10);
  const nowMins = () => { const d = osaka(); return d.getUTCHours() * 60 + d.getUTCMinutes(); };
  const dur = (m) => (m >= 60 ? Math.floor(m / 60) + 'h ' : '') + (m % 60) + 'm';

  /* how long until it changes */
  const leftText = () => {
    const d = osaka(), m = nowMins(), wd = d.getUTCDay();
    if (wd !== 3 && m >= OPEN && m < CLOSE) return `closes in ${dur(CLOSE - m)}`;
    let k = 0;
    if (wd === 3 || m >= CLOSE) { k = 1; while (osaka(k).getUTCDay() === 3) k++; }
    const until = k * 1440 + OPEN - m;
    return k === 0 ? `opens in ${dur(until)}` : `opens ${k === 1 ? 'tomorrow' : DAYS[osaka(k).getUTCDay()]} at 12:00`;
  };
  const paintLeft = () => $$('.js-left').forEach((el) => (el.textContent = leftText()));
  paintLeft(); setInterval(paintLeft, 20000);

  /* ═══════════ the way here ═══════════ */
  const ROUTES = {
    shin: { from: 'from shinsaibashi · midōsuji line · exit 7', min: 6, steps: 640, dir: ['come up exit 7, the big one with the escalator.', 'walk south down midōsuji, under the ginkgo trees.', 'right on suō-machi-suji. the castle manhole is on the corner.', 'find the yellow 6 ft dot and look across. the park, and us.'] },
    yotsu: { from: 'from yotsubashi · yotsubashi line · exit 6', min: 4, steps: 420, dir: ['exit 6, turn your back to the expressway.', 'walk south one block on yotsubashi-suji.', 'left on suō-machi-suji, past the castle manhole.', 'the park opens up on your right. so do we.'] },
    namba: { from: 'from namba · midōsuji line · exit 25', min: 9, steps: 960, dir: ['exit 25, north up midōsuji.', 'left on yawata-suji, past the konbini with the good bench.', 'right up the side street, along the park.', 'the tag wall is on your left. the doormat says "get lower".'] },
  };
  const prints = $('.js-prints'), stepsOut = $('.js-steps'), minOut = $('.js-min'), fromOut = $('.js-from'), dirOut = $('.js-dir');
  let routeTl = null, current = 'shin';

  const walk = (key, animate = ON) => {
    current = key;
    const r = ROUTES[key], path = $(`.mp-route[data-route="${key}"]`);
    $$('.mp-st').forEach((b) => { const on = b.dataset.route === key; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); });
    $$('.mp-stations g').forEach((g) => g.classList.toggle('is-on', g.dataset.st === key));
    fromOut.textContent = r.from; minOut.textContent = r.min;
    dirOut.innerHTML = r.dir.map((t) => `<li>${t}</li>`).join('');

    /* one sole every 24 units, left and right of the line, turned the way you're walking */
    prints.innerHTML = '';
    const len = path.getTotalLength(), gap = 24, els = [];
    for (let s = 10, i = 0; s < len - 6; s += gap, i++) {
      const p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(len, s + 2));
      const a = Math.atan2(q.y - p.y, q.x - p.x), side = i % 2 ? 7 : -7;
      const x = p.x + Math.cos(a + Math.PI / 2) * side, y = p.y + Math.sin(a + Math.PI / 2) * side;
      const u = document.createElementNS(SVGNS, 'use');
      u.setAttribute('href', '#sole');
      u.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI + 90).toFixed(1)}) scale(${i % 2 ? -0.62 : 0.62} 0.62)`);
      prints.appendChild(u); els.push(u);
    }
    els[els.length - 1]?.classList.add('is-last');

    if (routeTl) routeTl.kill();
    if (!animate) { stepsOut.textContent = r.steps; return; }
    const cnt = { n: 0 };
    routeTl = G.timeline()
      .fromTo(els, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%', transformBox: 'fill-box' }, { opacity: 1, scale: 1, duration: 0.12, stagger: 1.6 / els.length, ease: 'back.out(3)' }, 0)
      .to(cnt, { n: r.steps, duration: 1.75, ease: 'none', onUpdate: () => (stepsOut.textContent = Math.round(cnt.n)) }, 0)
      .fromTo('.js-dir li', { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.12 }, 0.2)
      .fromTo(minOut, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'back.out(2)' }, 0);
  };
  $$('.mp-st').forEach((b) => b.addEventListener('click', () => b.dataset.route !== current && walk(b.dataset.route)));
  walk('shin', false);
  if (ON) { $$('.js-prints use').forEach((u) => (u.style.opacity = 0)); stepsOut.textContent = 0; }

  /* ═══════════ the week ═══════════ */
  const week = $('.js-week');
  const todayWd = osaka().getUTCDay();
  [1, 2, 3, 4, 5, 6, 0].forEach((wd) => {
    const row = document.createElement('div');
    row.className = 'hr-day' + (wd === 3 ? ' is-wed' : '') + (wd === todayWd ? ' is-today' : '');
    row.setAttribute('role', 'row');
    row.innerHTML = `<b role="rowheader">${DAYS[wd]}<small>${KANJI[wd]}</small></b><div class="hr-track" role="cell"><span class="hr-bar">${wd === 3 ? 'closed · we stand up' : '12:00 — 21:00'}</span></div>`;
    week.appendChild(row);
  });
  const line = document.createElement('i'); line.className = 'hr-line';
  $('.is-today .hr-track', week).appendChild(line);
  const paintLine = () => { const m = nowMins(); line.style.left = (m / 1440) * 100 + '%'; line.dataset.t = osaka().toISOString().slice(11, 16); };
  paintLine(); setInterval(paintLine, 20000);

  /* ═══════════ book the floor ═══════════ */
  const daysEl = $('.js-days'), timesEl = $('.js-times'), form = $('.js-form'), err = $('.js-err');
  const pick = { day: null, time: null };
  const chip = (html, attrs = {}) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'bk-chip'; b.innerHTML = html; b.setAttribute('aria-pressed', 'false'); Object.assign(b.dataset, attrs); return b; };
  const lastSlot = 20 * 60; // 20:00 is the last one, forty minutes before close

  for (let k = 0; k < 8; k++) {
    const d = osaka(k), wd = d.getUTCDay();
    const b = chip(`${k === 0 ? 'today' : DAYS[wd]}<b>${d.getUTCDate()}</b>`, { day: iso(d), k });
    if (wd === 3 || (k === 0 && nowMins() >= lastSlot)) { b.disabled = true; b.title = wd === 3 ? 'wednesday: we stand up' : 'too late today'; }
    daysEl.appendChild(b);
  }
  const paintTimes = () => {
    timesEl.innerHTML = '';
    for (let h = 12; h <= 20; h++) {
      const t = `${h}:00`, b = chip(t, { time: t });
      if (pick.day === iso(osaka()) && h * 60 <= nowMins() + 30) b.disabled = true;
      if (t === pick.time && !b.disabled) b.setAttribute('aria-pressed', 'true');
      timesEl.appendChild(b);
    }
    if (pick.time && !$(`[data-time="${pick.time}"][aria-pressed="true"]`, timesEl)) pick.time = null;
  };
  daysEl.addEventListener('click', (e) => {
    const b = e.target.closest('.bk-chip'); if (!b || b.disabled) return;
    $$('.bk-chip', daysEl).forEach((x) => x.setAttribute('aria-pressed', x === b));
    pick.day = b.dataset.day; paintTimes(); err.textContent = '';
  });
  timesEl.addEventListener('click', (e) => {
    const b = e.target.closest('.bk-chip'); if (!b || b.disabled) return;
    $$('.bk-chip', timesEl).forEach((x) => x.setAttribute('aria-pressed', x === b));
    pick.time = b.dataset.time; err.textContent = '';
  });
  paintTimes();

  /* what's in your box comes out of the back before you arrive */
  const boxLine = $('.js-boxline');
  const nBox = LA.box().length;
  boxLine.innerHTML = nBox ? `your <a href="box.html">box</a> has ${nBox} pair${nBox > 1 ? 's' : ''}. they'll be out on the floor.` : `your <a href="box.html">box</a> is empty. that's fine. come and look.`;

  /* the receipt */
  const rc = $('.js-rc'), rcIn = $('.js-rc-in');
  const receipt = (v) => {
    const d = new Date(v.day + 'T00:00:00Z');
    rcIn.innerHTML = `
      <h4>LOW ANGLE</h4>
      <p class="rc-c">2-18-5 nishi-shinsaibashi · osaka<br>facing triangle park</p>
      <p class="rc-big">${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}</p>
      <p class="rc-c">${v.time} — floor slot · 40 min</p>
      <p class="rc-row"><span>name</span><b>${v.name.replace(/[<>&"]/g, '')}</b></p>
      <p class="rc-row"><span>pairs to try</span><b>${v.pairs}</b></p>
      <p class="rc-row"><span>from your box</span><b>${v.box}</b></p>
      <p class="rc-row"><span>ground shot</span><b>¥0</b></p>
      <p class="rc-row"><span>no.</span><b>${v.no}</b></p>
      <p class="rc-tag">see u down there</p>
      <i class="barcode"></i>
      <p class="rc-c">show this at the counter. or just say your name, we'll be on the floor.</p>
      <button class="rc-x js-x" type="button" data-cur="cancel">cancel this slot</button>`;
    $('.js-x', rcIn).addEventListener('click', () => {
      store.set('visit', null);
      if (ON) G.to(rc, { height: 0, duration: 0.6, ease: 'power2.in', onComplete: empty });
      else empty();
    });
  };
  const empty = () => { rcIn.innerHTML = '<p class="rc-empty">— waiting for your slot —</p>'; rc.style.height = 'auto'; };
  const feed = () => {
    rc.style.height = '0px';
    const h = rcIn.offsetHeight;
    if (ON) G.to(rc, { height: h, duration: 2.4, ease: 'steps(18)', onComplete: () => (rc.style.height = 'auto') });
    else rc.style.height = 'auto';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    if (!pick.day) return (err.textContent = 'pick a day first.');
    if (!pick.time) return (err.textContent = 'pick a time.');
    if (!name) { form.elements.name.focus(); return (err.textContent = 'a name for the receipt. any name.'); }
    const v = { day: pick.day, time: pick.time, pairs: form.elements.pairs.value, name, box: nBox, no: String(Math.floor(Math.random() * 9000) + 1000) };
    store.set('visit', v);
    receipt(v); feed();
    err.textContent = '';
  });

  const saved = store.get('visit', null);
  if (saved && saved.day >= iso(osaka())) receipt(saved); else empty();
  if (saved && saved.day < iso(osaka())) store.set('visit', null);

  /* ═══════════ motion ═══════════ */
  LA.ready();
  $$('.reg').forEach((el, i) => LA.reg(el, { from: 22, now: i === 0, delay: i === 0 ? 0.2 : 0 }));
  if (!ON) return;

  /* opener: VISIT drops in, then lies down flat on the pavement as you scroll off it */
  G.timeline()
    .fromTo('.js-lie', { yPercent: -120 }, { yPercent: 0, duration: 1, ease: 'bounce.out' }, 0.1)
    .fromTo('.vop-kana', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, 0)
    .fromTo('.vop-ph .slot', { rotate: 6, yPercent: 12, opacity: 0 }, { rotate: 0, yPercent: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.6)' }, 0.25)
    .fromTo('.vop-open', { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.4)' }, 0.8)
    .fromTo('.vop-lede, .vop-dl, .vop-ph figcaption', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.7);
  G.fromTo('.js-lie', { rotateX: 0 }, { rotateX: 80, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.vop', start: 'top top', end: 'bottom 30%', scrub: true } });

  /* the way here: walk it the first time the map comes up */
  ScrollTrigger.create({ trigger: '.mp-map', start: 'top 65%', once: true, onEnter: () => walk(current) });

  /* look down: each landmark is lying on the pavement and gets picked up */
  $$('.lk-in').forEach((el, i) => {
    G.fromTo(el, { rotateX: 82, y: 40 }, { rotateX: 0, y: 0, ease: 'power2.out', immediateRender: false, scrollTrigger: { trigger: '.ld4-row', start: `top ${96 - i * 4}%`, end: `top ${50 - i * 4}%`, scrub: 0.6 } });
    G.set(el, { rotateX: 82, y: 40 });
  });

  /* the week: the bars print in, today last, then the red line drops */
  G.fromTo('.hr-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '.hr-week', start: 'top 75%', once: true } });
  G.fromTo('.hr-line', { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: 'back.out(2)', delay: 0.7, scrollTrigger: { trigger: '.hr-week', start: 'top 75%', once: true } });

  /* Q&A: the answers stamp in */
  G.fromTo('.qa-list > div', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '.qa-list', start: 'top 80%', once: true } });
})();
