/* ==========================================================================
   WAEI — complete Arabic localisation layer
   Any English UI string rendered on the page (static or dynamic) is mapped
   to Arabic while the page is in Arabic mode, and restored in English mode.
   Only technical identifiers stay as-is (L-ARA, AR-01, SHA-256, file names,
   hex codes, font family names).
   ========================================================================== */
(function () {
  'use strict';
  const AR = {
    /* hero / stats / kickers */
    'Jordanian Heritage · Intelligent Future': 'إرث أردني · مستقبل ذكي',
    'Adaptive · Evidence-Driven': 'تكيّفي · قائم على الأدلة',
    'PIXEL ART · PETRA · AL-KHAZNEH': 'فن البكسل · البتراء · الخزنة',
    'Product Features': 'خاصية أساسية', 'ARC Algorithms': 'خوارزمية بحثية', 'AI Agents': 'وكيلًا ذكيًا',
    'From Legislation to Decision': 'من التشريع إلى القرار', 'Three Strengths': 'ثلاث نقاط قوة',
    '8 Modules · 30 Features · 12 Algorithms': '8 مراكز · 30 خاصية · 12 خوارزمية',
    'Interactive Onboarding · 6 Steps': 'الانضمام التفاعلي · 6 خطوات',
    'UI-C · Executive Intelligence Center': 'لوحة التحكم التنفيذية',
    'UI-D · Regulatory & Compliance Intelligence': 'الذكاء التنظيمي وذكاء الامتثال',
    'UI-E · Interactive Compliance Digital Twin': 'التوأم الرقمي التفاعلي للامتثال',
    'UI-G · Multi-Agent Intelligence Center': 'مركز ذكاء الوكلاء المتعددين',
    'The WAEI Guide': 'مرشد وعي',
    'UI-H / UI-I · Regulatory Impact Simulator': 'محاكي الأثر التنظيمي',
    'UI-F · Contracts, Documents & Evidence': 'العقود والوثائق والأدلة',
    'WAEI — Intelligent Document & Evidence Center': 'وعي — مركز الوثائق والأدلة الذكي',
    'Premium Cinematic Pixel Art × Real Photography': 'فن بكسل سينمائي × تصوير حقيقي',
    'UI-A · UI-B · Design System & Information Architecture': 'نظام التصميم وهيكلة المعلومات',
    /* journey + pipeline */
    'Regulatory Intelligence': 'الذكاء التنظيمي', 'Compliance Digital Twin': 'التوأم الرقمي للامتثال',
    'Privacy & Security': 'الخصوصية والأمن', 'Adaptive Intelligence': 'الذكاء التكيفي',
    'Legislation': 'التشريع', 'Applicability': 'الانطباق', 'Obligations': 'الالتزامات', 'Evidence': 'الأدلة',
    'Risk': 'المخاطر', 'Remediation': 'المعالجة', 'Human Review': 'المراجعة البشرية',
    /* pillars + motion */
    'Scientific Intelligence': 'الذكاء العلمي', 'Engineering Excellence': 'التميز الهندسي', 'Jordanian Visual Experience': 'التجربة البصرية الأردنية',
    'Intelligence in Motion': 'الذكاء في حركة', 'Animated connections · Document scanning · Agent activity': 'روابط متحركة · فحص الوثائق · نشاط الوكلاء',
    'LIVE': 'مباشر', 'AI CORE': 'نواة الذكاء', 'Documents': 'الوثائق', 'Verification': 'التحقق', 'Privacy': 'الخصوصية',
    /* modules + features */
    'Compliance Intelligence': 'ذكاء الامتثال', 'Contract Intelligence': 'ذكاء العقود', 'Privacy & Cybersecurity': 'الخصوصية والأمن السيبراني',
    'Document & Evidence Trust': 'ثقة الوثائق والأدلة', 'Governance Intelligence': 'ذكاء الحوكمة', 'Compliance Action': 'تنفيذ الامتثال',
    'Enterprise Legal Assistant': 'المساعد القانوني المؤسسي',
    'Regulatory Change Tracker': 'متتبع التغييرات التنظيمية', 'Intelligent Regulatory Applicability Engine': 'محرك الانطباق التنظيمي الذكي',
    'Legal Change Impact Engine': 'محرك أثر التغييرات القانونية', 'Regulatory Impact Simulator': 'محاكي الأثر التنظيمي', 'Legal Knowledge Graph': 'شبكة المعرفة القانونية',
    'AI Compliance Auditor': 'مدقق الامتثال الذكي', 'AI Policy Risk Detection': 'كشف مخاطر السياسات', 'AI Legal & Compliance Tech': 'تقنيات الامتثال القانوني الذكية',
    'Contract Risk Intelligence': 'ذكاء مخاطر العقود', 'Cybersecurity Contract Auditor': 'مدقق بنود الأمن السيبراني', 'ContractTrust': 'موثوقية العقود',
    'Privacy Risk & Compliance Monitor': 'مراقب مخاطر وامتثال الخصوصية', 'PrivacyGuard AI': 'حارس الخصوصية الذكي', 'AI Third-Party Risk Auditor': 'مدقق مخاطر الأطراف الخارجية',
    'Document Integrity & Audit Platform': 'منصة سلامة الوثائق وتدقيقها', 'Secure Evidence Vault': 'خزنة الأدلة الآمنة', 'Evidence-Based AI': 'ذكاء قائم على الأدلة',
    'AI Governance Audit': 'تدقيق حوكمة الذكاء الاصطناعي', 'Conflict of Interest Detector': 'كاشف تضارب المصالح', 'Human Review Workflow': 'مسار المراجعة البشرية',
    'Smart Obligation Manager': 'مدير الالتزامات الذكي', 'Automated Compliance Remediation': 'المعالجة الآلية للامتثال', 'Phased MVP': 'التنفيذ المرحلي',
    'Startup Legal Navigator': 'مرشد الشركات الناشئة القانوني', 'SME Legal Copilot': 'المساعد القانوني للمنشآت', 'Legal AI Hallucination Detection': 'كشف الهلوسة القانونية',
    'AI Confidence & Abstention': 'الثقة والامتناع الذكي',
    '#29 · FRAMEWORK': 'الإطار 29', '#30 · FRAMEWORK': 'الإطار 30',
    'Jordanian Regulatory Compliance Framework': 'إطار الامتثال التنظيمي الأردني', 'Technical Architecture & AI Intelligence Framework': 'إطار المعمارية التقنية والذكاء الاصطناعي',
    /* onboarding */
    'Jordanian Regulatory Intelligence': 'الذكاء التنظيمي الأردني', 'Account': 'الحساب', 'Organisation type': 'نوع المؤسسة',
    'Organisation data': 'بيانات المؤسسة', 'Initial assessment': 'التقييم الأولي', 'Review': 'المراجعة',
    'Applicability · Obligations': 'الانطباق · الالتزامات', 'Applicability · Governance': 'الانطباق · الحوكمة', 'PrivacyGuard · L-PUR': 'حارس الخصوصية · L-PUR',
    'Third-Party Risk Auditor': 'مدقق مخاطر الأطراف الخارجية', 'Applicability · Auditor': 'الانطباق · التدقيق', 'Compliance · Evidence': 'الامتثال · الأدلة',
    'Obligation Manager': 'مدير الالتزامات',
    /* dashboard */
    'Overview': 'نظرة عامة', 'Executive Dashboard': 'لوحة التحكم التنفيذية', 'Organization Profile': 'ملف المؤسسة', 'Intelligence': 'الذكاء',
    'Compliance Center': 'مركز الامتثال', 'Evidence Vault': 'خزنة الأدلة', 'Digital Twin': 'التوأم الرقمي', 'Assurance': 'الضمان',
    'Simulation Lab': 'مختبر المحاكاة', 'AI Intelligence Center': 'مركز الذكاء الاصطناعي', 'Executive Intelligence Center': 'مركز الذكاء التنفيذي',
    'SCOPE · 100 obligations': 'النطاق · 100 التزام', 'UPDATED · 2026-11-26 09:40': 'آخر تحديث · 2026-11-26 09:40',
    'Verified Compliance': 'الامتثال المتحقق منه', '76 / 100 verified': '76 / 100 متحقق منها', 'Risk Score': 'درجة المخاطر',
    'L-CPR · weighted assessment': 'L-CPR · تقييم موزون', 'Active Obligations': 'الالتزامات النشطة', '12 reassessment required': '12 تحتاج إعادة تقييم',
    'Pending Reviews': 'المراجعات المعلقة', 'Human-in-the-loop': 'بإشراف بشري', 'Compliance Evolution': 'تطور الامتثال',
    'Month': 'شهري', 'Quarter': 'ربعي', 'Year': 'سنوي', 'Compliance Distribution': 'توزيع الامتثال',
    'Compliant': 'ممتثل', 'Non-Compliant': 'غير ممتثل', 'Evidence Gaps': 'فجوات الأدلة', 'Reassessment': 'إعادة التقييم',
    'Regulatory Intelligence Feed': 'موجز الذكاء التنظيمي', 'Regulatory amendment detected': 'تم اكتشاف تعديل تشريعي', 'Missing mandatory evidence': 'أدلة إلزامية ناقصة',
    'Upcoming obligation deadline': 'موعد التزام يقترب', 'Human review pending': 'مراجعة بشرية معلقة', 'Compliance by Domain': 'الامتثال حسب المجال',
    'Data Protection': 'حماية البيانات', 'Corporate Governance': 'الحوكمة المؤسسية', 'Social Security': 'الضمان الاجتماعي',
    'Contract Compliance': 'امتثال العقود', 'Regulatory Reporting': 'التقارير التنظيمية', 'DEMO': 'تجريبي',
    'Apr': 'نيسان', 'May': 'أيار', 'Jun': 'حزيران', 'Jul': 'تموز', 'Aug': 'آب', 'Sep': 'أيلول', 'Oct': 'تشرين 1', 'Nov': 'تشرين 2',
    'Q1': 'ر1', 'Q2': 'ر2', 'Q3': 'ر3', 'Q4': 'ر4',
    /* regulatory */
    'Regulatory Intelligence Center': 'مركز الذكاء التنظيمي', 'Compliance Intelligence Center': 'مركز ذكاء الامتثال', 'Regulatory Timeline': 'الخط الزمني التنظيمي',
    'Hypothetical regulatory amendment': 'تعديل تنظيمي افتراضي', 'Previous Version': 'النسخة السابقة', 'New Version': 'النسخة الجديدة',
    'Governance': 'الحوكمة', 'Obligation Manager ': 'مدير الالتزامات', 'Compliance Auditor': 'مدقق الامتثال', 'Compliance': 'الامتثال',
    'Evidence Verification': 'التحقق من الأدلة', 'PrivacyGuard': 'حارس الخصوصية',
    /* twin */
    'WAEI Organization Digital Twin': 'التوأم الرقمي للمؤسسة', 'Interactive Intelligence Map': 'خريطة ذكاء تفاعلية',
    '2D Graph': 'الشبكة', '3D Organization': 'المؤسسة ثلاثية الأبعاد', 'Timeline': 'الخط الزمني', 'Regulations': 'التشريعات',
    'ORGANIZATION': 'المؤسسة', 'Organization': 'المؤسسة', 'HR': 'الموارد البشرية', 'IT': 'التقنية', 'Operations': 'العمليات', 'Legal': 'القانونية',
    'Law V1 effective': 'سريان القانون V1', 'Amendment V2': 'التعديل V2', '42 obligations mapped': 'ربط 42 التزامًا', '+3 reassess': '+3 إعادة تقييم',
    'Evidence vault sealed': 'إغلاق خزنة الأدلة', '8 gaps found': 'اكتشاف 8 فجوات', 'Selected Node': 'العقدة المحددة',
    'Verified': 'تم التحقق', 'Applicable': 'منطبقة', 'Amended': 'معدّلة', 'Active': 'نشطة', 'Reassess': 'إعادة تقييم', 'Items': 'عنصر',
    'Gaps': 'فجوات', 'Score': 'الدرجة', 'Critical': 'حرجة', 'Activities': 'أنشطة', 'Open': 'مفتوحة', 'Decisions': 'قرارات', 'Flag': 'مؤشر',
    'Obligation Agent': 'وكيل الالتزامات', 'Risk Agent': 'وكيل المخاطر', 'Governance Agent': 'وكيل الحوكمة', 'Status': 'الحالة',
    'Pending Review': 'بانتظار المراجعة', 'At Risk': 'معرّض للخطر', 'Department': 'القسم',
    /* agents */
    'WAEI Intelligence Network': 'شبكة ذكاء وعي', '21 specialised AI agents': '21 وكيلًا ذكيًا متخصصًا', 'ORCHESTRATOR': 'المنسّق',
    'Orchestrator Agent': 'الوكيل المنسّق', 'Regulatory Monitoring Agent': 'وكيل الرصد التنظيمي', 'Legal Retrieval Agent': 'وكيل استرجاع المصادر',
    'Applicability Agent': 'وكيل الانطباق', 'Compliance Audit Agent': 'وكيل تدقيق الامتثال', 'Contract Agent': 'وكيل العقود', 'Privacy Agent': 'وكيل الخصوصية',
    'Third-Party Risk Agent': 'وكيل مخاطر الموردين', 'Document Agent': 'وكيل الوثائق', 'Evidence Agent': 'وكيل الأدلة', 'Impact Agent': 'وكيل الأثر',
    'Remediation Agent': 'وكيل المعالجة', 'Legal Assistance Agent': 'وكيل المساعدة القانونية', 'Verification Agent': 'وكيل التحقق',
    'Privacy & Safety Agent': 'وكيل الخصوصية والسلامة', 'Abstention Agent': 'وكيل الامتناع', 'Human Review Coordinator': 'منسّق المراجعة البشرية', 'Learning Agent': 'وكيل التعلم',
    'Legal Applicability Reasoning': 'الاستدلال على الانطباق القانوني', 'Legal Claim Reliability': 'موثوقية الادعاءات القانونية', 'Temporal Regulatory Reasoning': 'الاستدلال التنظيمي الزمني',
    'Evidence Sufficiency Intelligence': 'ذكاء كفاية الأدلة', 'Regulatory Impact Propagation': 'انتشار الأثر التنظيمي', 'Compliance Predictive Risk': 'التنبؤ بمخاطر الامتثال',
    'Adaptive Remediation Planning': 'التخطيط التكيفي للمعالجة', 'Question Intelligence Engine': 'محرك الأسئلة الذكية', 'Semantic Document Integrity': 'السلامة الدلالية للوثائق',
    'Privacy-Aware Utility Routing': 'التوجيه الواعي بالخصوصية', 'Compliance Active Learning': 'التعلم النشط للامتثال', 'Multi-Agent Verification': 'التحقق متعدد الوكلاء',
    /* waai map */
    'User Onboarding': 'انضمام المستخدم', 'Walking & Waving': 'المشي والتلويح', 'Idle': 'الانتظار', 'Idle Animation': 'حركة الانتظار',
    'Analysis Running': 'التحليل قيد التشغيل', 'Thinking': 'التفكير', 'Document Processing': 'معالجة الوثائق', 'Reading': 'القراءة',
    'Magnifying Glass': 'العدسة المكبرة', 'Security Verification': 'التحقق الأمني', 'Shield Mode': 'وضع الدرع', 'Risk Detected': 'اكتشاف خطر',
    'Warning': 'التنبيه', 'Insufficient Information': 'معلومات غير كافية', 'Confused Mode': 'وضع الحيرة', 'Task Completed': 'اكتمال المهمة',
    'Celebration': 'الاحتفال', 'Simulation Running': 'المحاكاة قيد التشغيل', 'Simulation Guide': 'مرشد المحاكاة', 'Explanation': 'الشرح', 'Talking': 'التحدث',
    'Human Review Required': 'تتطلب مراجعة بشرية', 'Guidance & Notification': 'الإرشاد والتنبيه', 'Guided Tour': 'الجولة التعريفية', 'Walking & Pointing': 'المشي والإشارة',
    /* simulation */
    'PIXEL ART · WADI RUM': 'فن البكسل · وادي رم', 'SIMULATION · ISOLATED': 'محاكاة · معزولة', 'What-If Simulation Lab': 'مختبر محاكاة «ماذا لو»',
    'Regulatory Impact & Risk Intelligence': 'الأثر التنظيمي وذكاء المخاطر', 'Simulated Risk Score': 'درجة المخاطر المحاكاة',
    'Low Risk': 'خطر منخفض', 'Moderate Risk': 'خطر متوسط', 'High Risk': 'خطر مرتفع', 'Critical Risk': 'خطر حرج',
    'Evidence Deficiency': 'نقص الأدلة', 'Deadline Urgency': 'إلحاح الموعد', 'Confidence': 'الثقة', 'Baseline': 'الأساس', 'Scenario': 'السيناريو',
    'Baseline ↔ Scenario': 'الأساس ↔ السيناريو',
    'Regulatory Change': 'تغيير تنظيمي', 'Business Expansion': 'توسع الأعمال', 'Evidence Completion': 'استكمال الأدلة', 'Privacy Scenario': 'سيناريو الخصوصية',
    'Contract Scenario': 'سيناريو العقود', 'Risk Forecast': 'توقع المخاطر', 'Remediation Scenario': 'سيناريو المعالجة', 'Digital Twin Timeline': 'الخط الزمني للتوأم الرقمي',
    'AI Verification Lab': 'مختبر التحقق الذكي',
    /* documents */
    'Smart Document Viewer': 'عارض الوثائق الذكي', 'Synthetic document': 'وثيقة اصطناعية', 'AI Analysis Preview': 'معاينة التحليل الذكي',
    'SRC · PDPL-ART-? · version check pending': 'المصدر · مادة غير محددة · التحقق من النسخة معلق', 'SRC · L-LCR verified 2/3 claims': 'المصدر · L-LCR تحقق من 2/3 ادعاءات',
    'SRC · EVD-0192 · SHA-256 ✓': 'المصدر · EVD-0192 · SHA-256 ✓', 'Confidence interval': 'مجال الثقة',
    'Legal source verification required': 'مطلوب التحقق من المصدر القانوني', 'Human review required': 'مطلوب مراجعة بشرية',
    'Risk Intelligence Preview': 'معاينة ذكاء المخاطر', 'Current Assessment · L-CPR · L-ARP · L-RIP': 'التقييم الحالي · L-CPR · L-ARP · L-RIP',
    'Evidence deficiency': 'نقص الأدلة', 'Upcoming deadline': 'موعد قريب', 'Regulatory impact': 'الأثر التنظيمي', 'Pending': 'معلق', 'In review': 'قيد المراجعة',
    /* evidence center */
    'Regulatory Intelligence Platform': 'منصة الذكاء التنظيمي', 'Contracts': 'العقود', 'Documents & Evidence': 'الوثائق والأدلة', 'Workspace': 'مساحة العمل',
    'WAEI Enterprise': 'وعي للمؤسسات', 'Demo Workspace': 'مساحة العمل التجريبية', 'INTELLIGENT EVIDENCE VAULT': 'خزنة الأدلة الذكية',
    'PIXEL ART · AJLOUN CASTLE': 'فن البكسل · قلعة عجلون', 'PDF · DOCX · XLSX · TXT · PNG · JPG — max 25 MB': 'PDF · DOCX · XLSX · TXT · PNG · JPG — الحد الأقصى 25 ميجابايت',
    'WAEI AI Scanner': 'ماسح وعي الذكي', 'IDLE': 'جاهز', 'SCANNING': 'جارٍ الفحص', 'COMPLETE': 'اكتمل', 'DOCUMENT': 'وثيقة',
    'Shemagh Red': 'أحمر الشماغ', 'Crimson': 'خمري', 'Deep Crimson': 'خمري عميق', 'Ivory': 'عاجي', 'Petra Sand': 'رملي البتراء', 'Dark Earth': 'بني داكن',
    'Gold': 'ذهبي', 'Heritage Gold': 'ذهبي تراثي', 'Terracotta': 'طيني', 'Desert Beige': 'بيج صحراوي', 'Olive Earth': 'زيتوني ترابي',
    'Intelligent Scanning': 'الفحص الذكي', 'Smart Classification': 'التصنيف الذكي', 'Document Integrity': 'سلامة الوثائق', 'Legal Evidence Mapping': 'ربط الأدلة القانونية',
    'Version History': 'سجل الإصدارات', 'Missing Evidence': 'الأدلة الناقصة',
    /* identity */
    'Pixel Art': 'بكسل', 'Photo': 'صورة', 'Heritage Light Mode': 'الوضع التراثي النهاري', 'Desert Night Mode': 'الوضع الصحراوي الليلي',
    'Shemagh Pattern System': 'نظام نقوش الشماغ', 'PREMIUM CINEMATIC PIXEL ART': 'فن بكسل سينمائي', 'REAL PHOTOGRAPHY': 'تصوير حقيقي',
    /* cinematic */
    'WAEI CINEMATIC EXPERIENCE': 'تجربة وعي السينمائية', 'From Legislation to Intelligence': 'من التشريع إلى الذكاء',
    /* architecture */
    'WAEI Platform': 'منصة وعي', 'Public Website': 'الموقع العام', 'Landing Page': 'الصفحة الرئيسية', 'About WAEI': 'عن وعي',
    'Platform Features': 'خصائص المنصة', 'Jordanian Identity': 'الهوية الأردنية', 'Login & Registration': 'الدخول والتسجيل',
    'Platform Introduction': 'التعريف بالمنصة', 'Enterprise Platform': 'منصة المؤسسات', 'Research & Demo': 'البحث والعرض',
    'Scientific Validation': 'التحقق العلمي', 'Algorithm Explorer': 'مستكشف الخوارزميات', 'Research Benchmarks': 'المعايير البحثية',
    'Cinematic Demo': 'العرض السينمائي', 'Model Evaluation': 'تقييم النماذج', 'WAEI Design System': 'نظام تصميم وعي',
    'Typography & Components': 'الخطوط والمكونات', 'Arabic Display — IBM Plex Sans Arabic': 'العناوين العربية — IBM Plex Sans Arabic',
    'Arabic Interface — Tajawal': 'الواجهة العربية — Tajawal', 'English Display — Manrope': 'العناوين الإنجليزية — Manrope',
    'Technical Data — JetBrains Mono': 'البيانات التقنية — JetBrains Mono', 'Button System': 'نظام الأزرار', 'Status System': 'نظام الحالات',
    'Information': 'معلومة', 'Not Assessed': 'لم يُقيّم',
    /* footer */
    'Adaptive Evidence-Driven Regulatory Compliance Platform': 'منصة الامتثال التنظيمي التكيفية القائمة على الأدلة', 'Platform': 'المنصة', 'Identity': 'الهوية',
    'UI/UX Engineering V1.0 · Jordanian Heritage × Artificial Intelligence': 'هندسة الواجهات V1.0 · الهوية الأردنية × الذكاء الاصطناعي',
    /* exec log */
    '// Agent Execution Timeline — structured messages only': '// الخط الزمني لتنفيذ الوكلاء — رسائل منظمة فقط',
    '// Agent Execution Timeline — synthetic run': '// الخط الزمني لتنفيذ الوكلاء — تشغيل تجريبي',
    'ready.': 'جاهز.', 'press “Run” to stream a synthetic execution.': 'اضغط «شغّل» لعرض تنفيذ تجريبي.',
    '■ awaiting human review — no automatic legal decision issued.': '■ بانتظار المراجعة البشرية — لم يصدر أي قرار قانوني تلقائي.'
  };
  const MONTH = { Apr: 'نيسان', May: 'أيار', Jun: 'حزيران', Jul: 'تموز', Aug: 'آب', Sep: 'أيلول', Oct: 'تشرين 1', Nov: 'تشرين 2' };
  const RULES = [
    [/^CASE (\d+) · P(\d)$/, (m, a, b) => `الحالة ${a} · المرحلة ${b}`],
    [/^(AR-\d+) · P(\d)$/, (m, a, b) => `${a} · المرحلة ${b}`],
    [/^MODULE (\d+) · (\d+) FEATURES$/, (m, a, b) => `المركز ${a} · ${b} خصائص`],
    [/^Agent (\d+) · Selected Intelligence Agent$/, (m, a) => `الوكيل ${a} · الوكيل المحدد`],
    [/^SCENE (\d+)$/, (m, a) => `المشهد ${a}`],
    [/^Clause (\d+)$/, (m, a) => `البند ${a}`],
    [/^(Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Q\d|\d{4}): (\d+)%$/, (m, a, b) => `${MONTH[a] || AR[a] || a}: ${b}%`],
    [/^(Compliant|Non-Compliant|Evidence Gaps|Reassessment) (\d+)$/, (m, a, b) => `${AR[a]} ${b}`],
    [/^Risk (\d+)( ↑)?$/, (m, a, b) => `الخطر ${a}${b || ''}`],
    [/^(\d+) · ([A-Z ]+) · (PREMIUM CINEMATIC PIXEL ART|REAL PHOTOGRAPHY)$/, (m, a, b, c) => `${a} · ${AR[c]}`],
    [/^Specialized role · Controlled capabilities · Auditable execution$/, () => 'دور متخصص · صلاحيات مضبوطة · تنفيذ قابل للتدقيق']
  ];
  const CODE = /^(WAEI|L-[A-Z]+|AR-\d+|UI-CR-\d+|SHA-256|JRC-Bench|WCAG 2\.2 AA|EN|[\w.-]+\.(pdf|docx|xlsx|txt|png|jpe?g)|[\d.,%\/\s:+\-–—·|≈↑↓×✓■]+|[\d.]+\s?(KB|MB)|V\d|#?[0-9A-F]{6}|AG-\d+)$/;

  function tr(s) {
    if (AR[s]) return AR[s];
    for (const [re, fn] of RULES) { const m = s.match(re); if (m) return fn(...m); }
    /* compound strings: translate each part */
    for (const sep of [' · ', ' + ', ' — ', ' ↔ ', ' → ']) {
      if (s.includes(sep)) {
        const parts = s.split(sep).map(p => p.trim()), out = parts.map(p => AR[p] || (CODE.test(p) ? p : tr2(p)));
        if (out.every(x => x != null)) return out.join(sep);
      }
    }
    return null;
  }
  function tr2(p) { const r = tr(p); return r; }

  const orig = new WeakMap();
  let lang = 'ar', busy = false;
  const skip = el => !el || el.closest('script,style,.no-i18n');

  function fix(node) {
    if (skip(node.parentElement)) return;
    const raw = node.nodeValue; const t = raw.trim().replace(/\s+/g, ' ');
    if (!t || !/[A-Za-z]/.test(t)) return;
    if (lang === 'ar') {
      const a = tr(t);
      if (a && a !== t) { orig.set(node, raw); node.nodeValue = raw.replace(raw.trim(), a); }
    }
  }
  function restore(node) { if (orig.has(node)) { node.nodeValue = orig.get(node); orig.delete(node); } }
  function walk(root, fn) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const list = [];
    while ((n = w.nextNode())) list.push(n); list.forEach(fn);
  }
  function apply(l) {
    lang = l; busy = true;
    walk(document.body, n => { restore(n); if (l === 'ar') fix(n); });
    busy = false;
  }
  new MutationObserver(ms => {
    if (busy || lang !== 'ar') return; busy = true;
    ms.forEach(m => {
      if (m.type === 'characterData') fix(m.target);
      m.addedNodes.forEach(n => { if (n.nodeType === 3) fix(n); else if (n.nodeType === 1) walk(n, fix); });
    });
    busy = false;
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true });

  window.WAEI_I18N = { apply, tr };
})();
