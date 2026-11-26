/* ==========================================================================
   WAEI — Interactive onboarding + Intelligent Document & Evidence Center
   Everything here runs locally in the browser; no file ever leaves it.
   ========================================================================== */
(function () {
  'use strict';
  const A = window.WAEI_APP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const T = (ar, en) => A.T(ar, en);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waai = (id, st) => WAAI.setState($('#' + id), st);

  /* placeholders follow the language */
  A.onLang(() => $$('[data-ph-en]').forEach(el => { if (el.dataset.phAr === undefined) el.dataset.phAr = el.placeholder; el.placeholder = A.lang === 'en' ? el.dataset.phEn : el.dataset.phAr; }));

  /* frame day/night toggles (wizard + evidence) */
  [['wizTheme', 'wiz'], ['evTheme', 'ev']].forEach(([b, f]) => $('#' + b).addEventListener('click', () => {
    const el = $('#' + f); el.classList.toggle('night');
    $('#' + b).innerHTML = `<svg><use href="#i-${el.classList.contains('night') ? 'sun' : 'moon'}"/></svg>`;
  }));

  /* ======================================================================
     1. ONBOARDING WIZARD
     ====================================================================== */
  const STEPS = [['الحساب', 'Account'], ['نوع المؤسسة', 'Organisation'], ['بيانات المؤسسة', 'Details'], ['التقييم الأولي', 'Assessment'], ['الوثائق', 'Documents'], ['المراجعة', 'Review']];
  const SAY = [
    ['wave', 'يا هلا! أنا واعي، رح أرافقك خطوة بخطوة لتجهيز مساحة العمل.', 'Ahlan! I’m WAAI — I’ll walk you step by step through setting up your workspace.'],
    ['think', 'اختر نوع مؤسستك، وأنا بحدد نقطة البداية للتشريعات المحتملة.', 'Pick your organisation type and I’ll set the starting point for likely legislation.'],
    ['read', 'كل معلومة هون بتقلل الأسئلة اللي رح أسألك ياها لاحقًا.', 'Every detail here cuts down the questions I’ll need to ask later.'],
    ['magnify', 'هاي خريطة أولية. جاوب على السؤال تحت حتى نحسم البند الغامض.', 'Here’s a first map. Answer the question below to settle the uncertain item.'],
    ['talk', 'هاي الوثائق اللي بنحتاجها كأدلة. بتقدر ترفعها لاحقًا.', 'These are the documents we need as evidence — you can upload them later.'],
    ['guide', 'راجع كل شي قبل ما نجهز مساحة العمل.', 'Review everything before we prepare the workspace.']
  ];
  const ORG_TYPES = [
    ['startup', 'i-flask', 'شركة ناشئة', 'Startup', 'إرشاد الشركات الناشئة', 'Startup Legal Navigator'],
    ['sme', 'i-building', 'منشأة صغيرة ومتوسطة', 'SME', 'المساعد القانوني للمنشآت', 'SME Legal Copilot'],
    ['large', 'i-layers', 'شركة كبيرة', 'Enterprise', 'تدقيق شامل متعدد الأقسام', 'Multi-department audit'],
    ['fin', 'i-scale', 'مؤسسة مالية', 'Financial institution', 'متطلبات رقابية مشددة', 'Stricter supervision'],
    ['gov', 'i-shield', 'جهة حكومية', 'Public entity', 'حوكمة وشفافية', 'Governance & transparency'],
    ['npo', 'i-globe', 'منظمة غير ربحية', 'Non-profit', 'متطلبات التسجيل والتمويل', 'Registration & funding']
  ];
  const ROLE = { cco: ['مسؤول الامتثال', 'Compliance officer'], legal: ['مدير الشؤون القانونية', 'Legal manager'], exec: ['مدير تنفيذي', 'Executive'], ciso: ['مسؤول أمن المعلومات', 'Information security officer'], audit: ['مدقق داخلي', 'Internal auditor'] };
  const SECTOR = { tech: ['التكنولوجيا والبرمجيات', 'Technology & software'], fin: ['الخدمات المالية', 'Financial services'], health: ['الرعاية الصحية', 'Healthcare'], trade: ['التجارة والتجزئة', 'Trade & retail'], ind: ['الصناعة', 'Industry'], edu: ['التعليم', 'Education'] };

  const W = { step: 0, max: 0, org: null, qie: null, done: false };

  function renderSteps() {
    $('#wizSteps').innerHTML = STEPS.map((s, i) => `<li class="${i === W.step && !W.done ? 'cur' : ''} ${i < W.step || W.done ? 'done' : ''}"><button type="button" data-i="${i}" ${i > W.max ? 'disabled' : ''} aria-label="${T(s[0], s[1])}" ${i === W.step ? 'aria-current="step"' : ''}>${i < W.step || W.done ? '✓' : i + 1}</button><span>${T(s[0], s[1])}</span></li>`).join('');
    $$('#wizSteps button').forEach(b => b.addEventListener('click', () => { if (!W.done) go(+b.dataset.i); }));
  }
  function renderOrgTypes() {
    $('#orgTypes').innerHTML = ORG_TYPES.map(o => `<button type="button" class="opt" role="radio" aria-checked="${W.org === o[0]}" data-k="${o[0]}"><svg><use href="#${o[1]}"/></svg><b>${T(o[2], o[3])}</b><small>${T(o[4], o[5])}</small></button>`).join('');
    $$('#orgTypes .opt').forEach(b => b.addEventListener('click', () => { W.org = b.dataset.k; renderOrgTypes(); $('#wizSay').textContent = T('اختيار ممتاز! هيك بعرف من وين أبدأ.', 'Great choice — now I know where to start.'); }));
  }
  const flags = () => { const f = {}; $$('#wToggles input').forEach(i => f[i.dataset.k] = i.checked); return f; };

  function assessment() {
    const f = flags(), out = [];
    const add = (ar, en, algo, st = 'likely') => out.push({ ar, en, algo, st });
    add('التشريعات حسب النشاط الاقتصادي', 'Legislation by economic activity', 'L-ARA · L-QIE');
    add('الضمان الاجتماعي', 'Social security', 'Applicability · Obligations');
    if (W.org !== 'gov' && W.org !== 'npo') add('المستفيد الحقيقي', 'Beneficial ownership', 'Applicability · Governance');
    if (f.pii) add('حماية البيانات الشخصية', 'Personal data protection', 'PrivacyGuard · L-PUR', W.qie === 'unknown' ? 'abstain' : 'likely');
    if (f.vendors) add('مخاطر الأطراف الخارجية', 'Third-party risk', 'Third-Party Risk Auditor');
    if (f.labour) add('العمالة غير الأردنية', 'Non-Jordanian labour', 'Applicability · Auditor');
    if (f.invoice) add('الفوترة الإلكترونية', 'E-invoicing', 'Compliance · Evidence');
    if (f.licence) add('التراخيص المهنية', 'Professional licences', 'Obligation Manager');
    if (W.org === 'fin') add('متطلبات الرقابة المالية', 'Financial supervision requirements', 'L-ARA · L-TRE', 'question');
    return out;
  }
  function docs() {
    const f = flags(), d = [['السجل التجاري', 'Commercial registration', 'L-ESI'], ['شهادة الضمان الاجتماعي', 'Social security certificate', 'L-ESI']];
    if (W.org !== 'gov' && W.org !== 'npo') d.push(['إقرار المستفيد الحقيقي', 'Beneficial-owner declaration', 'L-ESI']);
    if (f.pii) d.push(['سياسة الخصوصية', 'Privacy policy', 'L-SDI'], ['سجل أنشطة المعالجة', 'Processing activities register', 'L-ESI']);
    if (f.vendors) d.push(['عقود الموردين ومعالجة البيانات', 'Vendor & data-processing agreements', 'L-SDI']);
    if (f.labour) d.push(['تصاريح العمل', 'Work permits', 'L-TRE']);
    if (f.invoice) d.push(['سجل الفواتير الإلكترونية', 'E-invoice records', 'L-ESI']);
    if (f.licence) d.push(['الترخيص المهني', 'Professional licence', 'L-TRE']);
    return d;
  }
  const ST = { likely: ['s-pending', 'مرجّح الانطباق', 'Likely applies'], question: ['s-info', 'يحتاج سؤالًا', 'Needs a question'], abstain: ['s-na', 'امتناع مؤقت', 'Abstained'] };

  function renderAssess() {
    const a = assessment();
    $('#assess').innerHTML = `<div class="as-sum"><span class="chip">${a.length} ${T('مجالات تنظيمية محتملة', 'likely regulatory areas')}</span><span class="chip chip--mono">≈ ${a.length * 6} ${T('التزامًا', 'obligations')}</span><span class="chip chip--mono">L-ARA</span></div>` +
      a.map((x, i) => `<div class="as-item" style="animation-delay:${i * 50}ms"><i class="dot ${ST[x.st][0].replace('s-', 'bg-')}"></i><div><b>${T(x.ar, x.en)}</b><small>${x.algo}</small></div><span class="status ${ST[x.st][0]}">${T(ST[x.st][1], ST[x.st][2])}</span></div>`).join('');
    const pii = flags().pii;
    const q = pii ? ['هل تنقل مؤسستك بيانات شخصية خارج الأردن؟', 'Does your organisation transfer personal data outside Jordan?'] : ['هل لدى مؤسستك فروع خارج عمّان؟', 'Does your organisation have branches outside Amman?'];
    $('#qie').innerHTML = `<span class="mono">L-QIE · ${T('السؤال الأعلى قيمة', 'Highest-value question')}</span><p>${T(q[0], q[1])}</p><div class="qa">${[['yes', 'نعم', 'Yes'], ['no', 'لا', 'No'], ['unknown', 'لا أعرف', 'I don’t know']].map(o => `<button type="button" data-v="${o[0]}" class="${W.qie === o[0] ? 'on' : ''}">${T(o[1], o[2])}</button>`).join('')}</div>`;
    $$('#qie button').forEach(b => b.addEventListener('click', () => {
      W.qie = b.dataset.v; renderAssess();
      if (W.qie === 'unknown') { waai('waaiWiz', 'confused'); $('#wizSay').textContent = T('ما في مشكلة. بمتنع مؤقتًا عن الحكم وبحوّل البند لمراجعة بشرية.', 'No problem — I’ll abstain for now and route the item to human review.'); }
      else { waai('waaiWiz', 'celebrate'); $('#wizSay').textContent = T('ممتاز، هيك حسمنا البند الغامض.', 'Great — that settles the uncertain item.'); setTimeout(() => waai('waaiWiz', 'magnify'), 1800); }
    }));
  }
  function renderDocs() {
    $('#docCheck').innerHTML = docs().map((d, i) => `<li style="animation-delay:${i * 50}ms"><span class="ck-ico"><svg><use href="#i-file"/></svg></span><span>${T(d[0], d[1])}<small>${d[2]}</small></span><span class="status s-bad"><i class="dot bg-bad"></i>${T('مطلوب', 'Required')}</span></li>`).join('');
  }
  function renderSummary() {
    const o = ORG_TYPES.find(x => x[0] === W.org), r = ROLE[$('#wRole').value], s = SECTOR[$('#wSector').value];
    const rows = [
      [T('الاسم', 'Name'), esc($('#wName').value.trim())], [T('البريد الإلكتروني', 'Email'), esc($('#wEmail').value.trim())],
      [T('الدور', 'Role'), T(r[0], r[1])], [T('نوع المؤسسة', 'Organisation type'), o ? T(o[2], o[3]) : '—'],
      [T('اسم المؤسسة', 'Organisation'), esc($('#wOrg').value.trim()) || '—'], [T('القطاع', 'Sector'), T(s[0], s[1])],
      [T('عدد الموظفين', 'Employees'), $('#wEmp').value], [T('المجالات المحتملة', 'Likely areas'), assessment().length + ' · ' + docs().length + ' ' + T('وثائق مطلوبة', 'documents required')]
    ];
    $('#wizSummary').innerHTML = rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  }

  function validate(i) {
    if (i === 0) {
      const n = $('#wName'), e = $('#wEmail');
      const okN = n.value.trim().length >= 2, okE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.value.trim());
      n.closest('.fld').classList.toggle('invalid', !okN); e.closest('.fld').classList.toggle('invalid', !okE);
      if (!okN) n.focus(); else if (!okE) e.focus();
      if (!(okN && okE)) { waai('waaiWiz', 'confused'); $('#wizSay').textContent = T('ناقصني الاسم أو بريد إلكتروني صحيح.', 'I still need your name and a valid email.'); }
      return okN && okE;
    }
    if (i === 1 && !W.org) { A.toast(T('اختر نوع المؤسسة أولًا', 'Choose an organisation type first')); waai('waaiWiz', 'confused'); return false; }
    return true;
  }
  function go(i) {
    W.step = i; W.max = Math.max(W.max, i);
    $$('.wiz-pane').forEach(p => p.classList.toggle('on', +p.dataset.step === i));
    if (i === 3) renderAssess(); if (i === 4) renderDocs(); if (i === 5) renderSummary();
    $('#wizBack').hidden = i === 0;
    $('#wizNextLbl').textContent = i === STEPS.length - 1 ? T('إنشاء مساحة العمل', 'Create workspace') : T('متابعة', 'Continue');
    waai('waaiWiz', SAY[i][0]); $('#wizSay').textContent = T(SAY[i][1], SAY[i][2]);
    const pct = Math.round((i / STEPS.length) * 100); $('#wizPct').textContent = pct + '%'; $('#wizBar').style.width = pct + '%';
    renderSteps();
  }
  function finish() {
    W.done = true; renderSteps();
    $$('.wiz-pane').forEach(p => p.classList.remove('on')); $('.wiz-nav').hidden = true;
    const org = esc($('#wOrg').value.trim()) || T('مؤسستك', 'your organisation');
    const box = document.createElement('div'); box.className = 'wiz-done'; box.id = 'wizDone';
    box.innerHTML = `<div class="big"><svg><use href="#i-check"/></svg></div><h3>${T('مساحة العمل جاهزة!', 'Your workspace is ready!')}</h3><p>${T(`جهّز وعي مساحة عمل تجريبية لـ ${org} مع ${assessment().length} مجالات تنظيمية و${docs().length} وثائق مطلوبة.`, `WAEI prepared a demo workspace for ${org} with ${assessment().length} regulatory areas and ${docs().length} required documents.`)}</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a href="#evidence" class="btn btn-primary">${T('انتقل لمركز الأدلة', 'Go to the Evidence Center')}</a><button type="button" class="btn btn-ghost" id="wizRestart">${T('ابدأ من جديد', 'Start over')}</button></div>`;
    $('#wizForm').appendChild(box);
    $('#wizPct').textContent = '100%'; $('#wizBar').style.width = '100%';
    waai('waaiWiz', 'celebrate'); $('#wizSay').textContent = T('تمت المهمة وتم التحقق منها! أهلًا بك في وعي.', 'Done and verified! Welcome to WAEI.');
    A.setFab('celebrate'); setTimeout(() => A.setFab('idle'), 3000);
    $('#wizRestart').addEventListener('click', () => { box.remove(); $('.wiz-nav').hidden = false; W.done = false; W.max = 0; go(0); });
  }
  $('#wizForm').addEventListener('submit', e => {
    e.preventDefault(); if (W.done) return;
    if (!validate(W.step)) return;
    if (W.step === STEPS.length - 1) finish(); else go(W.step + 1);
  });
  $('#wizBack').addEventListener('click', () => { if (W.step > 0) go(W.step - 1); });
  ['wName', 'wEmail'].forEach(id => $('#' + id).addEventListener('input', e => e.target.closest('.fld').classList.remove('invalid')));
  $('#wEmp').addEventListener('input', e => { $('#wEmpV').textContent = e.target.value; e.target.style.setProperty('--p', (e.target.value / 500 * 100) + '%'); });
  $('#wEmp').style.setProperty('--p', '9%');
  A.onLang(() => { renderOrgTypes(); if (!W.done) go(W.step); else renderSteps(); });

  /* ======================================================================
     2. DOCUMENT & EVIDENCE CENTER
     ====================================================================== */
  const CATS = [['contracts', 'العقود والاتفاقيات', 'Contracts & agreements'], ['privacy', 'حماية البيانات والخصوصية', 'Data protection & privacy'], ['cyber', 'الأمن السيبراني', 'Cybersecurity'], ['licences', 'التراخيص', 'Licences'], ['aigov', 'حوكمة الذكاء الاصطناعي', 'AI governance'], ['hr', 'الموارد البشرية', 'Human resources'], ['gov', 'الحوكمة المؤسسية', 'Corporate governance']];
  const STAT = {
    ok: ['s-ok', 'تم التحقق', 'Verified'], review: ['s-info', 'مراجعة بشرية', 'Human review'], pending: ['s-pending', 'بانتظار المراجعة', 'Awaiting review'],
    analyzing: ['s-na', 'قيد التحليل', 'Analyzing'], bad: ['s-bad', 'أدلة غير كافية', 'Insufficient evidence']
  };
  const REQUIRED = [['privacy', 'سجل أنشطة المعالجة', 'Processing activities register'], ['hr', 'شهادة الضمان الاجتماعي', 'Social security certificate']];
  let uid = 0;
  const lib = [
    ['Privacy_Policy.pdf', 'privacy', 1.2e6, 'ok'], ['Employee_Contract.docx', 'contracts', 340e3, 'review'], ['Security_Policy.pdf', 'cyber', 2.1e6, 'pending'],
    ['Company_License.pdf', 'licences', 640e3, 'ok'], ['AI_Governance.pdf', 'aigov', 910e3, 'bad'], ['Vendor_DPA.pdf', 'contracts', 450e3, 'ok'],
    ['Incident_Response.docx', 'cyber', 280e3, 'pending'], ['Board_Minutes.pdf', 'gov', 1.6e6, 'bad']
  ].map(([name, cat, size, st]) => ({ id: ++uid, name, cat, size, st, p: 100, d: '2026-11-2' + (uid % 6) }));
  const satisfied = new Set();
  const DEMO_POOL = [['Processing_Register.xlsx', 'privacy', 220e3], ['Social_Security_Certificate.pdf', 'hr', 380e3], ['Cloud_Vendor_Agreement.pdf', 'contracts', 1.4e6], ['Pentest_Report.pdf', 'cyber', 3.2e6], ['Board_Resolution.docx', 'gov', 190e3]];
  let demoI = 0;
  const ALLOWED = ['pdf', 'docx', 'xlsx', 'txt', 'png', 'jpg', 'jpeg'], MAX = 25 * 1024 * 1024;

  const ext = n => (n.split('.').pop() || '').toLowerCase();
  const badge = e => ['png', 'jpg', 'jpeg'].includes(e) ? 'img' : e;
  const fmt = b => b >= 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1e3)) + ' KB';
  const catName = k => { const c = CATS.find(c => c[0] === k) || CATS[0]; return T(c[1], c[2]); };

  function renderCats() { const v = $('#evCat').value || 'contracts'; $('#evCat').innerHTML = CATS.map(c => `<option value="${c[0]}">${T(c[1], c[2])}</option>`).join(''); $('#evCat').value = v; }
  function renderKpis() {
    $('#evTotal').textContent = lib.length;
    $('#evOk').textContent = lib.filter(d => d.st === 'ok').length;
    $('#evPend').textContent = lib.filter(d => ['pending', 'review', 'analyzing'].includes(d.st)).length;
    $('#evReq').textContent = REQUIRED.filter(r => !satisfied.has(r[0])).length;
  }
  function renderLib() {
    const q = ($('#evSearch').value || '').trim().toLowerCase();
    const items = lib.filter(d => !q || d.name.toLowerCase().includes(q) || catName(d.cat).toLowerCase().includes(q));
    $('#lib').innerHTML = items.length ? items.map(d => {
      const s = STAT[d.st], e = ext(d.name);
      return `<li data-id="${d.id}"><span class="ft-badge ${badge(e)}">${esc(e.toUpperCase())}</span>
        <div class="l-body"><div class="l-name" title="${esc(d.name)}">${esc(d.name)}</div><div class="l-meta"><span>${catName(d.cat)}</span><span class="mono">${fmt(d.size)}</span>${d.local ? `<span class="mono">· ${T('محلي', 'local')}</span>` : ''}</div>${d.st === 'analyzing' ? `<div class="l-prog"><i style="width:${d.p}%"></i></div>` : ''}</div>
        <span class="l-st ${s[0]}"><i class="dot ${s[0].replace('s-', 'bg-')}"></i>${T(s[1], s[2])}</span>
        <button class="l-del" aria-label="${T('حذف', 'Remove')} ${esc(d.name)}"><svg><use href="#i-x"/></svg></button></li>`;
    }).join('') : `<li class="lib-empty">${T('لا توجد وثائق مطابقة.', 'No matching documents.')}</li>`;
    $$('#lib .l-del').forEach(b => b.addEventListener('click', () => {
      const id = +b.closest('li').dataset.id, i = lib.findIndex(d => d.id === id);
      if (i > -1 && lib[i].st !== 'analyzing') { lib.splice(i, 1); renderLib(); renderKpis(); A.toast(T('تمت إزالة الوثيقة من القائمة', 'Document removed from the list')); }
    }));
  }
  let lastSay = ['idle', 'اختر التصنيف، وبعدين اسحب الملف أو أضف ملفًا تجريبيًا، وأنا بفحصه.', 'Pick a category, then drop a file or add a demo one — I’ll inspect it.'];
  const evSay = (st, ar, en) => { lastSay = [st, ar, en]; waai('waaiEv', st); $('#evSay').textContent = T(ar, en); };

  /* decide a deterministic, illustrative outcome */
  function outcome(d) {
    if (d.size === 0) return 'bad';
    if (/contract|agreement|عقد/i.test(d.name)) return 'review';
    let h = 0; for (const c of d.name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return ['ok', 'ok', 'ok', 'review', 'bad'][h % 5];
  }

  /* ---------- scanner ---------- */
  const SC_STEPS = [['استقبال الوثيقة', 'Receiving the document'], ['فحص سلامة الملف وبصمته الرقمية', 'Checking file integrity & fingerprint'], ['استخراج النصوص والبنود القانونية', 'Extracting text & legal clauses'], ['ربط المعلومات بالأدلة والالتزامات', 'Linking to evidence & obligations'], ['إعداد النتيجة الأولية', 'Preparing the initial result']];
  let scRunning = false, scIdx = -1;
  function renderScSteps() { $('#scSteps').innerHTML = SC_STEPS.map((s, i) => `<li class="${i < scIdx ? 'ok' : i === scIdx ? 'act' : ''}"><i></i>${T(s[0], s[1])}</li>`).join(''); }
  function scan(name, onTick, onDone) {
    if (scRunning) return false; scRunning = true;
    const sc = $('#scanner'); sc.classList.remove('done'); sc.classList.add('run');
    $('#scFile').textContent = name; $('#scState').textContent = 'SCANNING';
    const dur = A.reduce ? 600 : 3600, t0 = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / dur), pct = Math.round(p * 100);
      scIdx = Math.min(SC_STEPS.length - 1, Math.floor(p * SC_STEPS.length)); renderScSteps();
      $('#scPct').textContent = pct + '%'; $('#scBar').style.width = pct + '%';
      onTick && onTick(pct);
      if (p < 1) return requestAnimationFrame(tick);
      scIdx = SC_STEPS.length; renderScSteps(); sc.classList.remove('run'); sc.classList.add('done'); $('#scState').textContent = 'COMPLETE';
      scRunning = false; onDone && onDone(); pump();
    };
    requestAnimationFrame(tick); return true;
  }
  $('#scRun').addEventListener('click', () => { if (!scan($('#scFile').textContent)) A.toast(T('الفحص قيد التشغيل…', 'A scan is already running…')); });

  /* ---------- queue of documents to analyse ---------- */
  const queue = [];
  function pump() {
    if (scRunning || !queue.length) return;
    const d = queue.shift();
    evSay('magnify', `عم أفحص ${d.name}…`, `Inspecting ${d.name}…`);
    scan(d.name, pct => { d.p = pct; const bar = $(`#lib li[data-id="${d.id}"] .l-prog i`); if (bar) bar.style.width = pct + '%'; }, () => {
      d.st = outcome(d);
      if (d.st !== 'bad' && REQUIRED.some(r => r[0] === d.cat)) satisfied.add(d.cat);
      renderLib(); renderKpis();
      const m = {
        ok: ['celebrate', `تم التحقق من ${d.name} وربطه بالالتزامات.`, `${d.name} verified and linked to obligations.`],
        review: ['guide', `${d.name} بحتاج مراجعة بشرية قبل اعتماده كدليل.`, `${d.name} needs human review before it counts as evidence.`],
        bad: ['alert', `الأدلة في ${d.name} غير كافية؛ رح أقترح ما ينقصها.`, `Evidence in ${d.name} is insufficient — I’ll suggest what’s missing.`]
      }[d.st];
      evSay(m[0], m[1], m[2]);
    });
  }
  function addDoc(name, size, cat, local) {
    const e = ext(name);
    if (!ALLOWED.includes(e)) { A.toast(T(`نوع الملف غير مدعوم: .${e}`, `Unsupported file type: .${e}`)); evSay('confused', 'هذا النوع من الملفات غير مدعوم.', 'That file type isn’t supported.'); return; }
    if (size > MAX) { A.toast(T('الملف أكبر من 25 ميجابايت', 'File is larger than 25 MB')); return; }
    const d = { id: ++uid, name, cat, size, st: 'analyzing', p: 0, local };
    lib.unshift(d); queue.push(d); renderLib(); renderKpis(); pump();
  }
  function handleFiles(files) {
    const cat = $('#evCat').value; const list = Array.from(files || []);
    if (!list.length) return;
    list.slice(0, 10).forEach(f => addDoc(f.name, f.size, cat, true));
    if (list.length > 10) A.toast(T('تمت إضافة أول 10 ملفات فقط', 'Only the first 10 files were added'));
  }
  const drop = $('#drop');
  $('#evFile').addEventListener('change', e => { handleFiles(e.target.files); e.target.value = ''; });
  drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#evFile').click(); } });
  ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'dragend'].forEach(t => drop.addEventListener(t, () => drop.classList.remove('over')));
  drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); handleFiles(e.dataTransfer.files); });
  /* stop the browser opening a file dropped just outside the zone */
  ['dragover', 'drop'].forEach(t => $('#ev').addEventListener(t, e => { if (!drop.contains(e.target)) e.preventDefault(); }));
  $('#evDemo').addEventListener('click', () => { const p = DEMO_POOL[demoI++ % DEMO_POOL.length]; $('#evCat').value = p[1]; addDoc(p[0], p[2], p[1], false); });
  $('#evSearch').addEventListener('input', renderLib);

  /* ---------- 8 features ---------- */
  const FEATS = [
    ['i-eye', 'Intelligent Scanning', 'استخراج النصوص والبنود القانونية.', 'Extracts text and legal clauses.'],
    ['i-layers', 'Smart Classification', 'التصنيف الذكي للوثائق حسب محتواها.', 'Classifies documents by their content.'],
    ['i-shield', 'Document Integrity', 'التحقق من سلامة الملفات وبصمتها الرقمية.', 'Verifies file integrity and digital fingerprints.'],
    ['i-lock', 'Secure Evidence Vault', 'حماية الوثائق وإدارة صلاحيات الوصول.', 'Protects documents and manages access rights.'],
    ['i-graph', 'Legal Evidence Mapping', 'ربط الوثائق بالتشريعات والالتزامات.', 'Links documents to legislation and obligations.'],
    ['i-clock', 'Version History', 'متابعة إصدارات الوثيقة وتعديلاتها.', 'Tracks document versions and changes.'],
    ['i-alert', 'Missing Evidence', 'تحديد الوثائق والأدلة التي تحتاجها المؤسسة.', 'Identifies the documents and evidence you still need.'],
    ['i-user', 'Human Review', 'تحويل الحالات غير المؤكدة للمراجعة البشرية.', 'Routes uncertain cases to human review.']
  ];
  function renderFeats() { $('#evFeats').innerHTML = FEATS.map(f => `<div class="ev-feat"><svg><use href="#${f[0]}"/></svg><b>${f[1]}</b><span>${T(f[2], f[3])}</span></div>`).join(''); }

  function renderEv() {
    renderCats(); renderLib(); renderKpis(); renderScSteps(); renderFeats();
    evSay(...lastSay);
  }
  A.onLang(renderEv);
})();
