(() => {
  const P = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const put = (id, html) => { $(id).innerHTML = html; };
  const ext = 'target="_blank" rel="noopener noreferrer"';

  /* stats (count-up) */
  put('#stats', P.metrics.map(m =>
    `<div class="stat rv"><b data-v="${esc(m.value)}">${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join(''));

  /* ventures */
  put('#ventures-grid', P.ventures.map(v => `
    <a class="card venture rv" href="${esc(v.link)}" ${ext}>
      <span class="meta">${esc(v.period)} · ${esc(v.role)}</span>
      <h4>${esc(v.name)}</h4>
      <p>${esc(v.line)}</p>
      <ul>${v.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <span class="go">Visit</span>
    </a>`).join(''));

  /* projects (research only; ventures hold the commercial ones) */
  const card = p => `
    <a class="card rv" href="${esc(p.link)}" ${ext}>
      <span class="meta">${esc(p.period)} · ${esc(p.status)}</span>
      <h4>${esc(p.title)}</h4>
      <p>${esc(p.subtitle)}</p>
      <p class="fund">${esc(p.role)}${p.funding ? ' · ' + esc(p.funding) : ''}</p>
      <span class="go">Details</span>
    </a>`;
  put('#projects-grid', P.projects.filter(p => !p.venture).map(card).join(''));

  /* publications */
  const pubs = P.publications;
  put('#pub-count', pubs.length);
  const types = ['All', 'Journal', 'Conference'];
  let type = 'All', expanded = false;
  const LIMIT = 8;
  const renderPubs = () => {
    const rows = pubs.filter(p => type === 'All' || p.type === type);
    put('#pub-list', rows.map((p, i) => {
      const t = p.doi ? `<a href="https://doi.org/${esc(p.doi)}" ${ext}>${esc(p.title)}</a>` : `<span>${esc(p.title)}</span>`;
      return `<li ${!expanded && i >= LIMIT ? 'hidden' : ''}><span class="y">${p.year}</span><span>${t}<span class="v">${esc(p.venue)} · ${esc(p.authors)}</span></span></li>`;
    }).join(''));
    const more = $('#pub-more');
    more.hidden = rows.length <= LIMIT;
    more.textContent = expanded ? 'Show less' : `Show all ${rows.length}`;
    document.querySelectorAll('#pub-filter .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.t === type));
  };
  put('#pub-filter', types.map(t => `<button class="chip" type="button" data-t="${t}" aria-pressed="false">${t}</button>`).join(''));
  $('#pub-filter').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    type = b.dataset.t; expanded = false; renderPubs();
  });
  $('#pub-more').addEventListener('click', () => { expanded = !expanded; renderPubs(); });
  renderPubs();

  /* list helper */
  const row = (when, what, sub) =>
    `<li class="rv"><span class="when">${esc(when)}</span><span class="what"><b>${what}</b>${sub ? `<span>${sub}</span>` : ''}</span></li>`;

  put('#teach-list', P.teaching.map(t => {
    const m = t.detail.match(/^(Since \d{4}|\d{4}(?:–\d{4})?)(?: · )?(.*)$/);
    const when = m ? m[1] : 'Annual', rest = m ? m[2] : t.detail;
    return row(when, `${esc(t.title)} <span style="display:inline;color:var(--mute);font-weight:400">· ${esc(t.organization)}</span>`, esc(rest));
  }).join(''));
  put('#sup-list', P.supervision.map(s => row(s.status, esc(s.name), esc(s.detail))).join(''));
  put('#svc-list', P.service.map(s => row(s.period, esc(s.role), esc(s.organization))).join(''));

  put('#exp-list', P.experience.map(e => row(e.period, `${esc(e.title)} · ${esc(e.organization)}`, esc(e.detail))).join(''));
  put('#deg-list', P.education.map(e => row(e.period, `${esc(e.degree)} · ${esc(e.organization)}`, esc(e.detail))).join(''));
  put('#pat-list', P.patents.map(p => row(p.date.replace('Priority ', ''), `<a href="${esc(p.link)}" ${ext}>${esc(p.title)}</a>`, esc(p.identifier))).join(''));
  put('#awd-list', P.awards.map(a => row(a.date, esc(a.title), `${esc(a.issuer)} · ${esc(a.detail)}`)).join(''));
  put('#skills', P.skills.map(s => `<span class="chip">${esc(s)}</span>`).join(''));

  /* connect */
  const L = P.links;
  const links = [['LinkedIn', L.linkedin], ['ORCID', L.orcid], ['ETIS', L.etis], ['GitHub', L.github], ['CogniFlow', L.company], ['TalTech Droplets', L.research]];
  put('#links', links.map(([n, h], i) => `<a class="btn ${i ? '' : 'btn-solid'}" href="${esc(h)}" ${ext}>${n} ↗</a>`).join(''));
  $('#year').textContent = new Date().getFullYear();

  /* reveal with stagger */
  const rv = [...document.querySelectorAll('.rv')];
  rv.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 6) * 0.06 + 's');
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.classList.contains('stat')) count(e.target.querySelector('b')); }
  }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  rv.forEach(el => io.observe(el));

  /* count-up: animates the first number found in the value */
  function count(el) {
    const m = el.dataset.v.match(/\d[\d,.]*/); if (!m || reduce) return;
    const end = parseFloat(m[0].replace(/,/g, '')), dec = (m[0].split('.')[1] || '').length, t0 = performance.now();
    const tick = t => {
      const k = Math.min((t - t0) / 1100, 1), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = el.dataset.v.replace(m[0], v.toFixed(dec));
      if (k < 1) requestAnimationFrame(tick); else el.textContent = el.dataset.v;
    };
    requestAnimationFrame(tick);
  }

  /* header state + active section */
  const bar = $('.bar');
  addEventListener('scroll', () => bar.classList.toggle('scrolled', scrollY > 10), { passive: true });
  const links2 = [...document.querySelectorAll('#nav a')];
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links2.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => so.observe(s));

  /* card spotlight */
  document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  });

  /* hero: droplet stream (water-in-oil droplets through a channel) */
  const cv = $('#droplets'), cx = cv.getContext('2d');
  let W, H, drops = [], run = true, last = 0;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  };
  const lanes = () => [0.2, 0.5, 0.8].map(f => H * f);
  const spawn = (x) => {
    const ys = lanes(), y = ys[Math.floor(Math.random() * ys.length)];
    drops.push({ x, y, r: 4 + Math.random() * 9, v: 28 + Math.random() * 40, ph: Math.random() * 6.28, a: 3 + Math.random() * 6 });
  };
  const frame = t => {
    if (!run) return;
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    cx.clearRect(0, 0, W, H);
    // channels
    cx.strokeStyle = 'rgba(92,242,193,.07)'; cx.lineWidth = 1;
    lanes().forEach(y => { cx.beginPath(); cx.moveTo(0, y - 22); cx.lineTo(W, y - 22); cx.moveTo(0, y + 22); cx.lineTo(W, y + 22); cx.stroke(); });
    if (Math.random() < dt * 3.2) spawn(-20);
    drops = drops.filter(d => d.x < W + 30);
    drops.forEach(d => {
      d.x += d.v * dt;
      const y = d.y + Math.sin(d.x / 90 + d.ph) * d.a;
      const g = cx.createRadialGradient(d.x - d.r * .3, y - d.r * .3, 0, d.x, y, d.r);
      g.addColorStop(0, 'rgba(180,255,230,.55)'); g.addColorStop(1, 'rgba(92,242,193,.12)');
      cx.fillStyle = g; cx.strokeStyle = 'rgba(92,242,193,.65)'; cx.lineWidth = 1;
      cx.beginPath(); cx.arc(d.x, y, d.r, 0, 6.283); cx.fill(); cx.stroke();
    });
    requestAnimationFrame(frame);
  };
  size(); addEventListener('resize', size);
  if (reduce) { for (let i = 0; i < 28; i++) { spawn(Math.random() * W); } drops.forEach(d => d.v = 0); run = true; frame(0); run = false; }
  else {
    for (let i = 0; i < 28; i++) spawn(Math.random() * W);
    new IntersectionObserver(([e]) => { const was = run; run = e.isIntersecting; if (run && !was) { last = performance.now(); requestAnimationFrame(frame); } }).observe(cv);
    requestAnimationFrame(frame);
  }

  /* connect buttons scroll to footer */
  document.querySelectorAll('[data-connect]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); $('#connect').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));
})();
