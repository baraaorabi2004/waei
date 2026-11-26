/* WAEI — approved project content (V2.0 Refined Edition + IRSI) */
window.WAEI_DATA = {
  modules: [
    { code: '01', scene: 'citadel', en: 'Regulatory Intelligence', ar: 'الذكاء التنظيمي',
      dAr: 'مسؤول عن فهم التشريعات وتحديد انطباقها ومتابعة تغيّرها. المخرجات: التشريعات المنطبقة، أسباب الانطباق، الاستثناءات، والالتزامات المتأثرة بالتعديلات.',
      dEn: 'Understands legislation, determines its applicability and tracks change. Outputs: applicable laws, reasons for applicability, exceptions and obligations affected by amendments.',
      feats: [[3, 'Regulatory Change Tracker', 'متابعة التشريعات', 'Change tracking'], [22, 'Intelligent Regulatory Applicability Engine', 'تحديد الانطباق', 'Applicability'], [23, 'Legal Change Impact Engine', 'تحليل أثر التغيير', 'Change impact'], [15, 'Regulatory Impact Simulator', 'محاكاة السيناريوهات', 'Scenario simulation'], [14, 'Legal Knowledge Graph', 'المعرفة القانونية المترابطة', 'Connected legal knowledge']],
      algos: ['L-ARA', 'L-QIE', 'L-TRE', 'L-RIP'] },
    { code: '02', scene: 'amman', en: 'Compliance Intelligence', ar: 'ذكاء الامتثال',
      dAr: 'مسؤول عن تحديد حالة امتثال المؤسسة: فجوات الامتثال، المتطلبات غير المستوفاة، المعلومات الناقصة، ونتائج التدقيق.',
      dEn: 'Determines the organisation’s compliance state: compliance gaps, unmet requirements, missing information and audit results.',
      feats: [[1, 'AI Compliance Auditor', 'تدقيق الامتثال', 'Compliance audit'], [12, 'AI Policy Risk Detection', 'تحليل السياسات', 'Policy analysis'], [13, 'AI Legal & Compliance Tech', 'تحليل الوثائق ومقارنتها بالتشريعات', 'Documents vs. legislation'], [19, 'Compliance Digital Twin', 'التوأم الرقمي للامتثال', 'Compliance digital twin']],
      algos: ['L-ARA', 'L-LCR', 'L-ESI', 'L-CPR'] },
    { code: '03', scene: 'jerash', en: 'Contract Intelligence', ar: 'ذكاء العقود',
      dAr: 'تحليل العقود من الجوانب القانونية والتنظيمية والأمنية، مع توثيق العقود وتصنيف مخاطرها وكشف بنود الأمن السيبراني.',
      dEn: 'Analyses contracts from legal, regulatory and security angles — with contract notarisation, risk classification and cybersecurity clause detection.',
      feats: [[2, 'Contract Risk Intelligence', 'تحليل مخاطر العقود', 'Contract risk'], [16, 'Cybersecurity Contract Auditor', 'تدقيق بنود الأمن السيبراني', 'Security clauses'], [11, 'ContractTrust', 'توثيق العقود', 'Contract trust']],
      algos: ['L-SDI', 'L-LCR', 'L-PUR', 'L-ESI'] },
    { code: '04', scene: 'ajloun', en: 'Privacy & Cybersecurity', ar: 'الخصوصية والأمن السيبراني',
      dAr: 'امتثال المؤسسة لمتطلبات الخصوصية والأمن ومخاطر الأطراف الخارجية. هذا القسم لا يتحول إلى IDS أو SIEM.',
      dEn: 'Privacy and security compliance and third-party risk. This centre does not become an IDS or SIEM.',
      feats: [[4, 'Privacy Risk & Compliance Monitor', 'مراقبة امتثال الخصوصية', 'Privacy monitoring'], [25, 'PrivacyGuard AI', 'إدارة امتثال حماية البيانات', 'Data protection'], [26, 'AI Third-Party Risk Auditor', 'تدقيق الموردين ومزودي الخدمات', 'Supplier risk']],
      algos: ['L-PUR', 'L-ARA', 'L-ESI', 'L-CPR'] },
    { code: '05', scene: 'ajloun', en: 'Document & Evidence Trust', ar: 'ثقة الوثائق والأدلة',
      dAr: 'حماية الوثائق والأدلة والتحقق منها، مع سلسلة الحيازة وكشف التلاعب وتبادل الوثائق بمبدأ Zero Trust.',
      dEn: 'Protects and verifies documents and evidence — chain of custody, tamper detection and Zero Trust document exchange.',
      feats: [[8, 'Document Integrity & Audit Platform', 'سلامة الوثائق', 'Document integrity'], [24, 'Secure Evidence Vault', 'خزنة الأدلة الآمنة', 'Evidence vault'], [17, 'Evidence-Based AI', 'الذكاء الاصطناعي القائم على الأدلة', 'Evidence-based AI']],
      algos: ['L-SDI', 'L-ESI', 'L-PUR'] },
    { code: '06', scene: 'jerash', en: 'Governance Intelligence', ar: 'ذكاء الحوكمة',
      dAr: 'تدقيق الحوكمة والقرارات والإجراءات المؤسسية. النظام يحدد مؤشرات ومخاطر تحتاج مراجعة، ولا يصدر اتهامات أو عقوبات تلقائية.',
      dEn: 'Audits governance, decisions and procedures. The system flags indicators that need review — it never issues automatic accusations or penalties.',
      feats: [[5, 'AI Governance Audit', 'تدقيق الحوكمة', 'Governance audit'], [6, 'Conflict of Interest Detector', 'مؤشرات تضارب المصالح', 'Conflict indicators'], [20, 'Human Review Workflow', 'المراجعة البشرية', 'Human review']],
      algos: ['L-ESI', 'L-LCR', 'L-CPR', 'L-MAV'] },
    { code: '07', scene: 'wadirum', en: 'Compliance Action', ar: 'تنفيذ الامتثال',
      dAr: 'تحويل نتائج التدقيق إلى إجراءات ومهام قابلة للتنفيذ، مع إدارة الالتزامات وخطط المعالجة والمخاطر التنبؤية.',
      dEn: 'Turns audit results into actionable tasks — obligation management, remediation plans and predictive compliance risk.',
      feats: [[7, 'Smart Obligation Manager', 'إدارة الالتزامات', 'Obligations'], [27, 'Automated Compliance Remediation', 'خطط المعالجة', 'Remediation'], [21, 'Phased MVP', 'التنفيذ المرحلي', 'Phased delivery']],
      algos: ['L-ARP', 'L-CPR', 'L-ESI', 'L-RIP'] },
    { code: '08', scene: 'petra', en: 'Enterprise Legal Assistant', ar: 'المساعد القانوني المؤسسي',
      dAr: 'مساعدة المؤسسات على فهم المتطلبات القانونية والعقود، مع التحقق من الادعاءات القانونية والامتناع عند عدم اليقين.',
      dEn: 'Helps organisations understand legal requirements and contracts — verifying legal claims and abstaining under uncertainty.',
      feats: [[9, 'Startup Legal Navigator', 'إرشاد الشركات الناشئة', 'Startup guidance'], [10, 'SME Legal Copilot', 'المساعدة القانونية للمؤسسات', 'SME copilot'], [28, 'Legal AI Hallucination Detection', 'كشف الادعاءات غير المدعومة', 'Hallucination detection'], [18, 'AI Confidence & Abstention', 'التحقق والامتناع عند عدم اليقين', 'Confidence & abstention']],
      algos: ['L-QIE', 'L-LCR', 'L-ARA', 'L-PUR', 'L-MAV'] }
  ],

  algos: [
    ['AR-01', 'L-ARA', 'Legal Applicability Reasoning', 'تحديد التشريعات والالتزامات المنطبقة على مؤسسة معينة.', 'Determines the laws and obligations that apply to a specific organisation.', 1],
    ['AR-02', 'L-LCR', 'Legal Claim Reliability', 'التحقق من كل ادعاء قانوني ومنع الإجابات غير المدعومة.', 'Verifies every legal claim and blocks unsupported answers.', 1],
    ['AR-03', 'L-TRE', 'Temporal Regulatory Reasoning', 'تطبيق النسخة القانونية الصحيحة في التاريخ الصحيح.', 'Applies the correct legal version on the correct date.', 1],
    ['AR-04', 'L-ESI', 'Evidence Sufficiency Intelligence', 'هل الأدلة كافية لإثبات الامتثال، لا مجرد وجود ملفات.', 'Is the evidence sufficient to prove compliance — not just present.', 1],
    ['AR-05', 'L-RIP', 'Regulatory Impact Propagation', 'تحديد كل ما يتأثر بتعديل تشريعي.', 'Finds everything affected by a legislative amendment.', 1],
    ['AR-06', 'L-CPR', 'Compliance Predictive Risk', 'التنبؤ بمخاطر عدم الامتثال قبل وقوعها.', 'Predicts non-compliance risk before it happens.', 3],
    ['AR-07', 'L-ARP', 'Adaptive Remediation Planning', 'ترتيب الإجراءات التصحيحية حسب الأهمية والمواعيد والموارد.', 'Prioritises corrective actions by importance, deadlines and resources.', 2],
    ['AR-08', 'L-QIE', 'Question Intelligence Engine', 'اختيار الأسئلة التي تقلل عدم اليقين بدل استبيان طويل.', 'Asks the questions that reduce uncertainty most — no long surveys.', 1],
    ['AR-09', 'L-SDI', 'Semantic Document Integrity', 'فهم شو تغيّر في الوثيقة وهل يؤثر قانونيًا.', 'Understands what changed in a document and whether it matters legally.', 2],
    ['AR-10', 'L-PUR', 'Privacy-Aware Utility Routing', 'أفضل مسار معالجة دون انتهاك سياسات الخصوصية.', 'The most useful processing path without violating privacy policy.', 2],
    ['AR-11', 'L-CAL', 'Compliance Active Learning', 'التعلم من الحالات الأعلى قيمة بعد اعتماد المختصين.', 'Learns from the most valuable cases after expert approval.', 3],
    ['AR-12', 'L-MAV', 'Multi-Agent Verification', 'حل تعارضات الوكلاء بالمصادر والأدلة لا بالأغلبية.', 'Resolves agent conflicts by sources and evidence, not majority.', 2]
  ],

  agents: [
    ['Orchestrator Agent', 'إدارة مسار العمل', 'Manages the workflow'],
    ['Regulatory Monitoring Agent', 'متابعة التعديلات', 'Tracks amendments'],
    ['Legal Retrieval Agent', 'استرجاع المصادر', 'Retrieves sources'],
    ['Applicability Agent', 'تحديد الانطباق', 'Determines applicability'],
    ['Compliance Audit Agent', 'تدقيق الامتثال', 'Audits compliance'],
    ['Contract Agent', 'تحليل العقود', 'Analyses contracts'],
    ['Privacy Agent', 'تدقيق الخصوصية', 'Audits privacy'],
    ['Governance Agent', 'تحليل الحوكمة', 'Analyses governance'],
    ['Third-Party Risk Agent', 'تدقيق الموردين', 'Audits suppliers'],
    ['Document Agent', 'معالجة الوثائق', 'Processes documents'],
    ['Evidence Agent', 'تقييم الأدلة', 'Assesses evidence'],
    ['Obligation Agent', 'إدارة الالتزامات', 'Manages obligations'],
    ['Risk Agent', 'تقييم المخاطر', 'Assesses risk'],
    ['Impact Agent', 'تحليل أثر التعديلات', 'Analyses amendment impact'],
    ['Remediation Agent', 'اقتراح المعالجة', 'Proposes remediation'],
    ['Legal Assistance Agent', 'المساعدة القانونية', 'Legal assistance'],
    ['Verification Agent', 'التحقق من النتائج', 'Verifies results'],
    ['Privacy & Safety Agent', 'حماية البيانات وضبط المعالجة', 'Data protection & processing control'],
    ['Abstention Agent', 'الامتناع عند عدم كفاية المعلومات', 'Abstains when information is insufficient'],
    ['Human Review Coordinator', 'إدارة المراجعات البشرية', 'Coordinates human reviews'],
    ['Learning Agent', 'إدارة دورة التعلم', 'Manages the learning cycle']
  ],
  /* example flow: cloud-vendor contract review */
  flow: [
    [1, 'Orchestrator', 'task accepted · scope=contract-review · org=demo', 't', 'المنسّق', 'تم قبول المهمة · النطاق: مراجعة عقد · المؤسسة: تجريبية'],
    [18, 'Privacy & Safety', 'PII masked · route=L-PUR(local) · policy OK', 'g', 'الخصوصية والسلامة', 'إخفاء البيانات الشخصية · مسار L-PUR محلي · السياسة سليمة'],
    [10, 'Document', 'parsed 14 clauses · SHA-256 sealed · L-SDI', 'g', 'الوثائق', 'تحليل 14 بندًا · ختم SHA-256 · L-SDI'],
    [3, 'Legal Retrieval', '6 sources retrieved · version @2026-11-26 · L-TRE', 'g', 'استرجاع المصادر', 'استرجاع 6 مصادر · نسخة 2026-11-26 · L-TRE'],
    [4, 'Applicability', '3 obligations apply · 1 unknown → ask (L-QIE)', 'y', 'الانطباق', '3 التزامات منطبقة · 1 غير محسوم ← سؤال (L-QIE)'],
    [6, 'Contract', 'clause 02 third-party sharing → risk: elevated', 'y', 'العقود', 'البند 02 المشاركة مع طرف ثالث ← خطر مرتفع'],
    [11, 'Evidence', 'retention evidence insufficient · L-ESI=0.41', 'r', 'الأدلة', 'أدلة مدة الاحتفاظ غير كافية · L-ESI=0.41'],
    [17, 'Verification', 'claims checked · 1 unsupported removed · L-LCR', 'g', 'التحقق', 'فحص الادعاءات · حذف ادعاء غير مدعوم · L-LCR'],
    [19, 'Abstention', 'retention period undefined → abstain on clause 01', 'y', 'الامتناع', 'مدة الاحتفاظ غير محددة ← امتناع عن البند 01'],
    [20, 'Human Review', 'escalated to legal reviewer · decision pending', 'y', 'المراجعة البشرية', 'تحويل لمراجع قانوني · القرار معلق']
  ],

  cases: [
    ['المستفيد الحقيقي', 'Beneficial Ownership', 'Applicability + Governance', 2],
    ['الضمان الاجتماعي', 'Social Security', 'Applicability + Obligation Manager', 2],
    ['حماية البيانات الشخصية', 'Personal Data Protection', 'PrivacyGuard + Evidence', 1],
    ['التعديلات التشريعية', 'Legislative Amendments', 'L-TRE + L-RIP + Digital Twin', 1],
    ['التراخيص المهنية', 'Professional Licences', 'Applicability + Obligation Manager', 2],
    ['العمالة غير الأردنية', 'Non-Jordanian Labour', 'Applicability + Compliance Auditor', 3],
    ['الفوترة الإلكترونية', 'E-Invoicing', 'Compliance + Evidence Verification', 3],
    ['التشريعات حسب النشاط الاقتصادي', 'Legislation by Economic Activity', 'L-ARA + L-QIE', 1]
  ],

  sims: [
    ['Regulatory Change', 'تعديل تشريع جديد', 'A new legislative amendment'],
    ['Business Expansion', 'إضافة نشاط أو فرع', 'Adding an activity or branch'],
    ['Evidence Completion', 'استكمال الأدلة الناقصة', 'Completing missing evidence'],
    ['Privacy Scenario', 'تغيير طريقة معالجة البيانات', 'Changing how data is processed'],
    ['Contract Scenario', 'تعديل شروط عقد', 'Amending contract terms'],
    ['Risk Forecast', 'تطور المخاطر مستقبلًا', 'How risk evolves over time'],
    ['Remediation Scenario', 'أثر خطة المعالجة', 'Impact of a remediation plan'],
    ['Digital Twin Timeline', 'تطور حالة المؤسسة عبر الزمن', 'Organisation state over time'],
    ['AI Verification Lab', 'اكتشاف الإجابات القانونية الخاطئة', 'Catching wrong legal answers']
  ],

  landmarks: [
    { id: 'petra', ar: 'البتراء', en: 'Petra', photo: 'petra.jpg', thumb: 't-petra.jpg', useAr: 'الصفحة الرئيسية وتسجيل الدخول، تعكس الثبات والثقة والهوية التاريخية.', useEn: 'Landing & sign-in — stability, trust and historical identity.' },
    { id: 'wadirum', ar: 'وادي رم', en: 'Wadi Rum', photo: 'wadi-rum.jpg', thumb: 't-wadirum.jpg', useAr: 'مختبر المحاكاة والتنبؤ بالمخاطر، مع حركة بطيئة للطبقات الصحراوية.', useEn: 'Simulation & risk-prediction lab, with slow-moving desert layers.' },
    { id: 'amman', ar: 'عمّان', en: 'Amman', photo: 't-amman.jpg', thumb: 't-amman.jpg', useAr: 'التوأم الرقمي للمؤسسات وخريطة الامتثال والأنشطة الاقتصادية.', useEn: 'Organisation digital twin, compliance map and economic activity.' },
    { id: 'ajloun', ar: 'قلعة عجلون', en: 'Ajloun Castle', photo: 't-ajloun.jpg', thumb: 't-ajloun.jpg', useAr: 'مركز الأمن السيبراني والخصوصية وحماية الأدلة.', useEn: 'Cybersecurity, privacy and evidence-protection centre.' },
    { id: 'jerash', ar: 'جرش', en: 'Jerash', photo: 't-jerash.jpg', thumb: 't-jerash.jpg', useAr: 'مركز المعرفة القانونية والتاريخ التشريعي والحوكمة.', useEn: 'Legal knowledge, legislative history and governance.' },
    { id: 'citadel', ar: 'جبل القلعة', en: 'Amman Citadel', photo: 't-citadel.jpg', thumb: 't-citadel.jpg', useAr: 'مركز التشريعات والاستدلال القانوني.', useEn: 'Legislation and legal reasoning centre.' }
  ],

  cine: [
    { scene: 'petra', en: 'Jordanian Identity', ar: 'ظهور الهوية الأردنية ومعالم المملكة', pAr: 'من البتراء إلى وادي رم، تبدأ القصة من جذور أردنية بفن البكسل والأنيميشن.', pEn: 'From Petra to Wadi Rum — the story begins with Jordanian roots, in pixel art and animation.', say: ['يا هلا! أنا واعي، رح أرافقكم بهاي الرحلة.', 'Ahlan! I’m WAAI — I’ll guide you through this journey.'], st: 'wave', vis: 'logo' },
    { scene: 'amman', en: 'The Problem', ar: 'عرض مشكلة المؤسسة وصعوبة متابعة التشريعات', pAr: 'مئات التشريعات والتعليمات، وتعديلات مستمرة، وأدلة مبعثرة… والمؤسسة ما بتعرف شو بنطبق عليها.', pEn: 'Hundreds of laws and instructions, constant amendments, scattered evidence — and no clear view of what applies.', say: ['هاي المشكلة اللي بتواجه كل مؤسسة.', 'This is the problem every organisation faces.'], st: 'confused', vis: 'chaos' },
    { scene: 'citadel', en: 'Amendment Detected', ar: 'اكتشاف تعديل تشريعي جديد', pAr: 'L-TRE يكتشف إصدارًا جديدًا ويطبق النسخة الصحيحة في التاريخ الصحيح.', pEn: 'L-TRE detects a new version and applies the right law on the right date.', say: ['انتبهوا! في تعديل جديد على موعد التقرير.', 'Heads up! A new amendment changes the reporting deadline.'], st: 'alert', vis: 'version' },
    { scene: 'wadirum', en: '21 Agents Activated', ar: 'تشغيل شبكة الوكلاء الأذكياء الـ21', pAr: 'المنسّق يوزع المهام عبر رسائل منظمة، وكل وكيل بصلاحيات محددة.', pEn: 'The Orchestrator dispatches tasks through structured messages — each agent with scoped permissions.', say: ['هسه الوكلاء بلشوا يشتغلوا مع بعض.', 'Now the agents start working together.'], st: 'think', vis: 'agents' },
    { scene: 'jerash', en: 'Knowledge Graph Propagation', ar: 'انتشار أثر التعديل داخل شبكة المعرفة القانونية', pAr: 'L-RIP يتتبع أثر التعديل على الالتزامات والسياسات والعقود والعمليات.', pEn: 'L-RIP traces the amendment through obligations, policies, contracts and processes.', say: ['شوفوا كيف الأثر بينتشر بالشبكة.', 'Watch the impact ripple through the graph.'], st: 'talk', vis: 'graph' },
    { scene: 'amman', en: 'Digital Twin Updated', ar: 'تحديث التوأم الرقمي للامتثال', pAr: 'التوأم الرقمي يعكس حالة المؤسسة الجديدة لحظيًا: أقسام، التزامات، ومخاطر.', pEn: 'The digital twin reflects the new organisational state instantly — departments, obligations, risk.', say: ['التوأم الرقمي صار محدّث.', 'The digital twin is now up to date.'], st: 'simulate', vis: 'iso' },
    { scene: 'ajloun', en: 'Evidence Gaps & Risk', ar: 'اكتشاف الأدلة الناقصة والمخاطر', pAr: 'L-ESI يكتشف أن الأدلة غير كافية، وL-CPR يرفع درجة الخطر.', pEn: 'L-ESI finds the evidence insufficient; L-CPR raises the risk score.', say: ['في أدلة ناقصة لازم نستكملها.', 'Some evidence is missing — we need to complete it.'], st: 'magnify', vis: 'gauge' },
    { scene: 'wadirum', en: 'Remediation Simulation', ar: 'محاكاة خطة المعالجة ومقارنة السيناريوهات', pAr: 'نقارن الأساس بالسيناريو قبل التنفيذ، داخل بيئة محاكاة معزولة.', pEn: 'Baseline vs. scenario compared before execution — inside an isolated simulation.', say: ['خلينا نجرب الخطة قبل ما نطبقها.', 'Let’s test the plan before applying it.'], st: 'simulate', vis: 'bars' },
    { scene: 'citadel', en: 'Verification & Human Review', ar: 'التحقق من النتائج والمراجعة البشرية', pAr: 'L-MAV يحل التعارضات بالمصادر، والقرار النهائي يمر على مختص بشري.', pEn: 'L-MAV resolves conflicts with sources; the final decision passes through a human expert.', say: ['القرار بحتاج مراجعة بشرية قبل الاعتماد.', 'This decision needs human review before approval.'], st: 'guide', vis: 'review' },
    { scene: 'petra', en: 'Verified Impact', ar: 'عرض الأثر النهائي ومؤشرات الأداء الموثقة', pAr: 'امتثال متحقَّق منه، مخاطر أقل، وقرارات قابلة للتفسير. وعي اليوم، أمان الغد.', pEn: 'Verified compliance, lower risk and explainable decisions. Today’s awareness, tomorrow’s safety.', say: ['تمت المهمة وتم التحقق منها!', 'Mission complete — and verified!'], st: 'celebrate', vis: 'kpi' }
  ],

  clauses: [
    { n: '01', ar: 'مدة الاحتفاظ بالبيانات', en: 'Data Retention Period', hl: 'hl-warn', xAr: 'يحتفظ المعالج بالبيانات «للمدة اللازمة» دون تحديد.', xEn: 'The processor retains data “as long as necessary” with no defined period.',
      sAr: 'تحتاج مراجعة', sEn: 'Needs review', cls: 's-pending', dAr: 'لم يتم تحديد مدة الاحتفاظ بشكل واضح.', dEn: 'The retention period is not clearly defined.', src: 'SRC · PDPL-ART-? · version check pending', c: [48, 34, 62] },
    { n: '02', ar: 'مشاركة البيانات مع طرف ثالث', en: 'Third-Party Data Sharing', hl: 'hl-bad', xAr: 'يجوز للمعالج مشاركة البيانات مع شركائه دون إشعار مسبق.', xEn: 'The processor may share data with partners without prior notice.',
      sAr: 'خطر مرتفع محتمل', sEn: 'Potentially high risk', cls: 's-bad', dAr: 'المشاركة دون إشعار أو أساس قانوني موثق.', dEn: 'Sharing without notice or a documented legal basis.', src: 'SRC · L-LCR verified 2/3 claims', c: [71, 60, 80] },
    { n: '03', ar: 'الإبلاغ عن الحوادث', en: 'Incident Reporting', hl: 'hl-ok', xAr: 'يبلغ المعالج عن أي حادث أمني خلال 72 ساعة.', xEn: 'The processor reports any security incident within 72 hours.',
      sAr: 'متوافق مبدئيًا', sEn: 'Preliminarily compliant', cls: 's-ok', dAr: 'البند واضح ومرتبط بدليل سياسة الحوادث.', dEn: 'Clear clause, linked to the incident-policy evidence.', src: 'SRC · EVD-0192 · SHA-256 ✓', c: [84, 77, 90] }
  ],

  twinNodes: {
    org:   { en: 'Organization', ar: 'المؤسسة: القلب اللي بربط جميع الأقسام بالتشريعات والأدلة.', arE: 'The core linking every department to legislation and evidence.', m: [['100', 'Obligations'], ['76%', 'Verified']], chips: ['L-RIP', 'Digital Twin'] },
    reg:   { en: 'Regulations', ar: 'المصادر القانونية وإصداراتها وشروط الانطباق.', arE: 'Legal sources, their versions and applicability conditions.', m: [['42', 'Applicable'], ['3', 'Amended']], chips: ['L-ARA', 'L-TRE'] },
    obl:   { en: 'Obligations', ar: 'الالتزامات المشتقة من التشريعات ومواعيدها.', arE: 'Obligations derived from legislation and their deadlines.', m: [['48', 'Active'], ['12', 'Reassess']], chips: ['Obligation Agent', 'L-ARP'] },
    evd:   { en: 'Evidence', ar: 'الأدلة المرتبطة بكل التزام وسلسلة حيازتها.', arE: 'Evidence linked to each obligation, with chain of custody.', m: [['312', 'Items'], ['8', 'Gaps']], chips: ['L-ESI', 'Evidence Vault'] },
    risk:  { en: 'Risk', ar: 'درجات المخاطر الحالية والتنبؤية وعواملها.', arE: 'Current and predictive risk scores and their factors.', m: [['64', 'Score'], ['3', 'Critical']], chips: ['L-CPR', 'Risk Agent'] },
    priv:  { en: 'Privacy', ar: 'معالجة البيانات الشخصية وسياسات الخصوصية.', arE: 'Personal-data processing and privacy policies.', m: [['18', 'Activities'], ['2', 'Open']], chips: ['L-PUR', 'PrivacyGuard'] },
    gov:   { en: 'Governance', ar: 'القرارات والإجراءات ومؤشرات تضارب المصالح.', arE: 'Decisions, procedures and conflict-of-interest indicators.', m: [['27', 'Decisions'], ['1', 'Flag']], chips: ['L-MAV', 'Governance Agent'] }
  },
  depts: {
    Governance: ['الإدارة العليا والحوكمة', 'Board & governance', 92, 'ok'],
    HR: ['الموارد البشرية', 'Human resources', 71, 'pending'],
    IT: ['تكنولوجيا المعلومات', 'Information technology', 58, 'bad'],
    Operations: ['العمليات', 'Operations', 80, 'ok'],
    Legal: ['الشؤون القانونية', 'Legal affairs', 66, 'pending']
  }
};
