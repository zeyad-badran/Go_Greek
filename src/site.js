(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], G = window.GG;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, rtl = document.dir === 'rtl', dir = rtl ? -1 : 1;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('gg-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('gg-' + k, JSON.stringify(v)); } catch {} } };
  const toast = m => { const t = $('.toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); };

  // ── Country and prices
  let country = store.get('country', 'US'); if (!G.countries[country]) country = 'US';
  const money = n => new Intl.NumberFormat(G.lang === 'ar' ? 'ar-u-nu-latn' : 'en', { style: 'currency', currency: G.countries[country].cur, currencyDisplay: 'narrowSymbol' }).format(n);
  const priceOf = p => p && p[country] != null ? p[country] : null;
  function paint() {
    $$('[data-prices]').forEach(e => { const v = priceOf(JSON.parse(e.dataset.prices)); e.textContent = v == null ? G.t.instore : ('from' in e.dataset ? G.t.from + ' ' : '') + money(v); });
    $$('[data-us]').forEach(e => e.hidden = country !== 'US'); $$('[data-notus]').forEach(e => e.hidden = country === 'US'); $$('[data-country]').forEach(s => s.value = country);
    document.dispatchEvent(new Event('country'));
  }
  $$('[data-country]').forEach(s => s.addEventListener('change', () => { country = s.value; store.set('country', country); paint(); }));

  // ── Dialogs
  document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o) { $('#' + o.dataset.open).showModal(); return; } const d = e.target.closest('dialog'); if (d && (e.target === d || e.target.closest('[data-close]'))) d.close(); });
  $$('.flavor').forEach(b => b.addEventListener('click', () => { const f = JSON.parse(b.dataset.flavor), d = $('#flavor'); $('[data-f-swirl]', d).replaceChildren($('svg', b).cloneNode(true)); $('[data-f-name]', d).textContent = f.name; $('[data-f-note]', d).textContent = f.note; $('[data-f-note]', d).hidden = !f.note; $('[data-f-kind]', d).textContent = f.kind; $('[data-f-al]', d).textContent = f.al || '—'; $('[data-f-al]', d).parentElement.hidden = !f.al; d.showModal(); }));

  // ── Bag (only when ordering is on)
  const bag = { items: store.get('bag', []), save() { store.set('bag', this.items); this.draw(); }, draw() { if (!G.ordering) return; $$('[data-bag-count]').forEach(e => e.textContent = this.items.length); const l = $('[data-bag-list]'); l.replaceChildren(...this.items.map((it, i) => { const li = document.createElement('li'), v = priceOf(it.p); for (const [t, x] of [['strong', it.name], ['span', v == null ? G.t.instore : money(v)], ['span', it.detail]]) { const n = document.createElement(t); n.textContent = x; li.append(n); } const b = document.createElement('button'); b.textContent = G.t.remove; b.setAttribute('aria-label', `${G.t.remove} ${it.name}`); b.onclick = () => { this.items.splice(i, 1); this.save(); }; li.append(b); return li; })); $('[data-bag-empty]').hidden = !!this.items.length; $('[data-checkout]').hidden = !this.items.length; const vs = this.items.map(i => priceOf(i.p)); $('[data-bag-total]').textContent = this.items.length ? `${G.t.total}: ${vs.includes(null) ? G.t.instore : money(vs.reduce((a, b) => a + b, 0))}` : ''; }, add(i) { this.items.push(i); this.save(); toast(G.t.added); } };
  $$('[data-add]').forEach(b => b.addEventListener('click', () => bag.add(JSON.parse(b.dataset.add)))); document.addEventListener('country', () => bag.draw());

  // ── Header hides on the way down
  let last = 0; addEventListener('scroll', () => { const y = scrollY; $('.top').classList.toggle('away', y > 300 && y > last); last = y; }, { passive: true });

  // ── Bowl picker
  const tabs = $$('.bowl-list [role=tab]'); const pick = (t, focus) => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); if (focus) t.focus(); if (!calm && window.gsap) { const p = $('#' + t.getAttribute('aria-controls')); gsap.fromTo($('img', p), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, ease: 'power3.inOut', overwrite: true }); gsap.fromTo($('li', p), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .03, delay: .35, overwrite: true }); } };
  tabs.forEach((t, i) => { t.addEventListener('click', () => pick(t)); t.addEventListener('keydown', e => { const n = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (n) { e.preventDefault(); pick(tabs[(i + n + tabs.length) % tabs.length], true); } }); });

  // ── Plain to finished slider
  const mk = $('.mk-view'); const mkSet = v => $('.mk-cups', mk).style.setProperty('--v', v + '%'); let mkTouched = false; if (mk) $('input', mk).addEventListener('input', e => { mkTouched = true; mkSet(e.target.value); });

  // ── Menu: allergen filter and section marker
  const av = $('.avoid'); if (av) av.addEventListener('change', () => { const no = $$('input:checked', av).map(i => i.value), c = $$('.card[data-all]'); let n = 0; c.forEach(x => { const h = no.some(a => x.dataset.all.split(' ').includes(a)); x.hidden = h; n += !h; }); $('output', av).textContent = no.length ? `${n} / ${c.length}` : ''; window.ScrollTrigger?.refresh(); });
  if ($('.jump')) { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$('.jump a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))), { rootMargin: '-30% 0px -60%' }); $$('.menu>section[id]').forEach(s => io.observe(s)); }

  // ── Shop gallery
  $$('.thumbs button').forEach(b => b.addEventListener('click', () => { const m = $('.main img'); m.src = b.dataset.src; m.width = b.dataset.w; m.height = b.dataset.h; $$('.thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (!calm) m.animate([{ opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1 }], { duration: 450, easing: 'ease-out' }); }));

  // ── Email forms
  $$('.mail').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const rows = $$('label', f).map(l => { const i = $('input,textarea', l); return i.value ? `${l.firstChild.textContent.trim()}: ${i.value}` : ''; }).filter(Boolean); location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent(document.title)}&body=${encodeURIComponent(rows.join('\n'))}`; }));

  // ── Store finder
  const map = $('#map'); if (map) {
    const arts = $$('.slist article'), dots = $$('circle', map), btns = $$('.filters button'), q = $('#q'); let c = '', box = { x: 0, y: 30, w: 1000, h: 390 };
    const set = () => { map.setAttribute('viewBox', `${box.x} ${box.y} ${box.w} ${box.h}`); const phone = innerWidth < 800; dots.forEach(d => d.setAttribute('r', (phone ? 11 : 6) * box.w / 1000)); };
    const go = () => { const s = q.value.trim().toLowerCase(); let n = 0; arts.forEach(a => { const on = (!c || a.dataset.c === c) && a.dataset.s.includes(s); a.hidden = !on; n += on; const d = dots.find(d => d.dataset.id === a.id); d.classList.toggle('dim', !on); }); $('[data-n]').textContent = `${n} ${G.t.stores}`; $('.nores').hidden = !!n; };
    const zoom = () => { const v = c ? G.countries[c].view : null, t = v ? { x: v[0], y: v[1], w: v[2], h: v[2] * .39 } : { x: 0, y: 30, w: 1000, h: 390 }; if (calm || !window.gsap) { Object.assign(box, t); set(); } else gsap.to(box, { ...t, duration: 1.3, ease: 'power3.inOut', onUpdate: set, overwrite: true }); };
    btns.forEach(b => b.addEventListener('click', () => { window.gsap?.killTweensOf(dots); c = b.dataset.c; btns.forEach(x => x.setAttribute('aria-pressed', x === b)); zoom(); go(); })); q.addEventListener('input', go);
    dots.forEach(d => d.addEventListener('click', () => { const a = document.getElementById(d.dataset.id); a.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }));
    arts.forEach(a => { const d = dots.find(d => d.dataset.id === a.id); a.addEventListener('pointerenter', () => d.classList.add('hot')); a.addEventListener('pointerleave', () => d.classList.remove('hot')); }); set(); go();
  }

  // ── Cup builder
  const form = $('.opts'); if (form) {
    const B = window.GGB, box = $('.cupbox'), cup = $('.cup', box), pcs = $('.pieces', box), placed = new Map();
    // where toppings can land on each photo, in fractions of the photo
    const Z = { frozen: { top: .13, bot: .37, w0: .1, w1: .34, cx: .5 }, classic: { top: .05, bot: .19, w0: .3, w1: .36, cx: .5 } };
    const rnd = s => { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); };
    const multi = ['#d5273a', '#f7b21b', '#4c92cc', '#8dbb3c', '#f08a3c'], src = n => cup.src.replace(/[^/]+$/, n + '.webp');
    const svg = (sh, col, i) => { const c = col === 'multi' ? multi[i % 5] : col, g = `g${Math.random().toString(36).slice(2)}`, sh2 = `<defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0c08" stop-opacity=".42"/></radialGradient></defs>`, two = d => `<path d="${d}" fill="${c}"/><path d="${d}" fill="url(#${g})"/>`;
      const s = { berry: () => two('M50 8c26 0 42 18 40 42S70 92 50 92 12 74 10 50 24 8 50 8Z') + [[34, 34], [54, 28], [70, 44], [44, 52], [62, 64], [36, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff" fill-opacity=".14"/>`).join(''), slice: () => two('M50 6C74 4 92 24 86 48 80 72 62 94 50 94S20 72 14 48C8 24 26 4 50 6Z') + '<path d="M50 24c12 0 20 10 17 23S56 74 50 74 36 60 33 47s5-23 17-23Z" fill="#ffd9d4" fill-opacity=".75"/>', cube: () => two('M18 32 52 14l32 16v38L52 88 18 70Z') + '<path d="M18 32 52 46l32-16M52 46v42" stroke="#0003" stroke-width="3" fill="none"/>', disc: () => two('M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84Z') + '<circle cx="50" cy="50" r="13" fill="#f4f3cf"/><g fill="#222">' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<circle cx="${50 + 22 * Math.cos(k * .785)}" cy="${50 + 22 * Math.sin(k * .785)}" r="3"/>`).join('') + '</g>', nut: () => two('M20 60C18 34 44 10 70 14c18 4 18 30 6 50S24 92 20 60Z'), flake: () => two('M8 58C30 34 60 26 92 34c-12 20-46 36-84 24Z'), crumb: () => two('M22 34 48 18l30 14 6 30-26 20-34-8Z'), seed: () => two('M50 28c12 0 18 10 18 22S60 72 50 72 32 62 32 50s6-22 18-22Z'), chip: () => two('M50 14c8 18 34 30 34 50 0 14-16 20-34 20S16 78 16 64c0-20 26-32 34-50Z'), drop: () => two('M50 18a32 32 0 1 1 0 64 32 32 0 0 1 0-64Z') }[sh]; return `<svg viewBox="0 0 100 100" width="100%">${sh2}${s()}</svg>`; };
    const size = { berry: 8, slice: 11, cube: 8.5, disc: 11, nut: 8, flake: 8, crumb: 4.5, seed: 3, chip: 5.5, drop: 5, photo: 9.5 }, count = { berry: 5, slice: 5, cube: 6, disc: 4, nut: 6, flake: 9, crumb: 14, seed: 20, chip: 11, drop: 10, photo: 5 };
    const base = () => form.base.value, flavor = () => $(`[name=f-${base()}]:checked`, form);
    function lay(id, el, pop) { placed.get(id)?.forEach(n => n.remove()); const z = Z[base()], r = rnd(id), sh = el.dataset.shape, ns = [];
      if (sh === 'drizzle') { const d = document.createElement('div'); const fr = base() === 'frozen'; d.style.cssText = `left:${z.cx * 100}%;top:${(z.top + z.bot) / 2 * 100}%;width:${z.w1 * 170}%`; d.innerHTML = `<svg viewBox="0 0 200 ${fr ? 150 : 70}" width="100%" style="overflow:visible"><path pathLength="1" d="${fr ? 'M96-8c-26 14-34 24-10 32s62 10 46 30-86 6-94 26 112 16 124 36' : 'M6 40C40 0 50 70 80 30s34 40 60 4 34 34 54 0'}" fill="none" stroke="${el.dataset.col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="0" opacity=".93"/></svg>`; ns.push(d); }
      else for (let i = 0; i < count[sh]; i++) { const t = Math.sqrt(r()), y = z.top + (z.bot - z.top) * t, w = z.w0 + (z.w1 - z.w0) * t, x = z.cx + (r() * 2 - 1) * w, n = document.createElement('div'); n.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${size[sh] * (.85 + r() * .3)}%;z-index:${Math.round(y * 100)}`; n.innerHTML = sh === 'photo' ? `<img src="${src(el.dataset.col)}" alt="">` : svg(sh, el.dataset.col, i); n.firstChild.style.rotate = `${r() * 360 | 0}deg`; ns.push(n); }
      pcs.append(...ns); placed.set(id, ns); if (pop && !calm && window.gsap) { if (sh === 'drizzle') gsap.from($('path', ns[0]), { strokeDashoffset: 1, duration: 1, ease: 'power1.inOut' }); else gsap.from(ns, { y: () => -box.clientHeight * .7, rotation: () => gsap.utils.random(-200, 200), opacity: 0, duration: .75, ease: 'bounce.out', stagger: .035 }); } }
    let current; const calc = () => { const b = base(), f = flavor(), tops = $$('[name=top]:checked', form); let p, sz; if (b === 'frozen') { const v = priceOf(B.oz); p = v == null ? null : v * form.oz.value; sz = `${form.oz.value} ${G.t.oz}`; } else { const s = $('[name=size]:checked', form); p = priceOf(JSON.parse(s.dataset.p)); sz = s.dataset.n; }
      tops.forEach(t => { const v = priceOf(JSON.parse(t.dataset.p)); p = p == null || v == null ? null : p + v; }); const sep = G.lang === 'ar' ? '، ' : ', ', name = $(`[name=base][value=${b}]+span`, form).textContent, list = tops.map(t => t.dataset.n).join(sep) || G.t.none; const al = [...new Set([B.milk, ...tops.flatMap(t => t.dataset.al.split('|').filter(Boolean))])].join(sep);
      $('output', form).textContent = `${form.oz.value} ${G.t.oz}`; $('[data-sum]').textContent = `${f.dataset.n}${sep}${sz}: ${list}`; $('[data-sum-al]').textContent = `${B.alLabel}: ${al}`; $('[data-sum-total]').textContent = p == null ? G.t.instore : money(p); current = { name: `${name}: ${f.dataset.n}`, detail: `${sz}${sep}${list}`, p: p == null ? {} : { [country]: +p.toFixed(2) } }; };
    const swap = anim => { const f = flavor(); cup.src = f.dataset.img; box.style.aspectRatio = `${f.dataset.w}/${f.dataset.h}`; $$('[data-base]', form).forEach(s => s.hidden = s.dataset.base !== base()); $$('[name=top]:checked', form).forEach(t => lay(t.value, t)); if (anim && !calm && window.gsap) gsap.fromTo(box, { scale: .86, rotation: -5 * dir }, { scale: 1, rotation: 0, duration: .8, ease: 'elastic.out(1,.55)', overwrite: true }); calc(); };
    form.addEventListener('change', e => { const t = e.target; if (t.name === 'top') { if (t.checked) lay(t.value, t, true); else { placed.get(t.value)?.forEach(n => n.remove()); placed.delete(t.value); } calc(); } else if (t.name === 'base' || t.name.startsWith('f-')) swap(true); else calc(); }); form.addEventListener('input', e => e.target.name === 'oz' && calc()); form.addEventListener('submit', e => e.preventDefault()); document.addEventListener('country', calc);
    $('[data-build-copy]').addEventListener('click', async () => { try { await navigator.clipboard.writeText(`Go Greek\n${current.name}\n${current.detail}`); toast(G.t.copied); } catch { toast(G.t.copyfail); } }); $('[data-build-add]')?.addEventListener('click', () => bag.add({ ...current })); $('[data-build-reset]').addEventListener('click', () => { form.reset(); placed.forEach(n => n.forEach(x => x.remove())); placed.clear(); swap(true); }); swap();
  }
  paint();

  // ── Nutrition: numbers count up, the ring draws around the cup, and the cup grows with the size you choose
  const nuB = $('.nutri'); if (nuB) {
    const rows = JSON.parse(nuB.dataset.nutri), arcs = $$('.nu-ring svg circle:not(.n0)', nuB), cup = $('.nu-ring img', nuB), btns = $$('.nu-size button', nuB), many = rows.length > 1, move = !calm && window.gsap;
    const scaleOf = i => many ? .74 + .26 * i / (rows.length - 1) : 1, flat = i => ({ c: rows[i].c, g0: rows[i].g[0], g1: rows[i].g[1], g2: rows[i].g[2] });
    const now = { ...flat(0), ring: 1, row: 0 };
    const show = () => { const s = rows[now.row].s; $('[data-nc]', nuB).textContent = Math.round(now.c); let at = 0; [0, 1, 2].forEach(i => { $$('[data-ng]', nuB)[i].textContent = Math.round(now['g' + i]); $$('[data-ns]', nuB)[i].textContent = Math.round(s[i] * now.ring); $$('.nu-list i', nuB)[i].style.setProperty('--w', s[i] / 100 * now.ring); arcs[i].style.strokeDasharray = `${Math.max(0, Math.min(s[i] - 1, now.ring * 100 - at))} 100`; arcs[i].style.strokeDashoffset = -at; at += s[i]; }); };
    const go = (i, first) => { now.row = i; btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); if (!move) { Object.assign(now, flat(i)); cup.style.scale = scaleOf(i); return show(); }
      gsap.killTweensOf([now, cup]); if (first) Object.assign(now, { c: 0, g0: 0, g1: 0, g2: 0 }); now.ring = 0; gsap.to(now, { ...flat(i), duration: first ? 1.9 : 1, ease: 'power3.out', onUpdate: show }); gsap.to(now, { ring: 1, duration: first ? 1.9 : 1.2, ease: 'power2.inOut', onUpdate: show });
      if (first) gsap.fromTo(cup, { y: 150, rotation: -9 * dir, scale: scaleOf(i) * .7, opacity: 0 }, { y: 0, rotation: 0, scale: scaleOf(i), opacity: 1, duration: 1.3, ease: 'expo.out' }); else gsap.to(cup, { y: 0, rotation: 0, opacity: 1, scale: scaleOf(i), duration: 1, ease: 'power3.inOut' }); };
    btns.forEach((b, i) => b.addEventListener('click', () => go(i)));
    if (move) { gsap.registerPlugin(ScrollTrigger); Object.assign(now, { c: 0, g0: 0, g1: 0, g2: 0, ring: 0 }); show(); gsap.set(cup, { opacity: 0 }); let done = false; const start = () => { if (!done) { done = true; go(0, true); } }; ScrollTrigger.create({ trigger: '.nu-ring', start: 'top 72%', once: true, onEnter: start }); btns.forEach(b => b.addEventListener('click', () => { done = true; }));
      gsap.from($$('.nutri h2,.nu-est,.nu-size,.nu-one'), { x: -50 * dir, opacity: 0, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.nutri', start: 'top 65%' } }); gsap.from($$('.nu-list>div'), { x: 60 * dir, opacity: 0, stagger: .14, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.nu-list', start: 'top 82%' } }); gsap.fromTo('.nu-ring', { yPercent: 7 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: '.nutri', start: 'top bottom', end: 'bottom top', scrub: true } }); }
    else go(0);
  }

  // ── Motion
  if (calm || !window.gsap) return; gsap.registerPlugin(ScrollTrigger); const st = (t, o = {}) => ({ trigger: t, start: 'top bottom', end: 'bottom top', scrub: true, ...o });
  const phone = innerWidth <= 800;
  if ($('.open')) {
    gsap.timeline({ defaults: { ease: 'power3.out' } }).from('.open-pic', { opacity: 0, duration: .9 }, 0).from('.open-copy>*', { y: 26, opacity: 0, duration: .9, stagger: .1 }, .1);
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.open', start: 'top top', end: () => '+=' + innerHeight * 1.3, pin: '.open-stage', scrub: .5, invalidateOnRefresh: true } })
      .to('.open-pic', { '--t': '0%', '--r': '0%', '--l': '0%', '--c': '0vw', duration: 1, ease: 'power1.inOut' }, 0).to('.open-pic img', { x: 0, y: 0, xPercent: 0, yPercent: 0, duration: 1, ease: 'power1.inOut' }, 0)
      .to('.open-pic', { '--shade': 1, duration: .4 }, .7).fromTo('.open-line', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .35 }, .85).to({}, { duration: .3 });
  }
  const fv = $('.fv'); if (fv) { fv.classList.add('on'); const as = $$('article', fv), bg = ['#e6edf1', '#ead9b4', '#35241d', '#efe8cf'], fg = ['#16214a', '#16214a', '#fbf3e8', '#16214a'];
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: .7 }, scrollTrigger: { trigger: fv, start: 'top top', end: () => '+=' + innerHeight * 3.2, pin: '.fv-stage', scrub: .5, invalidateOnRefresh: true } });
    as.forEach((a, i) => { if (!i) return; const p = as[i - 1], at = i - .45; tl.fromTo($('.fv-cup', a), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, at).fromTo($('.fv-cup', p), { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', immediateRender: false }, at).to(fv, { backgroundColor: bg[i], color: fg[i] }, at).to($('h3 span', p), { yPercent: -115 }, at).fromTo($('h3 span', a), { yPercent: 115 }, { yPercent: 0 }, at).to($('p', p), { opacity: 0, duration: .25 }, at).fromTo($('p', a), { opacity: 0 }, { opacity: 1, duration: .3 }, at + .4); }); tl.to({}, { duration: .35 }); }
  if (mk) { const o = { v: 8 }; mkSet(8); $('input', mk).value = 8; gsap.to(o, { v: 62, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: mk, start: 'top 60%' }, onUpdate: () => { if (!mkTouched) { mkSet(o.v); $('input', mk).value = o.v; } } }); }
  $$('.reveal-words').forEach(p => gsap.from($$('span', p), { opacity: .16, stagger: .1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true } }));
  $$('.story-t>img,.oil-pic img,.member>img').forEach(m => gsap.fromTo(m, { clipPath: 'inset(12% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 90%', end: 'top 15%', scrub: true } }));
  const sh = $('.shots'); if (sh && !phone) gsap.fromTo(sh, { scrollLeft: 0 }, { scrollLeft: () => dir * (sh.scrollWidth - sh.clientWidth) * .75, ease: 'none', scrollTrigger: { trigger: sh, start: 'top 75%', end: 'bottom top', scrub: .6 } }); if (sh) sh.style.scrollSnapType = phone ? '' : 'none';
  const ct = $('[data-count]'); if (ct) { const o = { n: 1 }; gsap.to(o, { n: +ct.dataset.count, duration: 1.8, ease: 'power2.out', onUpdate: () => ct.textContent = Math.round(o.n), scrollTrigger: { trigger: ct, start: 'top 85%' } }); }
  if ($('.spin')) { gsap.from('.spin', { y: 90, rotation: 12 * dir, scale: .85, duration: 1.1, ease: 'back.out(1.6)' }); gsap.from('.prod-t>*', { y: 30, opacity: 0, stagger: .08, duration: .7, ease: 'power3.out' }); gsap.from('.big-ings li', { y: 40, opacity: 0, stagger: .06, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.big-ings', start: 'top 88%' } }); }
  if ($('.page-h img')) gsap.from('.page-h img', { yPercent: 60, rotation: 10 * dir, duration: 1.1, ease: 'back.out(1.5)' });
  if ($('.sea')) {
    gsap.timeline({ defaults: { ease: 'power3.out' } }).from('.sea-cup img', { yPercent: 40, opacity: 0, duration: 1.3 }, .1).from('.sea h1 b', { yPercent: 110, duration: 1.1, stagger: .14 }, .35).from('.sea-hand img', { xPercent: 70 * dir, duration: 1.5 }, .6);
    const sc = { trigger: '.sea', start: 'top top+=90', end: 'bottom top', scrub: .4 };
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: sc }).to('.sea-cup', { scale: 1.16 }, 0).to('.sea-hand', { xPercent: 34 * dir, yPercent: -46 }, 0).to('.sea h1', { y: () => -innerHeight * .16 }, 0);
  }
  $$('.chapters section').forEach(s => { gsap.from($('img', s), { y: 110, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 30%', scrub: true } }); gsap.from($$('h2,p', s), { y: 50, opacity: 0, stagger: .12, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 60%' } }); });
  $$('.time li,.collabs li,.steps>div').forEach(l => gsap.from(l, { y: 60, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 90%' } }));
  if ($('#map')) gsap.from('#map circle', { attr: { r: 0 }, duration: .7, stagger: .03, ease: 'back.out(3)', delay: .3 });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
