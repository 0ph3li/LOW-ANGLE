/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — your box (p.064)
   the lid comes off, every pair you picked drops onto the pile
   as a shoebox (end label towards you, first in at the bottom),
   take one off and the boxes above it fall into the gap,
   the bill adds up, the hold ticket gets taped on.
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, store } = LA;
  const G = window.gsap;
  const ON = !!G && !RM;

  /* the shelf, as the box labels need it (same as pairs.js) */
  const PAIRS = {
    muse: { brand: 'nike', name: 'air max muse', col: 'green chrome', price: 24200, min: 22, max: 27, img: 'air-max-muse', tone: 'm' },
    1906: { brand: 'new balance', name: '1906r', col: 'silver / cream', price: 22000, min: 22.5, max: 30, img: '1906r', tone: 'c' },
    m66: { brand: 'onitsuka tiger', name: 'mexico 66', col: 'yellow / black', price: 13200, min: 22, max: 29, img: 'mexico-66', tone: 'b' },
    1130: { brand: 'asics', name: 'gel-1130', col: 'cream / silver', price: 16500, min: 23, max: 29, img: 'gel-1130', tone: 'r' },
    xt6: { brand: 'salomon', name: 'xt-6', col: 'black / phantom', price: 27500, min: 23, max: 30, img: 'xt-6', tone: 'y' },
    oldskool: { brand: 'vans', name: 'old skool', col: 'black / white', price: 8800, min: 22, max: 30, img: 'old-skool', tone: 'c' },
    samba: { brand: 'adidas', name: 'samba og', col: 'white / green', price: 15400, min: 22, max: 29, img: 'samba', tone: 'm' },
    shox: { brand: 'nike', name: 'shox tl', col: 'black / silver', price: 29700, min: 24, max: 30, img: 'shox-tl', tone: 'r' },
    9060: { brand: 'new balance', name: '9060', col: 'rain cloud grey', price: 24200, min: 22.5, max: 29, img: '9060', tone: 'b' },
    2160: { brand: 'asics', name: 'gt-2160', col: 'white / pure silver', price: 17600, min: 22.5, max: 29, img: 'gt-2160', tone: 'm' },
    chuck70: { brand: 'converse', name: 'chuck 70 hi', col: 'black', price: 11000, min: 22, max: 30, img: 'chuck-70', tone: 'y' },
  };
  const yen = (n) => '¥' + Math.round(n).toLocaleString('en-US');
  const sizesOf = (p) => { const s = []; for (let v = p.min; v <= p.max; v += 0.5) if (v <= 28 || v % 1 === 0) s.push(v); return s; };
  const parse = (e) => { const [id, size] = String(e).split('@'); return { id, size: size || '' }; };

  /* what's in the box: known pairs only, one per id */
  const read = () => {
    const seen = new Set();
    return LA.box().map(parse).filter((x) => PAIRS[x.id] && !seen.has(x.id) && seen.add(x.id));
  };
  let items = read();
  const save = () => {
    store.set('box', items.map((x) => (x.size ? `${x.id}@${x.size}` : x.id)));
    $$('.js-box').forEach((b) => (b.textContent = items.length));
  };
  save();

  /* ═══════════ the pile ═══════════ */
  const stack = $('.js-stack'), pile = $('.pile');
  const rng = LA.rng(64);
  const boxEl = (x, i) => {
    const p = PAIRS[x.id];
    const el = document.createElement('article');
    el.className = `bx bx--${p.tone}` + (x.size ? '' : ' is-nosize');
    el.dataset.id = x.id;
    el.style.setProperty('--dx', ((rng() - 0.5) * 60).toFixed(0) + 'px');
    el.style.setProperty('--rot', ((rng() - 0.5) * 2.4).toFixed(2) + 'deg');
    el.innerHTML = `
      <div class="bx-lid"><span>low angle · amerikamura</span><b>No.${String(i + 1).padStart(2, '0')}</b><span>shot at 4 cm</span></div>
      <div class="bx-face">
        <div class="slot slot--shoe bx-ph" data-img="PAIRS/${p.img}.webp" data-note="CUT-OUT · ${p.name}"></div>
        <div class="bx-lab">
          <p class="bx-brand">${p.brand}</p>
          <p class="bx-name">${p.name}</p>
          <p class="bx-col">${p.col}</p>
          <label class="bx-size" data-cur="your size"><span>${x.size ? 'jp size' : 'size?'}</span>
            <select aria-label="size for ${p.name}"><option value="">—</option>${sizesOf(p).map((s) => `<option${String(s) === x.size ? ' selected' : ''}>${s}</option>`).join('')}</select>
          </label>
          <div class="bx-meta"><i class="barcode"></i><b class="bx-price">${yen(p.price)}</b></div>
        </div>
        <button class="bx-x" type="button" aria-label="take ${p.name} off the pile" data-cur="off the pile">×</button>
      </div>`;
    LA.slot($('.slot', el));
    $('select', el).addEventListener('change', (e) => {
      x.size = e.target.value; save();
      el.classList.toggle('is-nosize', !x.size);
      $('.bx-size span', el).textContent = x.size ? 'jp size' : 'size?';
      paint();
      ON && G.fromTo($('.bx-size', el), { scale: 1.25 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1.2, .4)' });
    });
    $('.bx-x', el).addEventListener('click', () => takeOff(x, el));
    return el;
  };
  items.forEach((x, i) => stack.appendChild(boxEl(x, i)));

  /* take one off: it slides out sideways, the ones above drop into the gap */
  const takeOff = (x, el) => {
    const idx = items.indexOf(x);
    items.splice(idx, 1); save();
    const above = [...stack.children].slice(idx + 1);
    const done = () => {
      const h = el.offsetHeight;
      el.remove(); paint();
      if (ON && above.length) G.fromTo(above, { y: -h }, { y: 0, duration: 0.7, ease: 'bounce.out', stagger: 0.04 });
    };
    if (ON) G.to(el, { x: innerWidth * 0.8, rotate: 14, opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: done });
    else done();
  };

  /* ═══════════ counts + the bill ═══════════ */
  const tf = $('.js-tf');
  const paint = () => {
    const n = items.length, sum = items.reduce((a, x) => a + PAIRS[x.id].price, 0);
    const back = tf.checked && sum >= 5000 ? sum - sum / 1.1 : 0;
    pile.classList.toggle('is-empty', !n);
    $$('.js-n').forEach((e) => (e.textContent = n));
    $$('.js-total').forEach((e) => (e.textContent = yen(sum - back)));
    $('.js-tf-row').hidden = !back;
    $('.js-tf-v').textContent = '−' + yen(back);
    $('.js-bill').innerHTML = items.map((x) => `<li><span>${PAIRS[x.id].name} · ${x.size || 'size ?'}</span><b>${yen(PAIRS[x.id].price)}</b></li>`).join('');
    $('.js-lede').textContent = n
      ? `${n === 1 ? 'one pair' : n + ' pairs'}, boxed and stacked like the back room. we don't ship. we hold the pile for you on the floor, you try them lying down.`
      : 'your box is empty. everything you pick in the magazine ends up here, boxed and stacked like the back room.';
    paintHold();
  };
  tf.addEventListener('change', paint);

  /* ═══════════ hold it ═══════════ */
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const osaka = (k = 0) => new Date(Date.now() + 9 * 3600e3 + k * 86400e3);
  const iso = (d) => d.toISOString().slice(0, 10);
  const pretty = (s) => { const d = new Date(s + 'T00:00:00Z'); return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
  const addOpen = (s, n) => { let d = new Date(s + 'T00:00:00Z'); while (n > 0) { d = new Date(+d + 86400e3); if (d.getUTCDay() !== 3) n--; } return iso(d); };

  const daysEl = $('.js-days'), form = $('.js-form'), err = $('.js-err'), ticket = $('.js-ticket');
  const visit = store.get('visit', null);
  let pickDay = null;
  const nowM = osaka().getUTCHours() * 60 + osaka().getUTCMinutes();
  for (let k = nowM >= 1200 ? 1 : 0, made = 0; made < 5; k++) {
    const d = osaka(k); if (d.getUTCDay() === 3) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hl-day'; b.dataset.day = iso(d); b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `${k === 0 ? 'today' : DAYS[d.getUTCDay()]}<b>${d.getUTCDate()}</b>`;
    daysEl.appendChild(b); made++;
  }
  const choose = (day) => { pickDay = day; $$('.hl-day', daysEl).forEach((x) => x.setAttribute('aria-pressed', x.dataset.day === day)); };
  daysEl.addEventListener('click', (e) => { const b = e.target.closest('.hl-day'); if (b) { choose(b.dataset.day); err.textContent = ''; } });

  const slotLine = $('.js-slot');
  if (visit && visit.day >= iso(osaka())) {
    slotLine.innerHTML = `you have a floor slot: ${pretty(visit.day)} · ${visit.time}. the pile will be on the floor when you get there.`;
    if ($(`[data-day="${visit.day}"]`, daysEl)) choose(visit.day);
    if (visit.name) form.elements.who.value = visit.name;
  } else slotLine.innerHTML = `no floor slot yet. <a href="visit.html#book">book one</a> and we'll have the camera down too.`;

  function paintHold() {
    const h = store.get('hold', null);
    const live = h && addOpen(h.from, 3) >= iso(osaka());
    form.hidden = !!live; ticket.hidden = !live;
    if (!live) return;
    $('.js-tk-name').textContent = h.who;
    $('.js-tk-n').textContent = `${items.length} · ${items.map((x) => PAIRS[x.id].name + (x.size ? ' ' + x.size : '')).join(', ') || '—'}`;
    $('.js-tk-from').textContent = pretty(h.from) + ', 12:00';
    $('.js-tk-until').textContent = pretty(addOpen(h.from, 3)) + ', 21:00';
    $('.js-tk-no').textContent = h.no;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const who = form.elements.who.value.trim();
    if (!who) { form.elements.who.focus(); return (err.textContent = 'a name for the box. any name.'); }
    if (!pickDay) return (err.textContent = 'pick the day you come.');
    if (items.some((x) => !x.size)) return (err.textContent = 'one box has no size. pick it on the label.');
    store.set('hold', { who: who.replace(/[<>&"]/g, ''), from: pickDay, no: 'H' + (Math.floor(Math.random() * 9000) + 1000) });
    err.textContent = '';
    paintHold();
    if (ON) {
      G.fromTo(ticket, { y: -80, rotate: -8, opacity: 0 }, { y: 0, rotate: -1.5, opacity: 1, duration: 0.7, ease: 'bounce.out' });
      G.fromTo('.tk-stamp', { scale: 3, opacity: 0, rotate: 30 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.4, delay: 0.6, ease: 'back.out(2)' });
    }
  });
  $('.js-unhold').addEventListener('click', () => { store.set('hold', null); paintHold(); });

  paint();

  /* ═══════════ motion ═══════════ */
  LA.ready();
  $$('.reg').forEach((el, i) => LA.reg(el, { from: 22, now: i === 0, delay: i === 0 ? 0.3 : 0 }));
  if (!ON) return;

  /* the lid comes off, then the words */
  G.timeline()
    .fromTo('.xop-lid', { rotate: 0, y: 0 }, { rotate: -4, y: -30, duration: 0.6, ease: 'power3.out' }, 0.1)
    .to('.xop-lid', { rotate: 0, y: 0, duration: 0.9, ease: 'bounce.out' }, 0.75)
    .fromTo('.xop-t span', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.12 }, 0.2)
    .fromTo('.xop-row > *', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, 0.6)
    .fromTo('.xop-total', { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2.4)' }, 0.9);

  /* the boxes drop onto the pile, bottom one first */
  const boxes = [...stack.children];
  if (boxes.length) {
    G.set(boxes, { y: -innerHeight, opacity: 0 });
    ScrollTrigger.create({
      trigger: stack, start: 'top 80%', once: true,
      onEnter: () => G.to(boxes, { y: 0, opacity: 1, duration: 0.8, ease: 'bounce.out', stagger: 0.16 }),
    });
  }
})();
