export const t = {
  ar: {
    meta: {
      title: 'Nexus-AI | تصوّر واجهة SaaS ثنائي اللغة',
      description:
        'نموذج واجهة عربي وإنجليزي لمنصة أتمتة مدعومة بالذكاء الاصطناعي، يعمل محليًا من دون تسجيل دخول أو إرسال بيانات.',
    },
    nav: {
      features: 'الواجهة',
      solutions: 'المعمارية',
      pricing: 'نماذج الباقات',
      contact: 'خطط التنفيذ',
      dashboard: 'لوحة العرض',
      langBtn: 'English',
      languageLabel: 'Switch to English',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      badge: 'تصوّر ثنائي اللغة لمنتج SaaS مدعوم بالذكاء الاصطناعي',
      title1: 'واجهة توضّح قيمة',
      title2: 'الأتمتة قبل بنائها',
      desc: 'Nexus-AI نموذج واجهة تفاعلي يختبر رحلة منتج أتمتة: من الرسالة والتسعير إلى لوحة البيانات. لا توجد حسابات أو مدفوعات أو تكاملات خلفية في هذا الإصدار.',
      ctaPrimary: 'استكشف لوحة العرض',
      ctaSecondary: 'راجع مكوّنات الواجهة',
      trust: ['عرض أمامي محلي', 'لا يجمع بيانات', 'لا ينفّذ أتمتة حقيقية'],
      flow: {
        title: 'مسار اعتماد طلب شراء',
        run: 'أعد التشغيل',
        running: 'قيد التشغيل',
        done: 'اكتمل التشغيل',
        note: 'محاكاة داخل المتصفح، لا يُنفّذ أي إجراء حقيقي.',
        step: 'الخطوة {n} من {total}',
        nodes: [
          { kind: 'مشغّل', title: 'طلب شراء جديد', meta: 'نموذج داخلي' },
          { kind: 'شرط', title: 'موافقة المدير', meta: 'إن رُفض يعود إلى المقدّم' },
          { kind: 'إجراء', title: 'تسجيل الطلب في ERP', meta: 'ينشئ أمر شراء' },
          { kind: 'إشعار', title: 'إبلاغ المورد', meta: 'بريد وواتساب' },
        ],
      },
    },
    stats: [
      { label: 'اللغات', value: 'العربية والإنجليزية' },
      { label: 'الاتجاه', value: 'من اليمين ومن اليسار بتزامن كامل' },
      { label: 'البيانات', value: 'تبقى داخل المتصفح' },
      { label: 'الحسابات والمدفوعات', value: 'لا توجد' },
    ],
    features: {
      tag: 'مكوّنات الواجهة',
      title: 'نظام عرض واضح لمنتج لم يُبنَ خلفيًا بعد',
      desc: 'كل جزء يوضح كيف يمكن تقديم المنصة مستقبلًا، مع فصل صريح بين الواجهة العاملة والميزات التي تحتاج Backend وتكاملات حقيقية.',
      items: [
        {
          title: 'تجربة عربية أولًا',
          desc: 'محتوى عربي مصمم للاتجاه من اليمين إلى اليسار، مع نسخة إنجليزية متكاملة.',
        },
        {
          title: 'لوحة بيانات نموذجية',
          desc: 'بطاقات وأنشطة وإجراءات تستخدم بيانات موضحة كأمثلة، لا كقياسات إنتاجية.',
        },
        {
          title: 'معمارية مكوّنات',
          desc: 'أقسام React مستقلة يسهل إعادة ترتيبها وربطها بمصادر بيانات لاحقًا.',
        },
        {
          title: 'مسارات قابلة للوصول',
          desc: 'تنقل بلوحة المفاتيح، حالات تركيز واضحة، حوار دلالي، وأسئلة قابلة للطي.',
        },
        {
          title: 'تسعير توضيحي',
          desc: 'هندسة باقات لا تتحول إلى شراء قبل اعتماد المنتج والتكلفة وشروط الخدمة.',
        },
        {
          title: 'حدود ثقة واضحة',
          desc: 'لا تسجيل دخول وهمي، لا رسائل نجاح زائفة، ولا شهادات أو أرقام عملاء مصطنعة.',
        },
      ],
    },
    pricing: {
      tag: 'نماذج الباقات',
      title: 'هندسة منتجات قابلة للاختبار قبل التسعير',
      desc: 'هذه المستويات توضح اختلاف نطاق الواجهة فقط. الأسماء والأسعار والمزايا التجارية تحتاج بحثًا واعتمادًا قبل الإطلاق.',
      badge: 'تصوّر توضيحي',
      btn: 'أضفها إلى خطة التنفيذ',
      plans: [
        {
          name: 'Starter UI',
          price: 'تصوّر',
          desc: 'رحلة أساسية لفريق صغير يختبر الفكرة.',
          features: ['صفحة تعريف ثنائية اللغة', 'لوحة عرض واحدة', 'مخطط متطلبات محلي'],
        },
        {
          name: 'Workflow UI',
          price: 'تصوّر',
          desc: 'واجهة أعمق لفرق تحتاج مسارات وتقارير.',
          features: ['حالات مسارات العمل', 'أنشطة ومؤشرات نموذجية', 'نظام مكوّنات موسّع'],
          popular: true,
        },
        {
          name: 'Platform UI',
          price: 'تصوّر',
          desc: 'نطاق مؤسسي يحتاج اكتشافًا وأمنًا وتشغيلًا مستقلًا.',
          features: ['نمذجة الصلاحيات', 'تصميم التكاملات', 'خطة Backend ومراقبة'],
        },
      ],
    },
    testimonials: {
      tag: 'عدسات المراجعة',
      title: 'كيف نقيس جودة هذا التصوّر؟',
      desc: 'بدل شهادات عملاء غير حقيقية، نعرض المعايير التي يجب اختبارها مع مستخدمين فعليين.',
      list: [
        {
          title: 'وضوح القيمة',
          body: 'هل يفهم الزائر خلال ثوانٍ أن هذا نموذج لمنتج أتمتة، وما الذي يحتاج بناءً حقيقيًا؟',
        },
        {
          title: 'الثقة',
          body: 'هل تظهر البيانات والباقات واللوحة كمحتوى توضيحي من دون إيهام بعملاء أو تشغيل قائم؟',
        },
        {
          title: 'سهولة الاستخدام',
          body: 'هل تعمل اللغة والاتجاه والتنقل والحوار والأسئلة بشكل واضح على الجوال ولوحة المفاتيح؟',
        },
      ],
    },
    faq: {
      tag: 'أسئلة صريحة',
      title: 'ما الذي يعمل، وما الذي يبقى للتنفيذ؟',
      desc: 'إجابات تفصل بين واجهة العرض والمنتج التشغيلي.',
      list: [
        {
          q: 'هل Nexus-AI منصة SaaS تعمل الآن؟',
          a: 'لا. هذا نموذج Frontend تفاعلي يوضح تجربة المنتج المقترحة. لا توجد حسابات أو قاعدة بيانات أو محرك أتمتة في هذا الإصدار.',
        },
        {
          q: 'هل لوحة البيانات تعرض قياسات حقيقية؟',
          a: 'لا. جميع الأرقام والأنشطة بيانات نموذجية ثابتة وموسومة بوضوح للاختبار البصري والتفاعلي.',
        },
        {
          q: 'هل يمكن الاشتراك أو الدفع؟',
          a: 'لا. الباقات هندسة محتوى توضيحية ولا توجد عملية شراء. يتطلب الإطلاق اعتماد التسعير وربط الدفع والشروط القانونية.',
        },
        {
          q: 'ما الخطوة التالية لبناء المنتج؟',
          a: 'تحديد المستخدم المستهدف وحالات الأتمتة، ثم تصميم البيانات والصلاحيات والتكاملات واختيار Backend قبل أي وعد تجاري.',
        },
      ],
    },
    planner: {
      tag: 'مخطط التنفيذ المحلي',
      title: 'حوّل الفكرة إلى نطاق أولي',
      desc: 'اختر سياقك وسنولّد ملخصًا داخل المتصفح فقط. لا نطلب اسمًا أو بريدًا، ولا يُرسل أي شيء.',
      team: 'حجم الفريق',
      priority: 'أولوية النسخة الأولى',
      output: 'المخرج المطلوب',
      submit: 'ولّد ملخص النطاق',
      reset: 'ابدأ من جديد',
      resultTitle: 'ملخص محلي جاهز للمناقشة',
      resultDesc:
        'فريق {team} يركز على {priority} ويحتاج {output}. هذا الملخص بقي داخل متصفحك ولم تُرسل أي بيانات.',
      teams: [
        { value: 'solo', label: 'فرد أو مشروع ناشئ' },
        { value: 'small', label: 'فريق صغير' },
        { value: 'org', label: 'شركة أو مؤسسة' },
      ],
      priorities: [
        { value: 'workflow', label: 'مسار أتمتة واحد' },
        { value: 'analytics', label: 'لوحة مؤشرات' },
        { value: 'integrations', label: 'تكاملات الأدوات' },
      ],
      outputs: [
        { value: 'prototype', label: 'نموذج UX قابل للاختبار' },
        { value: 'mvp', label: 'خطة MVP تقنية' },
        { value: 'system', label: 'معمارية نظام كاملة' },
      ],
    },
    footer: {
      desc: 'تصوّر Frontend ثنائي اللغة لمنصة أتمتة مستقبلية.',
      trust: ['لا حسابات', 'لا مدفوعات', 'لا إرسال بيانات'],
      rights: '© 2026 Nexus-AI UI Concept. MIT License.',
    },
    demo: {
      eyebrow: 'عرض محلي آمن',
      title: 'افتح لوحة البيانات النموذجية',
      subtitle: 'لا تحتاج بريدًا أو كلمة مرور. هذه معاينة واجهة وليست حسابًا حقيقيًا.',
      bullets: [
        'جميع المقاييس والأنشطة بيانات نموذجية.',
        'الإجراءات تغيّر حالة العرض محليًا فقط.',
        'لن يتم إنشاء حساب أو إرسال بيانات.',
      ],
      open: 'افتح لوحة العرض',
      close: 'إغلاق',
    },
    dashboard: {
      eyebrow: 'بيانات نموذجية للعرض',
      title: 'لوحة عمليات Nexus-AI',
      subtitle: 'تصوّر واجهة يوضح كيف يمكن متابعة مسارات أتمتة مستقبلية.',
      back: 'العودة إلى الموقع',
      metrics: [
        { label: 'مهام نموذجية هذا الشهر', value: '24' },
        { label: 'وقت محاكاة موفّر', value: '6.4h' },
        { label: 'مسارات عرض', value: '3' },
        { label: 'مصدر البيانات', value: 'LOCAL' },
      ],
      activity: 'نشاط نموذجي',
      activities: [
        { title: 'مراجعة طلب جديد', time: 'الخطوة 01', status: 'نموذج' },
        { title: 'تصنيف مدخلات تجريبية', time: 'الخطوة 02', status: 'نموذج' },
        { title: 'إنشاء ملخص افتراضي', time: 'الخطوة 03', status: 'نموذج' },
      ],
      quick: 'تفاعلات الواجهة',
      actions: ['جرّب إنشاء مسار', 'جرّب ربط أداة', 'جرّب تصدير تقرير'],
      actionResult: 'تم تحديث حالة العرض محليًا فقط. لم يُنفّذ أي إجراء خارجي.',
    },
  },
  en: {
    meta: {
      title: 'Nexus-AI | Bilingual SaaS Interface Concept',
      description:
        'An Arabic-English interface concept for an AI-enabled automation product, running locally with no account creation or data submission.',
    },
    nav: {
      features: 'Interface',
      solutions: 'Architecture',
      pricing: 'Plan concepts',
      contact: 'Scope planner',
      dashboard: 'Dashboard demo',
      langBtn: 'العربية',
      languageLabel: 'التبديل إلى العربية',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      badge: 'Bilingual SaaS interface concept for AI-enabled automation',
      title1: 'Explain automation value',
      title2: 'before building it',
      desc: 'Nexus-AI is an interactive interface concept that tests an automation product journey—from positioning and plan architecture to a dashboard. This version has no accounts, payments, integrations, or backend.',
      ctaPrimary: 'Explore dashboard demo',
      ctaSecondary: 'Review interface system',
      trust: ['Local frontend demo', 'No data collection', 'No real automation'],
      flow: {
        title: 'Purchase request approval',
        run: 'Run again',
        running: 'Running',
        done: 'Run complete',
        note: 'Simulated in your browser. Nothing is executed.',
        step: 'Step {n} of {total}',
        nodes: [
          { kind: 'Trigger', title: 'New purchase request', meta: 'Internal form' },
          { kind: 'Condition', title: 'Manager approval', meta: 'Rejected requests go back to the requester' },
          { kind: 'Action', title: 'Record it in the ERP', meta: 'Creates a purchase order' },
          { kind: 'Notify', title: 'Tell the supplier', meta: 'Email and WhatsApp' },
        ],
      },
    },
    stats: [
      { label: 'Languages', value: 'Arabic and English' },
      { label: 'Direction', value: 'RTL and LTR, fully in sync' },
      { label: 'Data', value: 'Stays in your browser' },
      { label: 'Accounts and payments', value: 'None' },
    ],
    features: {
      tag: 'Interface system',
      title: 'A clear product story before the backend exists',
      desc: 'Each section demonstrates how the product could be presented while explicitly separating the working interface from features that still require real infrastructure.',
      items: [
        {
          title: 'Arabic-first experience',
          desc: 'Purpose-built right-to-left content with a complete, synchronized English version.',
        },
        {
          title: 'Sample dashboard',
          desc: 'Cards, activity, and actions use clearly labeled example data—not production metrics.',
        },
        {
          title: 'Component architecture',
          desc: 'Independent React sections that can be rearranged and connected to real data later.',
        },
        {
          title: 'Accessible paths',
          desc: 'Keyboard navigation, visible focus, a semantic dialog, and accessible FAQ controls.',
        },
        {
          title: 'Illustrative plans',
          desc: 'A plan architecture that cannot become checkout before product scope and economics are approved.',
        },
        {
          title: 'Explicit trust boundary',
          desc: 'No fake sign-in, false success message, manufactured testimonial, or invented customer metric.',
        },
      ],
    },
    pricing: {
      tag: 'Plan concepts',
      title: 'Test product architecture before pricing it',
      desc: 'These levels demonstrate interface scope only. Names, prices, and commercial features require research and approval before launch.',
      badge: 'Illustrative concept',
      btn: 'Add to scope planner',
      plans: [
        {
          name: 'Starter UI',
          price: 'Concept',
          desc: 'A basic journey for a small team testing the idea.',
          features: ['Bilingual landing page', 'One dashboard view', 'Local scope planner'],
        },
        {
          name: 'Workflow UI',
          price: 'Concept',
          desc: 'A deeper interface for teams that need workflows and reporting.',
          features: ['Workflow states', 'Sample activity and metrics', 'Expanded component system'],
          popular: true,
        },
        {
          name: 'Platform UI',
          price: 'Concept',
          desc: 'Enterprise scope requiring separate discovery, security, and operations.',
          features: ['Permission modeling', 'Integration design', 'Backend and observability plan'],
        },
      ],
    },
    testimonials: {
      tag: 'Review lenses',
      title: 'How should this concept be evaluated?',
      desc: 'Instead of invented testimonials, these are the questions to validate with real users.',
      list: [
        {
          title: 'Value clarity',
          body: 'Can a visitor quickly understand that this is an automation-product concept and what still needs to be built?',
        },
        {
          title: 'Trust',
          body: 'Are dashboard data and plan concepts clearly illustrative, without suggesting live customers or operations?',
        },
        {
          title: 'Usability',
          body: 'Do language, direction, navigation, dialog, and FAQ work clearly on mobile and by keyboard?',
        },
      ],
    },
    faq: {
      tag: 'Straight answers',
      title: 'What works, and what remains to build?',
      desc: 'A direct separation between the interface demo and an operational product.',
      list: [
        {
          q: 'Is Nexus-AI a working SaaS platform?',
          a: 'No. It is an interactive frontend concept for the proposed product experience. This version has no accounts, database, or automation engine.',
        },
        {
          q: 'Does the dashboard show real metrics?',
          a: 'No. Every metric and activity is fixed sample data, clearly labeled for visual and interaction testing.',
        },
        {
          q: 'Can I subscribe or pay?',
          a: 'No. The plans are content architecture only and no checkout exists. Launch requires approved pricing, payments, terms, and policies.',
        },
        {
          q: 'What is the next product step?',
          a: 'Define the target user and automation use cases, then design data, permissions, integrations, and a backend before making commercial promises.',
        },
      ],
    },
    planner: {
      tag: 'Local scope planner',
      title: 'Turn the concept into an initial scope',
      desc: 'Choose your context and generate a summary in the browser only. No name or email is requested, and nothing is sent.',
      team: 'Team size',
      priority: 'First-release priority',
      output: 'Required output',
      submit: 'Generate scope summary',
      reset: 'Start again',
      resultTitle: 'Local summary ready for discussion',
      resultDesc:
        'A {team} focused on {priority} needs {output}. This summary stayed in your browser and no data was sent.',
      teams: [
        { value: 'solo', label: 'Solo or early startup' },
        { value: 'small', label: 'Small team' },
        { value: 'org', label: 'Company or enterprise' },
      ],
      priorities: [
        { value: 'workflow', label: 'One automation workflow' },
        { value: 'analytics', label: 'Analytics dashboard' },
        { value: 'integrations', label: 'Tool integrations' },
      ],
      outputs: [
        { value: 'prototype', label: 'Testable UX prototype' },
        { value: 'mvp', label: 'Technical MVP plan' },
        { value: 'system', label: 'Full system architecture' },
      ],
    },
    footer: {
      desc: 'A bilingual frontend concept for a future automation platform.',
      trust: ['No accounts', 'No payments', 'No data submission'],
      rights: '© 2026 Nexus-AI UI Concept. MIT License.',
    },
    demo: {
      eyebrow: 'Safe local demo',
      title: 'Open the sample dashboard',
      subtitle: 'No email or password is needed. This is an interface preview, not a real account.',
      bullets: [
        'All metrics and activity are sample data.',
        'Actions update local UI state only.',
        'No account is created and no data is sent.',
      ],
      open: 'Open dashboard demo',
      close: 'Close',
    },
    dashboard: {
      eyebrow: 'Sample data for the demo',
      title: 'Nexus-AI Operations Dashboard',
      subtitle: 'An interface concept for monitoring future automation workflows.',
      back: 'Back to landing page',
      metrics: [
        { label: 'Sample tasks this month', value: '24' },
        { label: 'Simulated time saved', value: '6.4h' },
        { label: 'Demo workflows', value: '3' },
        { label: 'Data source', value: 'LOCAL' },
      ],
      activity: 'Sample activity',
      activities: [
        { title: 'Review a new request', time: 'Step 01', status: 'Sample' },
        { title: 'Classify demo inputs', time: 'Step 02', status: 'Sample' },
        { title: 'Generate a fictional summary', time: 'Step 03', status: 'Sample' },
      ],
      quick: 'Interface interactions',
      actions: ['Try creating a workflow', 'Try connecting a tool', 'Try exporting a report'],
      actionResult: 'The demo state changed locally. No external action was performed.',
    },
  },
}
