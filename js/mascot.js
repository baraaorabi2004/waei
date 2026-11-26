/* ==========================================================================
   واعي | WAAI — the WAEI pixel guide (approved design: shemagh + agal,
   earthy robe, crimson accents). Rendered as crisp SVG pixels with a
   state machine of 12 motion states bound to system states.
   ========================================================================== */
(function () {
  'use strict';
  const PAL = { K: '#30251F', W: '#F8F3E9', R: '#A51C30', S: '#D9A67C', s: '#C48F66', E: '#30251F', M: '#741C2B', m: '#5A1421', B: '#F8F3E9', b: '#E7D7C3', T: '#B8977A', O: '#A68B6A', C: '#741C2B', G: '#B39359', H: '#D9A67C' };

  const BODY = [
    '...KKKKKKKK...',
    '..KKKKKKKKKK..',
    '.RWRWRWRWRWRW.',
    '.WRWRWRWRWRWR.',
    '.RRWSSSSSSWRR.',
    '.WRSSSSSSSSRW.',
    '.RRSSSSSSSSRR.',
    '.RWSSSSSSSSWR.',
    '.WRSSSSSSSSRW.',
    '.RRSSSSSSSSRR.',
    '.RWSSSSSSSSWR.',
    '.WRSSSSSSSSRW.',
    '.RRSSSSSSSSRR.',
    '.RWBBBBBBBBWR.',
    '.WRbbBBBBbbRW.',
    '.TTOOOCCOOO...',
    '.TTOOOCCOOG...',
    '.TTOOOCCOOO...',
    '.TTOOOCCOOO...',
    '..OOOOOOOOOO..'
  ];
  const EYES = ['....EE..EE....', '....EE..EE....'];   // rows 7-8
  const MOUTH = ['.....MMMM.....', '......mm......'];  // rows 10-11
  const ARM = ['...........TT.', '...........TT.', '...........TT.', '...........TT.']; // rows 15-18
  const LEGS = ['...KKK..KKK...', '...KKK..KKK...'];   // rows 20-21

  function rects(rows, y0) {
    let out = '';
    rows.forEach((row, j) => {
      let i = 0;
      while (i < row.length) {
        const ch = row[i]; if (ch === '.') { i++; continue; }
        let k = i; while (k < row.length && row[k] === ch) k++;
        out += `<rect x="${i}" y="${y0 + j}" width="${k - i}" height="1.02" fill="${PAL[ch]}"/>`;
        i = k;
      }
    });
    return out;
  }
  const px = (list, fill) => list.map(([x, y, w = 1, h = 1]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`).join('');

  /* props for each state (coordinates in the 14×22 grid, may overflow) */
  const PROPS = {
    wave: `<g class="p-wave">${px([[12, 10, 2, 5], [12, 8, 2, 2]], PAL.T)}${px([[12, 6, 2, 2], [11, 6, 1, 1], [14, 6, 1, 1]], PAL.H)}</g>`,
    think: `<g class="p-think">${px([[14, 4, 1, 1], [15, 2, 2, 2]], '#E7D7C3')}<rect x="16.5" y="-3.5" width="6" height="4" rx=".6" fill="#FFFCF6" stroke="#D5B48D" stroke-width=".3"/>${px([[17.5, -2], [19, -2], [20.5, -2]], '#741C2B')}</g>`,
    read: `<g class="p-read">${px([[3, 15, 8, 4]], '#741C2B')}${px([[3.5, 15.4, 3.3, 3.2], [7.2, 15.4, 3.3, 3.2]], '#F8F3E9')}${px([[4, 16, 2.3, .3], [4, 17, 2.3, .3], [7.7, 16, 2.3, .3], [7.7, 17, 2.3, .3]], '#B39359')}</g>`,
    alert: `<g class="p-alert"><path d="M15 -3 L19 4 L11 4 Z" fill="#C48A2C" stroke="#30251F" stroke-width=".3"/>${px([[14.6, -1, .8, 2.6], [14.6, 2.3, .8, .8]], '#30251F')}</g>`,
    celebrate: `<g class="p-confetti">${[[-3, -2, '#A51C30'], [2, -4, '#B39359'], [8, -5, '#3E7B57'], [13, -3, '#B66E50'], [17, -1, '#A51C30'], [-1, 3, '#D5B48D'], [16, 5, '#B39359'], [5, -6, '#741C2B'], [11, -7, '#D5B48D']].map(([x, y, c], i) => `<rect class="cf" style="--d:${i * .12}s" x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`).join('')}</g>`,
    shield: `<g class="p-shield"><path d="M4 13.5 h6 v3.4 c0 2.4 -1.6 3.8 -3 4.6 c-1.4 -.8 -3 -2.2 -3 -4.6 Z" fill="#A51C30" stroke="#B39359" stroke-width=".5"/><path d="M5.6 17 l1.1 1.1 l2 -2.2" fill="none" stroke="#F8F3E9" stroke-width=".55"/></g>`,
    magnify: `<g class="p-magnify"><circle cx="14.5" cy="13" r="2.6" fill="rgba(213,180,141,.35)" stroke="#B39359" stroke-width=".7"/><rect x="12.4" y="15.2" width=".9" height="3.6" transform="rotate(35 12.8 15.2)" fill="#30251F"/></g>`,
    confused: `<g class="p-confused"><text x="13.5" y="2" font-size="4.2" font-weight="800" fill="#741C2B" font-family="Manrope, sans-serif">?</text><text x="-2.6" y="4" font-size="3" font-weight="800" fill="#B39359" font-family="Manrope, sans-serif">?</text></g>`,
    simulate: `<g class="p-sim"><rect x="14.4" y="9" width="7.6" height="6" rx=".4" fill="rgba(165,28,48,.12)" stroke="#A51C30" stroke-width=".25"/><polyline points="15,14 16.6,12.4 18,13.2 19.6,10.6 21.2,11.2" fill="none" stroke="#A51C30" stroke-width=".35"/><rect x="15" y="9.6" width="2.4" height=".4" fill="#B39359"/></g>`,
    tour: `<g class="p-tour">${px([[12, 14, 4, 1.4]], PAL.T)}${px([[16, 14, 1.4, 1.4]], PAL.H)}</g>`,
    guide: `<g class="p-guide"><path d="M15 3 c0-1.6 1-2.6 2.2-2.6 s2.2 1 2.2 2.6 v2.2 l.8 .9 h-6 l.8 -.9 Z" fill="#B39359"/><rect x="16.6" y="6.4" width="1.2" height=".8" fill="#30251F"/><circle cx="19.6" cy="1" r=".8" fill="#A51C30"/></g>`,
    talk: '', idle: ''
  };

  function svg(opts = {}) {
    const props = Object.keys(PROPS).map(k => PROPS[k]).join('');
    return `<svg class="waai-svg" viewBox="-4 -8 26 33" shape-rendering="crispEdges" aria-hidden="true">
      <ellipse class="w-shadow" cx="7" cy="22.4" rx="6.4" ry=".9" fill="rgba(48,37,31,.16)"/>
      <g class="w-figure">
        <g class="w-legs">${rects(LEGS, 20)}</g>
        <g class="w-body">${rects(BODY, 0)}
          <g class="w-eyes">${rects(EYES, 7)}</g>
          <g class="w-mouth">${rects(MOUTH, 10)}</g>
          <g class="w-arm">${rects(ARM, 15)}</g>
        </g>
        ${props}
      </g>
    </svg>`;
  }

  /* state machine: system state → motion state */
  const STATES = {
    wave:      { ar: 'يا هلا! أنا واعي، رح أساعدك تفهم امتثال مؤسستك.', en: 'Ahlan! I’m WAAI — I’ll help you understand your organisation’s compliance.', sys: 'User Onboarding', mo: 'Walking & Waving' },
    idle:      { ar: 'أنا هون إذا احتجت أي شي.', en: 'I’m right here whenever you need me.', sys: 'Idle', mo: 'Idle Animation' },
    think:     { ar: 'لحظة… عم أحلل انطباق التشريعات على نشاطك.', en: 'One moment… analysing which regulations apply to you.', sys: 'Analysis Running', mo: 'Thinking' },
    read:      { ar: 'عم أقرأ بنود العقد وأربطها بالمصادر القانونية.', en: 'Reading the contract clauses and linking them to legal sources.', sys: 'Document Processing', mo: 'Reading' },
    magnify:   { ar: 'عم أفحص الأدلة: هل هي كافية لإثبات الامتثال؟', en: 'Inspecting evidence — is it sufficient to prove compliance?', sys: 'Evidence Verification', mo: 'Magnifying Glass' },
    shield:    { ar: 'عم نتحقق من ضوابط الأمن والخصوصية… النتيجة بعد التحقق فقط.', en: 'Verifying security & privacy controls — results only after verification.', sys: 'Security Verification', mo: 'Shield Mode' },
    alert:     { ar: 'انتبه! اكتشفنا خطرًا يحتاج متابعة قبل الموعد النهائي.', en: 'Heads up! A risk was detected that needs action before the deadline.', sys: 'Risk Detected', mo: 'Warning' },
    confused:  { ar: 'المعلومات غير كافية، فبفضّل أمتنع عن الإجابة وأسألك سؤالًا أدق.', en: 'Not enough information — I’ll abstain and ask you a sharper question.', sys: 'Insufficient Information', mo: 'Confused Mode' },
    celebrate: { ar: 'ممتاز! اكتملت المهمة وتم التحقق منها.', en: 'Excellent! The task is complete and verified.', sys: 'Task Completed', mo: 'Celebration' },
    simulate:  { ar: 'خلينا نجرب السيناريو قبل ما نطبقه على المؤسسة.', en: 'Let’s test the scenario before applying it to the organisation.', sys: 'Simulation Running', mo: 'Simulation Guide' },
    talk:      { ar: 'خليني أشرحلك سبب هذا القرار والمصادر اللي اعتمد عليها.', en: 'Let me explain why this decision was made and which sources support it.', sys: 'Explanation', mo: 'Talking' },
    guide:     { ar: 'هذا القرار يحتاج مراجعة بشرية من مختص قبل اعتماده.', en: 'This decision needs human expert review before it is approved.', sys: 'Human Review Required', mo: 'Guidance & Notification' },
    tour:      { ar: 'تعال معي بجولة سريعة داخل منصة وعي.', en: 'Come with me on a quick tour of the WAEI platform.', sys: 'Guided Tour', mo: 'Walking & Pointing' }
  };

  function setState(root, st) {
    if (!root) return;
    root.className = root.className.replace(/\bst-\S+/g, '').trim() + ' st-' + st;
  }

  window.WAAI = { svg, STATES, setState };
})();
