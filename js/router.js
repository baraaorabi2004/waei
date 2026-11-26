/* ==========================================================================
   WAEI — page router
   Each icon in the tab bar opens its own page (#/dashboard, #/twin, …).
   Old in-page links (#evidence, #platform…) are mapped to their page.
   ========================================================================== */
(function () {
  'use strict';
  const A = window.WAEI_APP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const PAGES = [
    { k: 'home', ico: 'i-home', ar: 'الرئيسية', en: 'Home', secs: ['home', 'stats', 'journey', 'pillars', 'cinematic', 'cta'] },
    { k: 'platform', ico: 'i-grid', ar: 'المنصة', en: 'Platform', secs: ['platform'] },
    { k: 'onboarding', ico: 'i-userplus', ar: 'ابدأ', en: 'Get started', secs: ['onboarding'] },
    { k: 'dashboard', ico: 'i-chart', ar: 'لوحة التحكم', en: 'Dashboard', secs: ['dashboard'] },
    { k: 'regulatory', ico: 'i-scale', ar: 'التشريعات', en: 'Regulation', secs: ['regulatory'] },
    { k: 'twin', ico: 'i-graph', ar: 'التوأم الرقمي', en: 'Digital twin', secs: ['twin'] },
    { k: 'agents', ico: 'i-cpu', ar: 'شبكة الذكاء', en: 'AI network', secs: ['agents'] },
    { k: 'waai', ico: 'i-face', ar: 'واعي', en: 'WAAI', secs: ['waai'] },
    { k: 'simulation', ico: 'i-flask', ar: 'المحاكاة', en: 'Simulation', secs: ['simulation'] },
    { k: 'documents', ico: 'i-file', ar: 'الوثائق والأدلة', en: 'Documents', secs: ['documents', 'evidence'] },
    { k: 'identity', ico: 'i-globe', ar: 'الهوية', en: 'Identity', secs: ['identity', 'architecture'] }
  ];
  const pageOf = {};
  PAGES.forEach(p => { pageOf[p.k] = p; p.secs.forEach(s => { pageOf[s] = p; }); });
  const ALL = PAGES.flatMap(p => p.secs).map(id => document.getElementById(id)).filter(Boolean);
  let cur = null;

  function parse() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('/')) { const k = h.slice(1).split('/')[0]; return { page: pageOf[k] && pageOf[k].k === k ? pageOf[k] : PAGES[0], sec: null }; }
    if (h && pageOf[h]) return { page: pageOf[h], sec: h };
    return { page: PAGES[0], sec: null };
  }

  function render(page, sec, instant) {
    const changed = !cur || cur.k !== page.k;
    cur = page;
    ALL.forEach(el => { el.hidden = !page.secs.includes(el.id); });
    document.body.dataset.page = page.k;
    $$('#tabbar .tab').forEach(t => {
      const on = t.dataset.page === page.k;
      t.classList.toggle('on', on);
      if (on) { t.setAttribute('aria-current', 'page'); if (changed) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: instant ? 'auto' : 'smooth' }); }
      else t.removeAttribute('aria-current');
    });
    renderNext(); setTitle();
    A.refreshHeader && A.refreshHeader();
    const target = sec && sec !== page.secs[0] ? document.getElementById(sec) : null;
    if (target) requestAnimationFrame(() => window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 150, behavior: 'instant' }));
    else if (changed) window.scrollTo({ top: 0, behavior: 'instant' });
    if (changed) { const m = $('#main'); m.classList.remove('page-in'); void m.offsetWidth; m.classList.add('page-in'); }
    window.dispatchEvent(new Event('resize'));
  }

  function go(target) {
    const page = pageOf[target] || PAGES[0];
    const url = '#/' + page.k;
    if (location.hash !== url) history.pushState(null, '', url);
    render(page, target);
  }

  function setTitle() {
    if (!cur) return;
    document.title = cur.k === 'home'
      ? A.T('وعي — منصة الامتثال التنظيمي الذكية', 'WAEI — Intelligent Regulatory Compliance Platform')
      : `${A.T(cur.ar, cur.en)} — ${A.T('وعي', 'WAEI')}`;
  }

  function renderNext() {
    const box = $('#pageNext'); if (!box || !cur) return;
    const i = PAGES.indexOf(cur);
    if (cur.k === 'home') { box.innerHTML = ''; box.hidden = true; return; }
    const prev = PAGES[i - 1], next = PAGES[(i + 1) % PAGES.length];
    const card = (p, dir) => `<a href="#/${p.k}" class="pn-card pn-${dir}"><span class="pn-ico"><svg><use href="#${p.ico}"/></svg></span><span><small>${dir === 'prev' ? A.T('الصفحة السابقة', 'Previous page') : A.T('الصفحة التالية', 'Next page')}</small><b>${A.T(p.ar, p.en)}</b></span><svg class="pn-arrow ${dir === 'prev' ? 'ico-rev' : 'ico-dir'}"><use href="#i-arrow"/></svg></a>`;
    box.hidden = false;
    box.innerHTML = `<nav class="page-next" aria-label="${A.T('التنقل بين الصفحات', 'Page navigation')}">${prev ? card(prev, 'prev') : '<span></span>'}${card(next, 'next')}</nav>`;
  }

  /* map every in-page anchor to its page */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href').slice(1);
    if (h.startsWith('/')) { e.preventDefault(); go(h.slice(1)); return; }
    if (pageOf[h]) { e.preventDefault(); go(h); }
  });
  window.addEventListener('popstate', () => { const r = parse(); render(r.page, r.sec, true); });
  window.addEventListener('hashchange', () => { const r = parse(); if (!cur || r.page.k !== cur.k || r.sec) render(r.page, r.sec, true); });
  A.onLang(() => { renderNext(); setTitle(); });

  const first = parse();
  if (!location.hash.startsWith('#/')) history.replaceState(null, '', '#/' + first.page.k);
  render(first.page, first.sec, true);

  window.WAEI_ROUTER = { go, get page() { return cur && cur.k; } };
})();
