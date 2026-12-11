/* ═══════════════════════════════════════════════════════════════
   LOW ANGLE vol.04 — pairs (p.008–015)
   the whole shelf with a stock chart per size (◎ ○ △ ×),
   filter by brand and by your size, the cards re-shelve themselves,
   price stamps, + box with the size you picked
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, store } = LA;
  const G = window.gsap;
  const ON = !!G && !RM;
  if (G && window.Flip) G.registerPlugin(Flip);

  /* the shelf. img: the cut-out in img/PAIRS (webp, png or jpg) */
  const PAIRS = [
    { no: 1, id: 'muse', brand: 'nike', name: 'air max muse', col: 'green chrome', price: 24200, min: 22, max: 27, tries: 412, img: 'air-max-muse', tag: ['残りわずか', 'only a few left'], low: true },
    { no: 2, id: '1906', brand: 'new balance', name: '1906r', col: 'silver / cream', price: 22000, min: 22.5, max: 30, tries: 355, img: '1906r' },
    { no: 3, id: 'm66', brand: 'onitsuka tiger', name: 'mexico 66', col: 'yellow / black', price: 13200, min: 22, max: 29, tries: 241, img: 'mexico-66', tag: ['定番', 'the classic'] },
    { no: 4, id: '1130', brand: 'asics', name: 'gel-1130', col: 'cream / silver', price: 16500, min: 23, max: 29, tries: 187, img: 'gel-1130' },
    { no: 5, id: 'xt6', brand: 'salomon', name: 'xt-6', col: 'black / phantom', price: 27500, min: 23, max: 30, tries: 298, img: 'xt-6', tag: ['NEW', 'in tuesday'] },
    { no: 6, id: 'oldskool', brand: 'vans', name: 'old skool', col: 'black / white', price: 8800, min: 22, max: 30, tries: 164, img: 'old-skool' },
    { no: 7, id: 'samba', brand: 'adidas', name: 'samba og', col: 'white / green', price: 15400, min: 22, max: 29, tries: 233, img: 'samba' },
    { no: 8, id: 'shox', brand: 'nike', name: 'shox tl', col: 'black / silver', price: 29700, min: 24, max: 30, tries: 141, img: 'shox-tl', tag: ['Y2K', 'back from 2003'] },
    { no: 9, id: '9060', brand: 'new balance', name: '9060', col: 'rain cloud grey', price: 24200, min: 22.5, max: 29, tries: 276, img: '9060' },
    { no: 10, id: '2160', brand: 'asics', name: 'gt-2160', col: 'white / pure silver', price: 17600, min: 22.5, max: 29, tries: 119, img: 'gt-2160' },
    { no: 11, id: 'chuck70', brand: 'converse', name: 'chuck 70 hi', col: 'black', price: 11000, min: 22, max: 30, tries: 98, img: 'chuck-70' },
  ];
  const TONES = ['m', 'c', 'b', 'r', 'p', 'c', 'm', 'r', 'b', 'm', 'p'];
  const yen = (n) => '¥' + n.toLocaleString('en-US');
  const sizesOf = (p) => { const s = []; for (let v = p.min; v <= p.max; v += 0.5) if (v <= 28 || v % 1 === 0) s.push(v); return s; };

  /* stock marks: the same every visit (seeded), the muse is nearly gone */
  const stock = (p) => {
    const r = LA.rng(p.no * 97 + 13), out = {};
    sizesOf(p).forEach((s) => {
      const x = r() + (p.low ? 0.35 : 0);
      out[s] = x > 0.92 ? '×' : x > 0.72 ? '△' : x > 0.42 ? '○' : '◎';
    });
    return out;
  };

  /* ═══════════ render the shelf ═══════════ */
  const grid = $('.js-grid');
  const ad = $('.ad'); grid.appendChild(ad);
  const cards = PAIRS.map((p, i) => {
    p.stock = stock(p);
    const el = document.createElement('article');
    el.className = `pr pr--${TONES[i]}`;
    el.dataset.id = p.id;
    el.innerHTML = `
      <div class="slot slot--shoe pr-ph" data-img="PAIRS/${p.img}.webp" data-note="${p.brand} ${p.name} ${p.col}, side view cut-out"></div>
      <p class="pr-no">${String(p.no).padStart(2, '0')}</p>
      ${p.tag ? `<p class="pr-tag">${p.tag[0]}<small>${p.tag[1]}</small></p>` : ''}
      <div class="pr-info">
        <p class="pr-brand">${p.brand}</p>
        <h2 class="pr-name">${p.name}</h2>
        <p class="pr-col mono">${p.col} · ${p.tries} try-ons</p>
      </div>
      <button class="pr-price burst" type="button" data-cur="into the box"><span>${yen(p.price)}<small>pick a size</small></span></button>
      <div class="pr-sizes" role="group" aria-label="${p.name} sizes">
        ${sizesOf(p).map((s) => `<button class="sz${p.stock[s] === '×' ? ' is-gone' : ''}" type="button" data-s="${s}" ${p.stock[s] === '×' ? 'disabled' : ''} data-cur="${p.stock[s] === '△' ? 'last ones' : s + ' cm'}"><span>${s}</span><b>${p.stock[s]}</b></button>`).join('')}
      </div>`;
    grid.appendChild(el);
    LA.slot($('.slot', el));
    p.el = el;
    return el;
  });
  $$('.burst', grid).forEach((b, i) => { b.style.clipPath = LA.star(16 + (i % 3) * 2, 39, 40 + i * 11); b.classList.add('is-cut'); });
  $$('.js-count').forEach((e) => (e.textContent = PAIRS.length));

  /* ═══════════ pick a size, put it in the box ═══════════ */
  const inBox = LA.box();
  PAIRS.forEach((p) => {
    const el = p.el, price = $('.pr-price', el), lab = $('.pr-price small', el);
    let size = null;
    const setSize = (s) => {
      size = s;
      $$('.sz', el).forEach((b) => b.classList.toggle('is-on', +b.dataset.s === s));
      if (!price.classList.contains('is-in')) lab.textContent = s ? `+ box · ${s}` : 'pick a size';
    };
    p.setSize = setSize;
    const had = inBox.find((x) => x.split('@')[0] === p.id);
    if (had) { price.classList.add('is-in'); lab.textContent = 'in the box ✓'; }
    $$('.sz', el).forEach((b) => b.addEventListener('click', () => { setSize(+b.dataset.s); ON && G.fromTo(b, { y: -6 }, { y: 0, duration: 0.4, ease: 'bounce.out' }); }));
    price.addEventListener('click', () => {
      if (!size) {
        lab.textContent = 'pick a size ↓';
        ON && G.fromTo($('.pr-sizes', el), { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.4, .25)' });
        return;
      }
      LA.addToBox(`${p.id}@${size}`);
      price.classList.add('is-in'); lab.textContent = `in the box ✓ ${size}`;
      ON && G.fromTo(price, { scale: 1.5 }, { scale: 1, duration: 0.55, ease: 'elastic.out(1.2, .35)' });
    });
  });

  /* ═══════════ toolbar: brand chips, my size, order ═══════════ */
  const brands = ['all', ...new Set(PAIRS.map((p) => p.brand))];
  const bw = $('.tb-brands');
  bw.innerHTML = brands.map((b, i) => `<button class="chip${i ? '' : ' is-on'}" type="button" data-b="${b}" data-cur="${b}">${b}</button>`).join('');
  const sizeSel = $('.js-size'), sortSel = $('.js-sort');
  const all = [...new Set(PAIRS.flatMap(sizesOf))].sort((a, b) => a - b);
  sizeSel.insertAdjacentHTML('beforeend', all.map((s) => `<option value="${s}">${s} cm</option>`).join(''));
  const saved = store.get('size', '');
  if (saved && all.includes(+saved)) sizeSel.value = saved;
  let brand = 'all';

  const apply = (animate = true) => {
    const s = sizeSel.value ? +sizeSel.value : null;
    const order = [...PAIRS].sort((a, b) => sortSel.value === 'lo' ? a.price - b.price : sortSel.value === 'hi' ? b.price - a.price : sortSel.value === 'try' ? b.tries - a.tries : a.no - b.no);
    const state = animate && ON && window.Flip ? Flip.getState(cards) : null;
    let shown = 0;
    order.forEach((p) => {
      const okB = brand === 'all' || p.brand === brand;
      const okS = !s || (p.stock[s] && p.stock[s] !== '×');
      const vis = okB && okS;
      p.el.classList.toggle('is-out', !vis);
      if (vis) shown++;
      grid.appendChild(p.el);
      if (s && okS) p.setSize(s);
    });
    grid.appendChild(ad);
    $('.js-shown').textContent = shown;
    document.body.classList.toggle('is-filtered', shown < PAIRS.length);
    document.body.classList.toggle('is-empty', !shown);
    /* filtered from further down: go back up to the top of the shelf so you see what's left */
    if (animate && grid.getBoundingClientRect().top < 0 && LA.lenis) LA.lenis.scrollTo(grid, { offset: -($('.tb').offsetHeight + $('.hd').offsetHeight + 24), duration: 0.8 });
    if (state) Flip.from(state, {
      /* no absolute: the shelf keeps its real height while the cards slide, so nothing below rides up under them */
      duration: 0.65, ease: 'power3.inOut', stagger: 0.025, nested: true, prune: true,
      onEnter: (els) => G.fromTo(els, { scale: 0.4, opacity: 0, rotation: -8 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.6)' }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  };
  bw.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    brand = b.dataset.b;
    $$('.chip', bw).forEach((c) => c.classList.toggle('is-on', c === b));
    apply();
  });
  sizeSel.addEventListener('change', () => { store.set('size', sizeSel.value); apply(); });
  sortSel.addEventListener('change', () => apply());
  apply(false);

  /* the toolbar sits right under the header, whatever height the header wraps to */
  const setH = () => document.documentElement.style.setProperty('--hdh', $('.hd').offsetHeight + 'px');
  setH(); addEventListener('resize', setH);

  /* ═══════════ motion ═══════════ */
  LA.ready();
  $$('.reg').forEach((el, i) => LA.reg(el, { from: 22, now: i === 0, delay: i === 0 ? 0.2 : 0 }));
  if (ON) {
    G.timeline()
      .fromTo('.op-t span', { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: 'expo.out' }, 0)
      .fromTo('.op-kana', { scale: 2, opacity: 0, rotation: 20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, 0.45)
      .fromTo('.op-lede, .op-n', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.5)
      .fromTo('.legend', { rotation: -14, y: 60, opacity: 0 }, { rotation: -3, y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }, 0.65)
      .fromTo('.legend li', { scale: 0 }, { scale: 1, duration: 0.3, stagger: 0.07, ease: 'back.out(2.6)' }, 0.95)
      .fromTo('.op-burst', { scale: 0, rotation: -120 }, { scale: 1, rotation: 14, duration: 0.5, ease: 'back.out(2.2)' }, 0.9);

    /* the pairs drop on the page, then the price gun goes chk-chk down the shelf */
    const live = cards.filter((c) => !c.classList.contains('is-out'));
    G.set(live, { y: -60, opacity: 0, rotation: (i) => [-5, 4, -3, 6][i % 4] });
    ScrollTrigger.batch(live, {
      start: 'top 90%', once: true,
      onEnter: (b) => b.forEach((c, i) => G.timeline({ delay: i * 0.1 })
        .to(c, { y: 0, opacity: 1, rotation: 0, duration: 0.55, ease: 'back.out(1.4)' })
        .fromTo($('.pr-price', c), { scale: 0, rotation: -110 }, { scale: 1, rotation: 10, duration: 0.4, ease: 'back.out(2.4)' }, '-=0.15')
        .fromTo($$('.sz b', c), { scale: 0 }, { scale: 1, duration: 0.25, stagger: 0.02, ease: 'back.out(3)' }, '-=0.2')),
    });
    G.from('.fine li', { x: -40, opacity: 0, duration: 0.5, stagger: 0.08, scrollTrigger: { trigger: '.fine', start: 'top 80%', once: true } });
    G.timeline({ scrollTrigger: { trigger: '.bc', start: 'top 60%', once: true } })
      .fromTo('.bc-big span', { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.18 }, 0)
      .fromTo('.bc-mascot', { y: 120, opacity: 0, rotation: 8 }, { y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.5)' }, 0.5);
  }
})();
