/* ==========================================================================
   WAEI — Multi-Agent specification (from the approved SRS / SDD / ACE docs)
   · Controlled Agent Orchestration via AG-01 (no free-form agent chatter)
   · Structured messages: task, tenant, operation, permissions, allowed
     sources, legal version, review status
   · Capability-based registry (ACE-CR-245) and restricted autonomy (ECR-CR-61)
   · Conflicts resolved by sources/evidence (L-MAV), never by majority vote
   ========================================================================== */
(function () {
  const D = window.WAEI_DATA;

  D.agentGroups = {
    orch: ['التنسيق', 'Orchestration'],
    reg: ['وكلاء التشريعات', 'Regulatory agents'],
    comp: ['وكلاء الامتثال', 'Compliance agents'],
    ana: ['وكلاء التحليل', 'Analysis agents'],
    gov: ['الحوكمة والمساعدة', 'Governance & assistance'],
    safe: ['التحقق والسلامة', 'Verification & safety'],
    human: ['المراجعة البشرية', 'Human review'],
    learn: ['التعلم المضبوط', 'Controlled learning']
  };

  /* event bus — names follow the approved event catalogue */
  D.events = {
    EnterpriseProfileUpdated: ['تحديث ملف المؤسسة', 'Enterprise profile updated'],
    DocumentUploaded: ['رفع وثيقة', 'Document uploaded'],
    DocumentVersionChanged: ['تغيّر نسخة وثيقة', 'Document version changed'],
    EvidenceVerified: ['التحقق من دليل', 'Evidence verified'],
    EvidenceExpired: ['انتهاء صلاحية دليل', 'Evidence expired'],
    ContractAnalyzed: ['تحليل عقد', 'Contract analysed'],
    VendorProfileUpdated: ['تحديث ملف مورد', 'Vendor profile updated'],
    RegulationVersionDetected: ['رصد نسخة تشريعية', 'Regulation version detected'],
    RegulationVersionApproved: ['اعتماد نسخة تشريعية', 'Regulation version approved'],
    ApplicabilityChanged: ['تغيّر الانطباق', 'Applicability changed'],
    ComplianceGapDetected: ['اكتشاف فجوة امتثال', 'Compliance gap detected'],
    RemediationApproved: ['اعتماد المعالجة', 'Remediation approved'],
    HumanReviewCompleted: ['اكتمال المراجعة البشرية', 'Human review completed'],
    LearningSampleApproved: ['اعتماد عينة تعلم', 'Learning sample approved'],
    ComplianceStateChanged: ['تغيّر حالة الامتثال', 'Compliance state changed'],
    TaskRequested: ['طلب مستخدم', 'User request']
  };

  const REVIEW = {
    always: ['دائمًا قبل أي قرار نهائي', 'Always, before any final decision'],
    uncertain: ['عند عدم اليقين أو التعارض', 'On uncertainty or conflict'],
    risk: ['عند الخطر المرتفع أو الحرج', 'On elevated or critical risk'],
    approve: ['اعتماد بشري إلزامي للنتيجة', 'Mandatory human approval of the output'],
    gate: ['بوابة إلزامية لا تتجاوزها الأوزان', 'Mandatory gate — weights cannot bypass it']
  };
  D.reviewPolicy = REVIEW;

  /* [group, allowed algorithms, subscribed events, review policy] — index = AG number − 1 */
  D.registry = [
    ['orch', ['L-QIE', 'L-MAV'], ['TaskRequested', 'RegulationVersionDetected', 'DocumentUploaded'], 'uncertain'],
    ['reg', ['L-TRE'], ['RegulationVersionDetected'], 'approve'],
    ['reg', ['L-TRE', 'L-LCR'], ['RegulationVersionDetected', 'ContractAnalyzed'], 'uncertain'],
    ['reg', ['L-ARA', 'L-QIE'], ['EnterpriseProfileUpdated', 'RegulationVersionApproved'], 'uncertain'],
    ['comp', ['L-ARA', 'L-ESI', 'L-LCR'], ['ApplicabilityChanged', 'EvidenceVerified', 'EvidenceExpired'], 'uncertain'],
    ['ana', ['L-SDI', 'L-LCR', 'L-PUR'], ['ContractAnalyzed', 'DocumentUploaded'], 'risk'],
    ['gov', ['L-PUR', 'L-ARA', 'L-ESI'], ['VendorProfileUpdated', 'DocumentUploaded'], 'risk'],
    ['gov', ['L-ESI', 'L-LCR', 'L-MAV'], ['ComplianceStateChanged'], 'always'],
    ['ana', ['L-PUR', 'L-CPR', 'L-ESI'], ['VendorProfileUpdated'], 'risk'],
    ['ana', ['L-SDI'], ['DocumentUploaded', 'DocumentVersionChanged'], 'uncertain'],
    ['ana', ['L-ESI', 'L-SDI'], ['EvidenceVerified', 'EvidenceExpired', 'DocumentUploaded'], 'uncertain'],
    ['comp', ['L-ARP', 'L-TRE'], ['ApplicabilityChanged', 'RemediationApproved'], 'uncertain'],
    ['comp', ['L-CPR'], ['ComplianceGapDetected', 'EvidenceExpired'], 'risk'],
    ['reg', ['L-RIP', 'L-TRE'], ['RegulationVersionApproved'], 'uncertain'],
    ['comp', ['L-ARP', 'L-CPR'], ['ComplianceGapDetected'], 'approve'],
    ['gov', ['L-QIE', 'L-LCR', 'L-PUR'], ['TaskRequested'], 'uncertain'],
    ['safe', ['L-MAV', 'L-LCR'], ['ContractAnalyzed', 'ComplianceGapDetected'], 'uncertain'],
    ['safe', ['L-PUR'], ['DocumentUploaded', 'TaskRequested'], 'gate'],
    ['safe', ['L-LCR', 'L-QIE'], ['ComplianceGapDetected'], 'uncertain'],
    ['human', [], ['HumanReviewCompleted'], 'always'],
    ['learn', ['L-CAL'], ['LearningSampleApproved'], 'approve']
  ];

  /* restricted autonomy (ECR-CR-61) */
  D.authority = {
    allow: [['استرجاع المعلومات المصرح بها', 'Retrieve authorised information'], ['تحليل البيانات ضمن المهمة', 'Analyse data within the task'], ['اقتراح إجراء تصحيحي', 'Propose a corrective action'], ['اقتراح قاعدة قانونية كمسودة', 'Draft a legal rule']],
    deny: [['اعتماد قاعدة قانونية ذاتيًا', 'Approve a legal rule on its own'], ['تجاوز قرار محرك الخصوصية', 'Override the Privacy Engine'], ['تعديل دليل أصلي', 'Modify an original piece of evidence'], ['حذف تاريخ قرار قانوني', 'Delete a legal decision’s history']]
  };

  /* runnable scenarios — [agent number, Arabic message, English message, colour] */
  D.scenarios = [
    { id: 'contract', ar: 'تحليل عقد مزود خدمات سحابية', en: 'Cloud vendor contract review', event: 'TaskRequested', op: 'contract_review', steps: [
      [1, 'تحديد المهمة والصلاحيات والخطوات · المصادر المسموحة: تشريعات سارية', 'Task, permissions and steps set · allowed sources: effective legislation', 't'],
      [18, 'L-PUR: إخفاء البيانات الشخصية · مسار معالجة محلي مصرح', 'L-PUR: personal data masked · authorised local route', 'g'],
      [10, 'L-SDI: استخراج 14 بندًا · ختم SHA-256', 'L-SDI: 14 clauses extracted · SHA-256 sealed', 'g'],
      [3, 'استرجاع 6 مصادر سارية بتاريخ 2026-11-26 · L-TRE', '6 effective sources retrieved @2026-11-26 · L-TRE', 'g'],
      [6, 'البند 02 مشاركة مع طرف ثالث ← خطر مرتفع', 'Clause 02 third-party sharing → elevated risk', 'y'],
      [4, 'L-ARA: 3 التزامات منطبقة · 1 غير محسوم ← سؤال L-QIE', 'L-ARA: 3 obligations apply · 1 unknown → L-QIE question', 'y'],
      [7, 'نقل البيانات خارج الأردن يحتاج أساسًا قانونيًا موثقًا', 'Cross-border transfer needs a documented legal basis', 'y'],
      [9, 'تقييم المورد السحابي · L-CPR = 0.62 (موزون)', 'Cloud vendor assessed · L-CPR = 0.62 (weighted)', 'y'],
      [11, 'L-ESI: أدلة مدة الاحتفاظ غير كافية (0.41)', 'L-ESI: retention evidence insufficient (0.41)', 'r'],
      [17, 'L-MAV: تعارض MC-05 بين الانطباق والخصوصية ← حُسم بالمصدر الرسمي لا بالأغلبية', 'L-MAV: MC-05 conflict (applicability vs privacy) → resolved by the official source, not majority', 'g'],
      [19, 'امتناع عن البند 01: مدة الاحتفاظ غير محددة', 'Abstain on clause 01: retention period undefined', 'y'],
      [20, 'تحويل لمراجع قانوني · القرار معلق', 'Escalated to a legal reviewer · decision pending', 'y']
    ] },
    { id: 'amendment', ar: 'تعديل تشريعي جديد', en: 'New legislative amendment', event: 'RegulationVersionDetected', op: 'regulatory_change', steps: [
      [2, 'رصد نسخة جديدة V2 لتشريع (مثال اصطناعي)', 'New version V2 of a regulation detected (synthetic)', 't'],
      [1, 'توزيع المهمة على وكلاء التشريعات وفق الصلاحيات', 'Task routed to regulatory agents by capability', 't'],
      [3, 'مقارنة V1 ↔ V2 · مادة واحدة معدّلة · L-TRE', 'V1 ↔ V2 compared · one article amended · L-TRE', 'g'],
      [17, 'التحقق من المصدر الرسمي قبل الاعتماد · L-LCR', 'Official source checked before approval · L-LCR', 'g'],
      [20, 'اعتماد النسخة من مختص ← RegulationVersionApproved', 'Version approved by an expert → RegulationVersionApproved', 'y'],
      [14, 'L-RIP: الأثر يمتد إلى 3 التزامات وسياستين وعقد', 'L-RIP: impact reaches 3 obligations, 2 policies, 1 contract', 'y'],
      [4, 'L-ARA: إعادة تقييم الانطباق ← ApplicabilityChanged', 'L-ARA: applicability reassessed → ApplicabilityChanged', 'g'],
      [12, 'تحديث موعد التقرير من 30 إلى 15 يومًا', 'Reporting deadline updated from 30 to 15 days', 'y'],
      [13, 'L-CPR: درجة المخاطر 52 ← 64', 'L-CPR: risk score 52 → 64', 'r'],
      [15, 'L-ARP: خطة معالجة من 3 إجراءات بانتظار الاعتماد', 'L-ARP: 3-step remediation plan awaiting approval', 'y']
    ] },
    { id: 'upload', ar: 'رفع وثيقة جديدة كدليل', en: 'New document uploaded as evidence', event: 'DocumentUploaded', op: 'evidence_intake', steps: [
      [1, 'استقبال الحدث وتحديد المحركات المعنية', 'Event received · responsible engines selected', 't'],
      [18, 'L-PUR: فحص الخصوصية قبل أي معالجة', 'L-PUR: privacy check before any processing', 'g'],
      [10, 'L-SDI: التصنيف: سياسة خصوصية · نسخة 2', 'L-SDI: classified as privacy policy · version 2', 'g'],
      [11, 'L-ESI: الدليل يغطي 2 من 3 متطلبات', 'L-ESI: evidence covers 2 of 3 requirements', 'y'],
      [5, 'تحديث حالة الامتثال لالتزامين ← ComplianceStateChanged', 'Compliance state updated for 2 obligations → ComplianceStateChanged', 'g'],
      [17, 'L-LCR: التحقق من الادعاءات المستخرجة', 'L-LCR: extracted claims verified', 'g'],
      [21, 'لا تعلّم تلقائي: العينة بانتظار اعتماد مختص (L-CAL)', 'No automatic learning: sample awaits expert approval (L-CAL)', 'y']
    ] }
  ];
})();
