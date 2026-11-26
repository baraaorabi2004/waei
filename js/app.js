/* ==========================================================================
   وعي | WAEI — application layer
   ========================================================================== */
(function () {
  'use strict';
  const D = window.WAEI_DATA;
  const html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'ar';
  const T = (ar, en) => (lang === 'ar' ? ar : en);
  const NS = 'http://www.w3.org/2000/svg';
  const renderers = [];   // called on language change

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400); }

  /* ---------- pixel scenes ---------- */
  $$('canvas[data-scene]').forEach(c => { c._scene = WaeiScenes.mount(c, c.dataset.scene); });
  const scn = id => $('#' + id)._scene;

  /* ---------- WAAI holders ---------- */
  $$('.waai-holder').forEach(h => { h.innerHTML = WAAI.svg(); });

  /* ---------- theme ---------- */
  function setTheme(t) {
    html.dataset.theme = t; store.set('waei-theme', t); WaeiScenes.retheme();
    $('meta[name="theme-color"]').content = t === 'dark' ? '#1C1512' : '#741C2B';
  }
  $('#themeBtn').addEventListener('click', () => { const t = html.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(t); toast(t === 'dark' ? 'Desert Night Mode' : 'Heritage Light Mode'); });
  $$('[data-set-theme]').forEach(b => b.addEventListener('click', () => { setTheme(b.dataset.setTheme); toast(b.dataset.setTheme === 'dark' ? 'Desert Night Mode' : 'Heritage Light Mode'); }));

  /* ---------- language ---------- */
  function applyLang(l) {
    lang = l; html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-en]').forEach(el => { if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML; el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.ar; });
    $('#langBtn').innerHTML = `<span class="mono">${l === 'ar' ? 'EN' : 'ع'}</span>`;
    document.title = l === 'ar' ? 'وعي — منصة الامتثال التنظيمي الذكية' : 'WAEI — Intelligent Regulatory Compliance Platform';
    store.set('waei-lang', l);
    renderers.forEach(fn => fn());
    if (window.WAEI_I18N) WAEI_I18N.apply(l);
  }
  $('#langBtn').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));

  /* ---------- header / nav ---------- */
  const header = $('#header');
  const onScroll = () => { header.classList.toggle('is-solid', scrollY > 40 || document.body.dataset.page !== 'home'); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const openNav = () => {};

  /* hero parallax */
  const heroScene = $('#heroScene');
  if (!reduce) addEventListener('scroll', () => { if (scrollY < innerHeight * 1.2) heroScene.style.transform = `translate3d(0, ${scrollY * 0.28}px, 0)`; }, { passive: true });

  /* ---------- reveal + counters ---------- */
  function countUp(el) {
    const to = +el.dataset.count, dur = reduce ? 0 : 1400, t0 = performance.now();
    const step = (t) => { const p = dur ? Math.min(1, (t - t0) / dur) : 1; el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const rIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(countUp);
    $$('.kpi-bar i, .track i', e.target).forEach(i => i.style.width = getComputedStyle(i).getPropertyValue('--w'));
    rIO.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => rIO.observe(el));
  /* initial width 0 for bars until revealed */
  $$('.kpi-bar i, .track i').forEach(i => { if (!i.closest('.reveal')) i.style.width = getComputedStyle(i).getPropertyValue('--w'); else i.style.width = '0'; });

  /* ---------- pipeline ---------- */
  (function () {
    const steps = $$('#pipeline .pipe-step'); let k = 0;
    const tick = () => { steps.forEach((s, i) => s.classList.toggle('on', i <= k)); k = (k + 1) % (steps.length + 2); };
    tick(); if (!reduce) setInterval(tick, 1100); else steps.forEach(s => s.classList.add('on'));
  })();

  /* ---------- modules ---------- */
  let curMod = 0;
  function renderModTabs() {
    $('#modTabs').innerHTML = D.modules.map((m, i) => `<button class="mod-tab ${i === curMod ? 'active' : ''}" role="tab" aria-selected="${i === curMod}" data-i="${i}"><span class="mt-n">${m.code}</span><span class="mt-t">${T(m.ar, m.en)}</span><span class="mt-c">${m.feats.length}</span></button>`).join('');
    $$('#modTabs .mod-tab').forEach(b => b.addEventListener('click', () => { curMod = +b.dataset.i; renderModTabs(); renderMod(); }));
  }
  function renderMod() {
    const m = D.modules[curMod];
    $('#modCode').textContent = `MODULE ${m.code} · ${m.feats.length} FEATURES`;
    $('#modTitle').textContent = T(m.ar, m.en);
    $('#modDesc').textContent = T(m.dAr, m.dEn);
    $('#modFeats').innerHTML = m.feats.map((f, i) => `<div class="feat" style="animation-delay:${i * 60}ms"><span class="fn">${String(f[0]).padStart(2, '0')}</span><div><div class="ft">${f[1]}</div><div class="fa">${T(f[2], f[3])}</div></div></div>`).join('');
    $('#modAlgos').innerHTML = `<span class="lbl">${T('الخوارزميات الرئيسية:', 'Key algorithms:')}</span>` + m.algos.map(a => `<span class="chip chip--mono">${a}</span>`).join('');
    scn('modScene').setScene(m.scene);
  }
  renderers.push(renderModTabs, renderMod);

  /* ---------- dashboard ---------- */
  const evo = { m: [['Apr', 42], ['May', 45], ['Jun', 53], ['Jul', 50], ['Aug', 62], ['Sep', 66], ['Oct', 71], ['Nov', 76]], q: [['Q1', 38], ['Q2', 47], ['Q3', 58], ['Q4', 76]], y: [['2024', 31], ['2025', 52], ['2026', 76]] };
  function drawEvo(k) {
    const d = evo[k], W = 560, H = 220, L = 34, R = 14, Tt = 14, B = 26;
    const x = i => L + (i * (W - L - R)) / (d.length - 1), y = v => Tt + (1 - v / 100) * (H - Tt - B);
    let s = `<defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A51C30" stop-opacity=".22"/><stop offset="1" stop-color="#A51C30" stop-opacity="0"/></linearGradient></defs>`;
    [0, 25, 50, 75, 100].forEach(v => { s += `<line class="gl" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 3.5}" text-anchor="end">${v}</text>`; });
    const pts = d.map((p, i) => `${x(i)},${y(p[1])}`).join(' ');
    s += `<polygon class="ar" points="${x(0)},${y(0)} ${pts} ${x(d.length - 1)},${y(0)}"/>`;
    s += `<polyline class="ln" points="${pts}" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.2s cubic-bezier(.2,.7,.1,1)"/>`;
    d.forEach((p, i) => { s += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${p[0]}</text><circle class="pt" cx="${x(i)}" cy="${y(p[1])}" r="4.2"><title>${p[0]}: ${p[1]}%</title></circle>`; });
    const li = d.length - 1; s += `<g><rect x="${x(li) - 44}" y="${y(d[li][1]) - 34}" width="44" height="22" rx="6" fill="#30251F"/><text x="${x(li) - 22}" y="${y(d[li][1]) - 19}" text-anchor="middle" style="fill:#F8F3E9;font-weight:700">${d[li][1]}%</text></g>`;
    const svg = $('#evoChart'); svg.innerHTML = s;
    requestAnimationFrame(() => requestAnimationFrame(() => { const l = $('.ln', svg); if (l) l.style.strokeDashoffset = 0; }));
  }
  $$('#evoSeg button').forEach(b => b.addEventListener('click', () => { $$('#evoSeg button').forEach(x => x.classList.toggle('on', x === b)); drawEvo(b.dataset.k); }));
  drawEvo('m');
  (function donut() {
    const parts = [['Compliant', 68, '#3E7B57'], ['Non-Compliant', 12, '#C2462D'], ['Evidence Gaps', 8, '#C48A2C'], ['Reassessment', 12, '#3F6E8C']];
    let off = 0, s = `<circle cx="21" cy="21" r="15.915" stroke="var(--d-grid)"/>`;
    parts.forEach(p => { s += `<circle cx="21" cy="21" r="15.915" stroke="${p[2]}" stroke-dasharray="${p[1] - 1} ${101 - p[1]}" stroke-dashoffset="${-off}"><title>${p[0]} ${p[1]}</title></circle>`; off += p[1]; });
    $('#donut').innerHTML = s;
    $('#donutLegend').innerHTML = parts.map(p => `<div><i class="dot" style="background:${p[2]}"></i>${p[0]}<b>${p[1]}</b></div>`).join('');
  })();
  $('#domains').innerHTML = [['Data Protection', 82], ['Corporate Governance', 74], ['Social Security', 90], ['Contract Compliance', 65], ['Regulatory Reporting', 58]]
    .map(d => `<div class="domain-row"><div class="dr-h"><span>${d[0]}</span><b>${d[1]}%</b></div><div class="track"><i style="--w:${d[1]}%;width:0"></i></div></div>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { $$('#domains .track i').forEach(i => i.style.width = i.style.getPropertyValue('--w')); o.disconnect(); } }), { threshold: .3 }).observe($('#domains'));
  $('#dashTheme').addEventListener('click', () => { const d = $('#dash'); d.classList.toggle('night'); $('#dashTheme').innerHTML = `<svg><use href="#i-${d.classList.contains('night') ? 'sun' : 'moon'}"/></svg>`; });

  /* ---------- Jordanian cases ---------- */
  const phaseCol = { 1: 'var(--shemagh)', 2: 'var(--gold)', 3: 'var(--olive)' };
  function renderCases() {
    $('#caseGrid').innerHTML = D.cases.map((c, i) => `<div class="case"><div class="cn"><span>CASE ${String(i + 1).padStart(2, '0')} · P${c[3]}</span><i class="ph" style="background:${phaseCol[c[3]]}"></i></div><h4>${T(c[0], c[1])}</h4><p>${c[2]}</p></div>`).join('');
  }
  renderers.push(renderCases);

  /* ---------- Digital twin: 2D graph ---------- */
  const tNodes = [
    ['reg', 'Regulations', 280, 78, '#A51C30'], ['obl', 'Obligations', 430, 165, '#B39359'], ['evd', 'Evidence', 430, 335, '#3E7B57'],
    ['risk', 'Risk', 280, 422, '#B66E50'], ['priv', 'Privacy', 130, 335, '#817052'], ['gov', 'Governance', 130, 165, '#4F7590']
  ];
  let twinSel = 'org';
  function drawTwin() {
    let s = `<g fill="none" stroke="rgba(213,180,141,.18)" stroke-dasharray="3 6">${[70, 120, 175].map(r => `<circle cx="280" cy="250" r="${r}"/>`).join('')}</g>`;
    s += `<polygon points="${tNodes.map(n => n[2] + ',' + n[3]).join(' ')}" fill="none" stroke="rgba(213,180,141,.22)"/>`;
    tNodes.forEach(n => { s += `<line class="tlink" id="tl-${n[0]}" x1="280" y1="250" x2="${n[2]}" y2="${n[3]}"/>`; });
    tNodes.forEach(n => {
      s += `<g class="tnode ${twinSel === n[0] ? 'on' : ''}" data-k="${n[0]}" tabindex="0" role="button" aria-label="${n[1]}">
        <circle class="halo" cx="${n[2]}" cy="${n[3]}" r="44" fill="${n[4]}" fill-opacity=".22"/>
        <circle class="c" cx="${n[2]}" cy="${n[3]}" r="30" fill="${n[4]}" stroke="#F8F3E9" stroke-opacity=".9" stroke-width="2"/>
        <circle cx="${n[2]}" cy="${n[3]}" r="9" fill="#F8F3E9" fill-opacity=".85"/>
        <text x="${n[2]}" y="${n[3] + 52}" text-anchor="middle">${n[1]}</text></g>`;
    });
    s += `<g class="tnode ${twinSel === 'org' ? 'on' : ''}" data-k="org" tabindex="0" role="button" aria-label="Organization">
      <circle class="halo" cx="280" cy="250" r="72" fill="#A51C30" fill-opacity=".2"/>
      <circle class="c" cx="280" cy="250" r="56" fill="#741C2B" stroke="#D5B48D" stroke-width="3"/>
      <path d="M262 262 v-20 l18 -12 l18 12 v20 z M274 262 v-10 h12 v10" fill="none" stroke="#F8F3E9" stroke-width="2.6" stroke-linejoin="round"/>
      <text x="280" y="285" text-anchor="middle" style="font-size:11px;letter-spacing:.08em">ORGANIZATION</text></g>`;
    const svg = $('#twinGraph'); svg.innerHTML = s;
    $$('.tnode', svg).forEach(g => { const f = () => { twinSel = g.dataset.k; drawTwin(); renderTwinSide(); }; g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
  }
  function renderTwinSide(dept) {
    if (dept) {
      const d = D.depts[dept];
      $('#tsTitle').textContent = dept; $('#tsDesc').textContent = T(d[0], d[1]);
      $('#tsMetrics').innerHTML = `<div><b>${d[2]}%</b><span>Compliance</span></div><div><b class="s-${d[3]}" style="font-size:15px;margin-top:6px">${{ ok: 'Compliant', pending: 'Pending Review', bad: 'At Risk' }[d[3]]}</b><span>Status</span></div>`;
      $('#tsChips').innerHTML = ['Obligations', 'Evidence', 'Risk'].map(c => `<span class="chip">${c}</span>`).join('');
      return;
    }
    const n = D.twinNodes[twinSel];
    $('#tsTitle').textContent = n.en; $('#tsDesc').textContent = T(n.ar, n.arE);
    $('#tsMetrics').innerHTML = n.m.map(m => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('');
    $('#tsChips').innerHTML = n.chips.map(c => `<span class="chip chip--mono">${c}</span>`).join('');
  }
  drawTwin(); renderers.push(() => renderTwinSide());
  $('#twinPropagate').addEventListener('click', () => {
    $$('.twin-tabs button')[0].click();
    const seq = ['reg', 'obl', 'evd', 'risk', 'gov', 'priv']; let i = 0;
    $$('.tlink').forEach(l => l.classList.remove('hot'));
    const go = () => { if (i >= seq.length) { twinSel = 'risk'; drawTwin(); renderTwinSide(); seq.forEach(k => { const l = $('#tl-' + k); l && l.classList.add('hot'); }); toast(T('انتشر أثر التعديل إلى 6 عقد · L-RIP', 'Amendment impact propagated to 6 nodes · L-RIP')); return; }
      twinSel = seq[i]; drawTwin(); seq.slice(0, i + 1).forEach(k => { const l = $('#tl-' + k); l && l.classList.add('hot'); }); renderTwinSide(); i++; setTimeout(go, 520); };
    go();
  });

  /* tabs */
  $$('.twin-tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.twin-tabs button').forEach(x => x.classList.toggle('on', x === b));
    $$('.twin-view').forEach(v => v.classList.toggle('on', v.dataset.v === b.dataset.view));
    if (b.dataset.view === 'graph') renderTwinSide(); else if (b.dataset.view === 'iso') renderTwinSide('Governance');
  }));

  /* ---------- Digital twin: 3D organisation (isometric) ---------- */
  (function iso() {
    const s = 58, h = 64;
    const cube = (name, cx, cy, top, left, right, risk) => `
      <g class="iso-b ${risk ? 'risk' : ''}" data-d="${name}" tabindex="0" role="button" aria-label="${name}">
        <polygon points="${cx},${cy - s / 2} ${cx + s},${cy} ${cx},${cy + s / 2} ${cx - s},${cy}" fill="${top}"/>
        <polygon points="${cx - s},${cy} ${cx},${cy + s / 2} ${cx},${cy + s / 2 + h} ${cx - s},${cy + h}" fill="${left}"/>
        <polygon points="${cx},${cy + s / 2} ${cx + s},${cy} ${cx + s},${cy + h} ${cx},${cy + s / 2 + h}" fill="${right}"/>
        ${[0, 1, 2].map(k => `<polygon points="${cx - s + 14},${cy + 18 + k * 16} ${cx - 14},${cy + 18 + s / 2 - 14 + k * 16} ${cx - 14},${cy + 24 + s / 2 - 14 + k * 16} ${cx - s + 14},${cy + 24 + k * 16}" fill="#F8F3E9" fill-opacity=".72"/>`).join('')}
        ${[0, 1, 2].map(k => `<polygon points="${cx + 14},${cy + s / 2 - 10 + 4 + k * 16} ${cx + s - 14},${cy + 18 - 10 + 4 + k * 16} ${cx + s - 14},${cy + 24 - 10 + 4 + k * 16} ${cx + 14},${cy + s / 2 - 4 + 4 + k * 16}" fill="#F8F3E9" fill-opacity=".55"/>`).join('')}
        <text x="${cx}" y="${cy - s / 2 - 14}" text-anchor="middle">${name}</text>
        <g class="flag"><rect x="${cx - 10}" y="${cy - s / 2 - 54}" width="20" height="20" rx="4" fill="#C2462D" transform="rotate(45 ${cx} ${cy - s / 2 - 44})"/><text x="${cx}" y="${cy - s / 2 - 38}" text-anchor="middle" style="font-size:14px">!</text></g>
      </g>`;
    let svg = `<polygon points="320,120 600,265 320,410 40,265" fill="#4A3B30" stroke="#8A7458" stroke-width="1.5"/>
      <ellipse cx="320" cy="190" rx="90" ry="40" fill="#6B5640"/>`;
    svg += cube('Governance', 320, 160, '#D5B48D', '#B39359', '#A51C30');
    svg += cube('HR', 170, 235, '#B66E50', '#8C7556', '#741C2B');
    svg += cube('IT', 470, 235, '#B66E50', '#8C7556', '#741C2B', true);
    svg += cube('Operations', 245, 310, '#B66E50', '#8C7556', '#741C2B');
    svg += cube('Legal', 395, 310, '#B66E50', '#8C7556', '#741C2B');
    const el = $('#isoOrg'); el.innerHTML = svg;
    $$('.iso-b', el).forEach(g => { const f = () => { $$('.iso-b', el).forEach(x => x.classList.toggle('on', x === g)); renderTwinSide(g.dataset.d); }; g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter') f(); }); });
  })();

  /* ---------- Digital twin: timeline ---------- */
  (function timeline() {
    const rows = [
      ['Legislation', [[4, 22, 'Law V1 effective', '#741C2B'], [58, 26, 'Amendment V2', '#A51C30']]],
      ['Obligations', [[10, 30, '42 obligations mapped', '#B39359'], [62, 22, '+3 reassess', '#C48A2C']]],
      ['Evidence', [[18, 34, 'Evidence vault sealed', '#3E7B57'], [70, 20, '8 gaps found', '#C2462D']]],
      ['Risk', [[30, 22, 'Risk 52', '#817052'], [76, 22, 'Risk 64 ↑', '#B66E50']]]
    ];
    $('#timeline').innerHTML = rows.map(r => `<div class="tl-row"><span class="yr">${r[0]}</span><div class="tl-track">${r[1].map(e => `<span class="tl-ev" data-at="${e[0]}" style="inset-inline-start:${e[0]}%;width:${e[1]}%;background:${e[3]}">${e[2]}</span>`).join('')}</div></div>`).join('');
    const q = ['2024 Q1', '2024 Q2', '2024 Q3', '2024 Q4', '2025 Q1', '2025 Q2', '2025 Q3', '2025 Q4', '2026 Q1', '2026 Q2', '2026 Q3', '2026 Q4'];
    $('#tlRange').addEventListener('input', e => { const v = +e.target.value; $('#tlNow').textContent = q[Math.min(11, Math.floor(v / 8.34))]; $$('.tl-ev').forEach(ev => ev.style.opacity = +ev.dataset.at <= v ? 1 : .12); });
  })();

  /* ---------- multi-agent network ---------- */
  let agentSel = 0;
  function agentPos(i) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 21; return [260 + Math.cos(a) * 205, 260 + Math.sin(a) * 205]; }
  function drawNet() {
    let s = `<circle class="net-ring" cx="260" cy="260" r="205"/><circle class="net-ring" cx="260" cy="260" r="130"/>`;
    D.agents.forEach((_, i) => { const [x, y] = agentPos(i); s += `<line class="agent-link" id="al-${i}" x1="260" y1="260" x2="${x}" y2="${y}"/>`; });
    s += `<circle cx="260" cy="260" r="78" fill="none" stroke="#B39359" stroke-opacity=".35" class="pulse" style="transform-origin:260px 260px"/><circle cx="260" cy="260" r="66" fill="#A51C30" stroke="#D5B48D" stroke-width="3"/>
      <text x="260" y="256" text-anchor="middle" style="fill:#F8F3E9;font-family:Manrope;font-weight:800;font-size:19px">WAEI</text>
      <text x="260" y="276" text-anchor="middle" style="fill:#F0C9A0;font-family:Inter;font-weight:600;font-size:10px;letter-spacing:.14em">ORCHESTRATOR</text>`;
    D.agents.forEach((a, i) => { const [x, y] = agentPos(i); s += `<g class="agent-node ${i === agentSel ? 'on' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${a[0]}"><circle cx="${x}" cy="${y}" r="19"/><text x="${x}" y="${y + 4.5}" text-anchor="middle">${i + 1}</text><title>${a[0]}</title></g>`; });
    const svg = $('#agentNet'); svg.innerHTML = s;
    $$('.agent-node', svg).forEach(g => { const f = () => selectAgent(+g.dataset.i); g.addEventListener('click', f); g.addEventListener('mouseenter', f); g.addEventListener('keydown', e => { if (e.key === 'Enter') f(); }); });
  }
  function selectAgent(i) {
    agentSel = i; $$('.agent-node').forEach(g => g.classList.toggle('on', +g.dataset.i === i)); $$('.agent-link').forEach(l => l.classList.toggle('on', l.id === 'al-' + i));
    const a = D.agents[i], r = D.registry[i], g = D.agentGroups[r[0]], rv = D.reviewPolicy[r[3]];
    const algos = r[1].length ? r[1].map(x => `<span class="chip chip--mono">${x}</span>`).join('') : `<span class="chip">${T('قرار بشري', 'Human decision')}</span>`;
    const ev = r[2].map(e => T(D.events[e][0], D.events[e][1])).join(' · ');
    $('#agentInfo').innerHTML = `<span class="mono">AG-${String(i + 1).padStart(2, '0')} · ${T(g[0], g[1])}</span><b>${a[0]}</b><span>${T(a[1], a[2])}</span>
      <div class="ni-algos">${algos}</div>
      <div class="ni-row"><em>${T('يستجيب لأحداث', 'Listens to')}</em><span>${ev}</span></div>
      <div class="ni-row"><em>${T('المراجعة البشرية', 'Human review')}</em><span>${T(rv[0], rv[1])}</span></div>
      <div class="ni-row"><em>${T('الصلاحيات', 'Authority')}</em><span>${T('يقترح ولا يعتمد ذاتيًا · لا يعدّل دليلًا أصليًا · لا يتجاوز محرك الخصوصية', 'Proposes, never self-approves · never edits original evidence · cannot override the Privacy Engine')}</span></div>`;
  }
  drawNet(); renderers.push(() => selectAgent(agentSel));
  function renderScn() {
    const sel = $('#flowScn'), v = sel.value || 'contract';
    sel.innerHTML = D.scenarios.map(s => `<option value="${s.id}">${T(s.ar, s.en)}</option>`).join(''); sel.value = v;
  }
  renderers.push(renderScn);
  let flowRunning = false;
  const END = { contract: ['needs_review', true], amendment: ['awaiting_approval', true], upload: ['completed', false] };
  $('#runFlow').addEventListener('click', () => {
    if (flowRunning) return; flowRunning = true;
    const sc = D.scenarios.find(x => x.id === $('#flowScn').value) || D.scenarios[0];
    const log = $('#execLog') || document.createElement('div');
    log.innerHTML = `<span class="t">// Agent Execution Timeline — structured messages only</span><br>` +
      `<span class="y">⚡ ${T('حدث', 'event')}: ${sc.event}</span> <span class="t">(${T(D.events[sc.event][0], D.events[sc.event][1])})</span><br>` +
      `<span class="t code">{ task_id: "TASK-001", tenant_id: "ORG-DEMO", operation: "${sc.op}", legal_version: "@2026-11-26", allowed_sources: "effective", review_status: "pending" }</span><br>`;
    $$('.agent-node').forEach(g => g.classList.remove('active'));
    setFab('think');
    sc.steps.forEach((f, k) => setTimeout(() => {
      const i = f[0] - 1; selectAgent(i); $(`.agent-node[data-i="${i}"]`).classList.add('active');
      const ms = k * 650, t = `00:${String(Math.floor(ms / 1000)).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`;
      log.innerHTML += `<span class="t">[${t}]</span> <span class="${f[3]}">AG-${String(f[0]).padStart(2, '0')} ${lang === 'ar' && window.WAEI_I18N ? (WAEI_I18N.tr(D.agents[i][0]) || D.agents[i][1]) : D.agents[i][0]}</span> → ${T(f[1], f[2])}<br>`; log.scrollTop = log.scrollHeight;
      if (k === sc.steps.length - 1) {
        flowRunning = false; const e = END[sc.id] || END.contract;
        log.innerHTML += `<span class="t code">{ finding_id: "FINDING-001", agent_id: "AG-${String(f[0]).padStart(2, '0')}", status: "${e[0]}", confidence: null, requires_human_review: ${e[1]}, trace_id: "TRACE-001" }</span><br>`;
        log.innerHTML += e[1] ? `<span class="y">■ awaiting human review — no automatic legal decision issued.</span>` : `<span class="g">✓ ${T('تحديث التوأم الرقمي · لا قرار قانوني تلقائي', 'Digital twin updated · no automatic legal decision')}</span>`;
        log.scrollTop = log.scrollHeight; setFab(e[1] ? 'guide' : 'celebrate');
      }
    }, k * 650));
  });
  function renderAlgos() {
    if ($('#algoList')) $('#algoList').innerHTML = D.algos.map(a => `<div class="algo" tabindex="0"><div class="ai"><b>${a[1]}</b><span>${a[0]} · P${a[5]}</span></div><div class="an">${a[2]}</div><div class="ad">${T(a[3], a[4])}</div></div>`).join('');
  }
  renderers.push(renderAlgos);

  /* ---------- WAAI ---------- */
  const order = ['wave', 'think', 'read', 'alert', 'celebrate', 'shield', 'magnify', 'confused', 'simulate', 'tour', 'talk', 'guide'];
  const stLabel = { wave: ['الترحيب', 'Welcome'], think: ['التفكير', 'Thinking'], read: ['قراءة الوثائق', 'Reading'], alert: ['التنبيه', 'Warning'], celebrate: ['الاحتفال', 'Celebrate'], shield: ['الحماية', 'Shield'], magnify: ['فحص الأدلة', 'Evidence'], confused: ['عدم اليقين', 'Uncertain'], simulate: ['المحاكاة', 'Simulation'], tour: ['الجولة التعريفية', 'Guided tour'], talk: ['الشرح', 'Explaining'], guide: ['المراجعة البشرية', 'Human review'], idle: ['الانتظار', 'Idle'] };
  let waaiSt = 'wave';
  function setWaai(st) {
    waaiSt = st; WAAI.setState($('#waaiBig'), st);
    $('#waaiBubble').textContent = T(WAAI.STATES[st].ar, WAAI.STATES[st].en);
    $$('#waaiStates button').forEach(b => b.classList.toggle('on', b.dataset.st === st));
    $$('#waaiMap tr').forEach(r => r.classList.toggle('on', r.dataset.st === st));
  }
  function renderWaai() {
    $('#waaiStates').innerHTML = order.map(k => `<button data-st="${k}">${T(stLabel[k][0], stLabel[k][1])}</button>`).join('');
    $$('#waaiStates button').forEach(b => b.addEventListener('click', () => setWaai(b.dataset.st)));
    const mapOrder = ['wave', 'idle', 'think', 'read', 'magnify', 'shield', 'alert', 'confused', 'celebrate', 'simulate', 'talk', 'guide'];
    $('#waaiMap').innerHTML = mapOrder.map(k => `<tr data-st="${k}"><td>${WAAI.STATES[k].sys}</td><td>${WAAI.STATES[k].mo}</td></tr>`).join('');
    $$('#waaiMap tr').forEach(r => r.addEventListener('click', () => setWaai(r.dataset.st)));
    setWaai(waaiSt);
  }
  renderers.push(renderWaai);

  /* ---------- floating WAAI + guided tour ---------- */
  const tour = [
    ['journey', 'wave', 'يا هلا! أنا واعي. خليني أوريك كيف وعي بحوّل التشريع إلى قرار.', 'Ahlan! I’m WAAI. Let me show you how WAEI turns legislation into decisions.'],
    ['platform', 'talk', 'هون مراكز الذكاء الثمانية، وفيها الخصائص الثلاثين المعتمدة.', 'Here are the eight intelligence centres holding all 30 approved features.'],
    ['dashboard', 'read', 'لوحة التحكم التنفيذية: الامتثال المتحقَّق منه، المخاطر، والمراجعات.', 'The executive dashboard: verified compliance, risk and reviews.'],
    ['twin', 'simulate', 'التوأم الرقمي: اضغط «حاكِ أثر تعديل تشريعي» وشوف الأثر بينتشر.', 'The digital twin — press “Simulate amendment impact” and watch it propagate.'],
    ['agents', 'think', 'شبكة الوكلاء الـ21. شغّل المثال وتابع سجل التنفيذ.', 'The 21-agent network. Run the example and follow the execution log.'],
    ['simulation', 'simulate', 'مختبر المحاكاة: حرّك المؤشرات وشوف درجة الخطر تتغير.', 'The simulation lab — move the sliders and watch the risk score change.'],
    ['identity', 'tour', 'وهاي معالم الأردن الستة، كل معلم بيضوي مركز من المنصة.', 'And these are Jordan’s six landmarks — each one lights up a centre.'],
    ['cinematic', 'celebrate', 'خلصنا الجولة! جرّب العرض السينمائي الكامل.', 'Tour complete! Try the full cinematic demo.']
  ];
  let tourI = -1;
  const pop = $('#fabPop');
  function setFab(st) { WAAI.setState($('#waaiFab'), st); }
  function showTour(i) {
    tourI = i; const t = tour[i];
    pop.classList.add('open'); setFab(t[1]);
    $('#fabText').textContent = T(t[2], t[3]);
    $('#fabProg').style.width = ((i + 1) / tour.length * 100) + '%';
    $('#fabNext').textContent = i === tour.length - 1 ? T('شغّل العرض', 'Launch demo') : T('التالي', 'Next');
    $('#fabSkip').textContent = T('إنهاء', 'End');
    if (window.WAEI_ROUTER) WAEI_ROUTER.go(t[0]); else $('#' + t[0]).scrollIntoView({ block: 'start' });
  }
  function endTour() { tourI = -1; pop.classList.remove('open'); setFab('idle'); }
  $('#fabBtn').addEventListener('click', () => { if (pop.classList.contains('open')) endTour(); else showTour(0); });
  $('#fabClose').addEventListener('click', endTour);
  $('#fabSkip').addEventListener('click', endTour);
  $('#fabNext').addEventListener('click', () => { if (tourI >= tour.length - 1) { endTour(); openCine(0); } else showTour(tourI + 1); });
  $('#startTour').addEventListener('click', () => showTour(0));
  renderers.push(() => { if (tourI >= 0) { const t = tour[tourI]; $('#fabText').textContent = T(t[2], t[3]); $('#fabNext').textContent = tourI === tour.length - 1 ? T('شغّل العرض', 'Launch demo') : T('التالي', 'Next'); $('#fabSkip').textContent = T('إنهاء', 'End'); } });

  /* ---------- simulation lab ---------- */
  const S = ['s1', 's2', 's3', 's4'].map(id => $('#' + id));
  function sim() {
    const days = +S[0].value, ev = +S[1].value, imp = +S[2].value, gap = +S[3].value;
    const def = 100 - ev, urg = 100 * Math.exp(-days / 30);
    const risk = 0.30 * gap + 0.25 * imp + 0.25 * def + 0.20 * urg;
    const conf = Math.round(55 + ev * 0.35);
    $('#o1').textContent = `${days} ${T('يوم', 'days')}`; $('#o2').textContent = ev + '%'; $('#o3').textContent = imp + '/100'; $('#o4').textContent = gap + '/100';
    S.forEach(s => s.style.setProperty('--p', ((s.value - s.min) / (s.max - s.min) * 100) + '%'));
    $('#gVal').textContent = risk.toFixed(1);
    $('#needle').style.transform = `rotate(${(risk - 50) * 1.8}deg)`;
    const lv = risk < 35 ? ['Low Risk', 'var(--ok)'] : risk < 55 ? ['Moderate Risk', 'var(--pending)'] : risk < 75 ? ['High Risk', 'var(--terracotta)'] : ['Critical Risk', 'var(--shemagh)'];
    $('#gLevel').textContent = lv[0]; $('#gLevel').style.color = lv[1];
    $('#m1').textContent = def + '%'; $('#m2').textContent = urg.toFixed(1); $('#m3').textContent = conf + '%';
    $('#cbScn').style.width = risk + '%'; $('#cbScnV').textContent = risk.toFixed(1); $('#cbBase').style.width = '52%';
  }
  S.forEach(s => s.addEventListener('input', sim));
  const simDefaults = [15, 60, 85, 65];
  $('#simReset').addEventListener('click', () => { S.forEach((s, i) => s.value = simDefaults[i]); sim(); toast(T('تمت إعادة المحاكاة', 'Simulation reset')); });
  $('#simPlan').addEventListener('click', () => { S[1].value = 90; S[3].value = 30; sim(); setFab('celebrate'); toast(T('خطة معالجة افتراضية: استكمال الأدلة + سد الفجوات (L-ARP)', 'Hypothetical plan: complete evidence + close gaps (L-ARP)')); setTimeout(() => setFab('idle'), 3000); });
  sim(); renderers.push(sim);
  function renderSimTypes() { $('#simTypes').innerHTML = D.sims.map((s, i) => `<div class="st-item"><span class="mono">S-${String(i + 1).padStart(2, '0')}</span><div><b>${s[0]}</b><span>${T(s[1], s[2])}</span></div></div>`).join(''); }
  renderers.push(renderSimTypes);

  /* ---------- smart document viewer ---------- */
  let clauseSel = 0;
  function renderClauses() {
    $('#clauses').innerHTML = D.clauses.map((c, i) => `<div class="clause ${i === clauseSel ? 'on' : ''}" data-i="${i}" tabindex="0" role="button"><div class="cl-n"><span>Clause ${c.n}</span><i class="dot ${c.cls.replace('s-', 'bg-')}"></i></div><div class="cl-t">${T(c.ar, c.en)}</div><div class="cl-x"><span class="${c.hl}">${T(c.xAr, c.xEn)}</span></div></div>`).join('');
    $$('#clauses .clause').forEach(el => { const f = () => { clauseSel = +el.dataset.i; renderClauses(); }; el.addEventListener('click', f); el.addEventListener('keydown', e => { if (e.key === 'Enter') f(); }); });
    const c = D.clauses[clauseSel];
    $('#anS').innerHTML = `<span class="${c.cls}">${T(c.sAr, c.sEn)}</span>`; $('#anD').textContent = T(c.dAr, c.dEn); $('#anSrc').textContent = c.src;
    $('#anC').textContent = `${c.c[0]}%  [${c.c[1]}–${c.c[2]}]`;
    $('#anR').style.left = c.c[1] + '%'; $('#anR').style.width = (c.c[2] - c.c[1]) + '%'; $('#anP').style.left = c.c[0] + '%';
  }
  renderers.push(renderClauses);

  /* ---------- landmarks ---------- */
  let landSel = 0, landMode = 'pixel';
  function renderLand() {
    $('#landList').innerHTML = D.landmarks.map((l, i) => `<button class="land-item ${i === landSel ? 'on' : ''}" data-i="${i}"><img src="assets/photos/${l.thumb}" alt="" loading="lazy"><span><b>${T(l.ar, l.en)}</b><small>${T(l.useAr, l.useEn)}</small></span></button>`).join('');
    $$('#landList .land-item').forEach(b => b.addEventListener('click', () => { landSel = +b.dataset.i; renderLand(); }));
    const l = D.landmarks[landSel];
    $('#landCode').textContent = `${String(landSel + 1).padStart(2, '0')} · ${l.en.toUpperCase()} · ${landMode === 'pixel' ? 'PREMIUM CINEMATIC PIXEL ART' : 'REAL PHOTOGRAPHY'}`;
    $('#landTitle').textContent = T(l.ar, l.en); $('#landDesc').textContent = T(l.useAr, l.useEn);
    $('#landPhoto').src = 'assets/photos/' + l.photo; $('#landPhoto').alt = l.en;
    scn('landCanvas').setScene(l.id);
  }
  $$('.view-toggle button').forEach(b => b.addEventListener('click', () => { landMode = b.dataset.mode; $$('.view-toggle button').forEach(x => x.classList.toggle('on', x === b)); $('#landView').classList.toggle('show-photo', landMode === 'photo'); renderLand(); }));
  renderers.push(renderLand);

  /* ---------- cinematic ---------- */
  function renderCtSteps() { $('#ctSteps').innerHTML = D.cine.map(c => `<li>${T(c.ar, c.en)}</li>`).join(''); }
  renderers.push(renderCtSteps);
  const VIS = {
    logo: `<svg viewBox="0 0 200 200"><use href="#logo" x="40" y="10" width="120" height="120"/><text x="100" y="170" text-anchor="middle" style="font-family:'IBM Plex Sans Arabic';font-weight:700;font-size:44px;fill:#F0C9A0">وعي</text><text x="100" y="194" text-anchor="middle" style="font-family:Manrope;font-weight:800;font-size:13px;letter-spacing:.5em;fill:#F8F3E9">WAEI</text></svg>`,
    chaos: `<svg viewBox="0 0 220 180">${[[20, 20, -12], [90, 10, 8], [150, 30, -6], [40, 90, 10], [110, 80, -14], [160, 100, 6], [70, 130, -4]].map(([x, y, r]) => `<g transform="rotate(${r} ${x + 22} ${y + 28})"><rect x="${x}" y="${y}" width="44" height="56" rx="4" fill="#F8F3E9" opacity=".92"/><rect x="${x + 8}" y="${y + 12}" width="28" height="3" fill="#B66E50"/><rect x="${x + 8}" y="${y + 22}" width="22" height="3" fill="#B66E50"/><rect x="${x + 8}" y="${y + 32}" width="26" height="3" fill="#D5B48D"/></g>`).join('')}<text x="190" y="30" style="font:800 30px Manrope;fill:#C48A2C">?</text></svg>`,
    version: `<svg viewBox="0 0 240 150"><rect x="5" y="20" width="105" height="110" rx="12" fill="#F8F3E9"/><text x="57" y="58" text-anchor="middle" style="font:800 30px Manrope;fill:#741C2B">V1</text><text x="57" y="98" text-anchor="middle" style="font:700 22px Manrope;fill:#817052;text-decoration:line-through">30d</text><path d="M116 75 h14" stroke="#D5B48D" stroke-width="3"/><path d="M126 68 l8 7 l-8 7" fill="none" stroke="#D5B48D" stroke-width="3"/><rect x="135" y="20" width="105" height="110" rx="12" fill="#F8F3E9" stroke="#3E7B57" stroke-width="3"/><text x="187" y="58" text-anchor="middle" style="font:800 30px Manrope;fill:#3E7B57">V2</text><text x="187" y="98" text-anchor="middle" style="font:800 22px Manrope;fill:#3E7B57">15d</text></svg>`,
    agents: `<svg viewBox="0 0 200 200">${Array.from({ length: 21 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 21, x = 100 + Math.cos(a) * 80, y = 100 + Math.sin(a) * 80; return `<line x1="100" y1="100" x2="${x}" y2="${y}" stroke="#D5B48D" stroke-opacity=".4"/><circle cx="${x}" cy="${y}" r="8" fill="${i % 4 === 0 ? '#3E7B57' : '#A51C30'}" stroke="#F8F3E9" stroke-width="1.5"><animate attributeName="r" values="8;10;8" dur="1.6s" begin="${i * .08}s" repeatCount="indefinite"/></circle>`; }).join('')}<circle cx="100" cy="100" r="30" fill="#A51C30" stroke="#D5B48D" stroke-width="2"/><text x="100" y="105" text-anchor="middle" style="font:800 13px Manrope;fill:#F8F3E9">WAEI</text></svg>`,
    graph: `<svg viewBox="0 0 220 180"><g stroke="#D5B48D" stroke-width="2" stroke-dasharray="5 5"><path d="M30 90 L90 40 L160 50 L190 120 L110 150 L90 40 M110 150 L30 90"><animate attributeName="stroke-dashoffset" values="20;0" dur="1s" repeatCount="indefinite"/></path></g>${[[30, 90, '#A51C30'], [90, 40, '#B39359'], [160, 50, '#3E7B57'], [190, 120, '#B66E50'], [110, 150, '#817052']].map(([x, y, c], i) => `<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="#F8F3E9" stroke-width="2"><animate attributeName="r" values="14;18;14" dur="1.4s" begin="${i * .28}s" repeatCount="indefinite"/></circle>`).join('')}</svg>`,
    iso: `<svg viewBox="0 0 220 170"><polygon points="110,40 210,95 110,150 10,95" fill="#4A3B30" stroke="#8A7458"/>${[[110, 62], [62, 92], [158, 92], [110, 118]].map(([x, y], i) => `<g><polygon points="${x},${y - 14} ${x + 26},${y} ${x},${y + 14} ${x - 26},${y}" fill="${i === 2 ? '#C2462D' : '#B66E50'}"/><polygon points="${x - 26},${y} ${x},${y + 14} ${x},${y + 40} ${x - 26},${y + 26}" fill="#8C7556"/><polygon points="${x},${y + 14} ${x + 26},${y} ${x + 26},${y + 26} ${x},${y + 40}" fill="#741C2B"/></g>`).join('')}</svg>`,
    gauge: `<svg viewBox="0 0 300 180"><path d="M30 150 A120 120 0 0 1 270 150" stroke="rgba(248,243,233,.15)" stroke-width="22" fill="none"/><path d="M30 150 A120 120 0 0 1 236 66" stroke="#B66E50" stroke-width="22" fill="none" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"><animate attributeName="stroke-dashoffset" to="0" dur="1.4s" fill="freeze"/></path><text x="150" y="140" text-anchor="middle" style="font:800 52px Manrope;fill:#F0C9A0">64</text><text x="150" y="172" text-anchor="middle" style="font:600 13px Inter;fill:#D5B48D">Evidence gaps · 8</text></svg>`,
    bars: `<svg viewBox="0 0 240 150"><text x="0" y="40" style="font:600 12px Inter;fill:#D5B48D">Baseline</text><rect x="0" y="48" width="240" height="14" rx="7" fill="rgba(248,243,233,.12)"/><rect x="0" y="48" width="154" height="14" rx="7" fill="#817052"/><text x="0" y="100" style="font:600 12px Inter;fill:#D5B48D">Scenario</text><rect x="0" y="108" width="240" height="14" rx="7" fill="rgba(248,243,233,.12)"/><rect x="0" y="108" height="14" rx="7" fill="#3E7B57" width="0"><animate attributeName="width" to="86" dur="1.4s" fill="freeze"/></rect><text x="240" y="40" text-anchor="end" style="font:700 14px 'JetBrains Mono';fill:#F8F3E9">64</text><text x="240" y="100" text-anchor="end" style="font:700 14px 'JetBrains Mono';fill:#7FC49A">36 ↓</text></svg>`,
    review: `<svg viewBox="0 0 200 180"><circle cx="100" cy="80" r="60" fill="rgba(248,243,233,.06)" stroke="#D5B48D" stroke-dasharray="4 6"/><circle cx="90" cy="64" r="18" fill="none" stroke="#F8F3E9" stroke-width="5"/><path d="M58 118 a32 32 0 0 1 64 0" fill="none" stroke="#F8F3E9" stroke-width="5"/><circle cx="138" cy="104" r="20" fill="#3E7B57"/><path d="M128 104 l7 7 l13 -14" fill="none" stroke="#F8F3E9" stroke-width="4" stroke-linecap="round"/><text x="100" y="172" text-anchor="middle" style="font:700 12px Inter;fill:#D5B48D">L-MAV · Human-in-the-loop</text></svg>`,
    kpi: `<svg viewBox="0 0 300 160">${[['76%', 'Verified', '#7FC49A'], ['36', 'Risk', '#F0C9A0'], ['0', 'Unsupported claims', '#F8F3E9']].map((k, i) => `<g transform="translate(${i * 100} 20)"><rect x="4" width="92" height="120" rx="14" fill="rgba(248,243,233,.07)" stroke="rgba(213,180,141,.25)"/><text x="50" y="64" text-anchor="middle" style="font:800 30px Manrope;fill:${k[2]}">${k[0]}</text><text x="50" y="96" text-anchor="middle" style="font:600 10px Inter;fill:#D5B48D">${k[1]}</text></g>`).join('')}</svg>`
  };
  let cineI = 0, cineTimer = null, cinePaused = false;
  const cine = $('#cine'), CINE_MS = 7000;
  function buildDots() { $('#cineDots').innerHTML = D.cine.map((c, i) => `<button aria-label="${c.en}" data-i="${i}"><i></i></button>`).join(''); $$('#cineDots button').forEach(b => b.addEventListener('click', () => goCine(+b.dataset.i))); }
  function goCine(i) {
    cineI = (i + D.cine.length) % D.cine.length; const c = D.cine[cineI];
    $('#cineCount').textContent = `${cineI + 1}/10`;
    $('#cineStage').innerHTML = `<div class="cine-copy"><div class="sc-n">SCENE ${String(cineI + 1).padStart(2, '0')}</div><h2>${T(c.ar, c.en)}</h2><p>${T(c.pAr, c.pEn)}</p></div><div class="cine-visual">${VIS[c.vis]}</div>`;
    $('#cineSay').textContent = T(c.say[0], c.say[1]); WAAI.setState($('#waaiCine'), c.st);
    scn('cineCanvas').setScene(c.scene);
    $$('#cineDots button').forEach((b, k) => { b.classList.toggle('done', k < cineI); b.classList.remove('cur'); });
    const cur = $$('#cineDots button')[cineI]; void cur.offsetWidth; cur.classList.add('cur'); cur.style.setProperty('--dur', CINE_MS + 'ms');
    clearTimeout(cineTimer); if (!cinePaused) cineTimer = setTimeout(() => { if (cineI < D.cine.length - 1) goCine(cineI + 1); else setCinePaused(true); }, CINE_MS);
  }
  function setCinePaused(p) { cinePaused = p; cine.classList.toggle('paused', p); $('#cinePlayIco').innerHTML = `<use href="#i-${p ? 'play' : 'pause'}"/>`; if (p) clearTimeout(cineTimer); else goCine(cineI); }
  function openCine(i = 0) { cine.classList.add('open'); document.body.style.overflow = 'hidden'; cinePaused = false; cine.classList.remove('paused'); $('#cinePlayIco').innerHTML = '<use href="#i-pause"/>'; buildDots(); goCine(i); $('#cineClose').focus(); }
  function closeCine() { cine.classList.remove('open'); document.body.style.overflow = ''; clearTimeout(cineTimer); }
  $$('[data-demo]').forEach(b => b.addEventListener('click', () => openCine(0)));
  $('#cineClose').addEventListener('click', closeCine);
  $('#cineNext').addEventListener('click', () => goCine(cineI + 1));
  $('#cinePrev').addEventListener('click', () => goCine(cineI - 1));
  $('#cinePlay').addEventListener('click', () => setCinePaused(!cinePaused));
  addEventListener('keydown', e => {
    if (!cine.classList.contains('open')) { if (e.key === 'Escape') { endTour(); openNav(false); } return; }
    const fwd = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight', back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === 'Escape') closeCine(); else if (e.key === fwd) goCine(cineI + 1); else if (e.key === back) goCine(cineI - 1); else if (e.key === ' ') { e.preventDefault(); setCinePaused(!cinePaused); }
  });
  renderers.push(() => { if (cine.classList.contains('open')) { const c = D.cine[cineI]; $('.cine-copy h2').textContent = T(c.ar, c.en); $('.cine-copy p').textContent = T(c.pAr, c.pEn); $('#cineSay').textContent = T(c.say[0], c.say[1]); } });

  /* ---------- public API for other modules ---------- */
  window.WAEI_APP = { T: (a, e) => T(a, e), get lang() { return lang; }, toast, setFab, onLang: fn => renderers.push(fn), reduce, refreshHeader: onScroll };

  /* ---------- boot ---------- */
  const savedLang = store.get('waei-lang');
  document.addEventListener('DOMContentLoaded', () => applyLang(savedLang === 'en' ? 'en' : 'ar'));
  setTimeout(() => { if (tourI < 0 && !store.get('waei-greeted')) { setFab('wave'); setTimeout(() => setFab('idle'), 4000); store.set('waei-greeted', '1'); } }, 1500);
})();
