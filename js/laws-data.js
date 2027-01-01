/* ============================================================
   قوانين الفيزياء — بيانات قسم «القوانين» داخل مادة الفيزياء
   تم التحقق من الصيغ وأرقام الصفحات وفق كتاب الفيزياء 3-1
   (نظام المسارات، طبعة 1448/2026).
   الصيغ الرياضية بين $...$ تُرسم بواسطة KaTeX المحلي.
   ============================================================ */
window.PHYSICS_LAWS = {
  subjectId: 'physics',
  source: {
    label: 'كتاب الفيزياء 3-1 — نظام المسارات، طبعة 1448/2026',
    note: 'الصيغ وصفحات الكتاب على البطاقات تم التحقق منها من النسخة الرسمية لكتاب الفيزياء 3-1 (طبعة 1448/2026).',
    origin: 'كتاب 1448',
    eyebrow: 'الفيزياء 3-1 · كتاب 1448',
    lede: 'ثمانية قوانين من كتاب الفيزياء 3-1 (طبعة 1448) بصيغها الرياضية وحدودها، ومع كل قانون خمسة أسئلة تدريب نصية بحلول مختصرة.'
  },
  laws: [
    {
      id: 'doppler',
      name: 'تأثير دوبلر',
      chapter: 'الفصل 3 · الصوت (3-1)',
      page: 105,
      formula: 'f_d = f_s \\left( \\frac{v - v_d}{v - v_s} \\right)',
      symbols: [
        { sym: 'f_d', desc: 'تردد المراقب', unit: 'Hz' },
        { sym: 'f_s', desc: 'تردد المصدر', unit: 'Hz' },
        { sym: 'v', desc: 'سرعة الصوت في الوسط', unit: 'm/s' },
        { sym: 'v_d', desc: 'سرعة المراقب (بإشارة حسب الاتجاه)', unit: 'm/s' },
        { sym: 'v_s', desc: 'سرعة المصدر (بإشارة حسب الاتجاه)', unit: 'm/s' }
      ],
      note: 'نعتبر الاتجاه من المصدر إلى المراقب موجبًا: $v_s$ موجب عند تحرك المصدر نحو المراقب، و$v_d$ موجب عند ابتعاد المراقب عن المصدر.'
    },
    {
      id: 'pressure',
      name: 'الضغط',
      chapter: 'الفصل 1 · حالات المادة (1-1)',
      page: 47,
      formula: 'P = \\frac{F}{A}',
      symbols: [
        { sym: 'P', desc: 'الضغط', unit: 'Pa' },
        { sym: 'F', desc: 'القوة العمودية المؤثرة على السطح', unit: 'N' },
        { sym: 'A', desc: 'المساحة التي تؤثر عليها القوة', unit: 'm²' }
      ]
    },
    {
      id: 'wavelength',
      name: 'الطول الموجي',
      chapter: 'الفصل 2 · الاهتزازات والموجات (2-2)',
      page: 77,
      formula: '\\lambda = \\frac{v}{f}',
      symbols: [
        { sym: '\\lambda', desc: 'طول الموجة', unit: 'm' },
        { sym: 'v', desc: 'سرعة انتشار الموجة', unit: 'm/s' },
        { sym: 'f', desc: 'تردد الموجة', unit: 'Hz' }
      ],
      note: 'ملاحظة تحقق: الورقة تشير إلى الصفحة $137$، لكن المعادلة $\\lambda = \\frac{v}{f}$ ترد في كتاب 1448 في صفحة $77$ (دليل مراجعة الفصل 2)، أما صفحة $137$ فتخص الطول الموجي للضوء في الفراغ $\\lambda_0 = \\frac{c}{f}$.'
    },
    {
      id: 'hooke',
      name: 'قانون هوك',
      chapter: 'الفصل 2 · الاهتزازات والموجات (2-1)',
      page: 77,
      formula: 'F = -k x',
      symbols: [
        { sym: 'F', desc: 'قوة الإرجاع', unit: 'N' },
        { sym: 'k', desc: 'ثابت النابض', unit: 'N/m' },
        { sym: 'x', desc: 'الإزاحة عن وضع الاتزان', unit: 'm' }
      ],
      note: 'الإشارة السالبة تعني أن قوة الإرجاع تكون دائمًا في عكس اتجاه الإزاحة عن وضع الاتزان.'
    },
    {
      id: 'reflection',
      name: 'قانون الانعكاس',
      chapter: 'الفصل 5 · الانعكاس والمرايا (5-1)',
      page: 165,
      formula: '\\theta_i = \\theta_r',
      symbols: [
        { sym: '\\theta_i', desc: 'زاوية السقوط', unit: '°' },
        { sym: '\\theta_r', desc: 'زاوية الانعكاس', unit: '°' }
      ],
      note: 'تُقاس الزاويتان من العمود المقام على السطح العاكس عند نقطة السقوط. يكتبها الكتاب بالصورة $\\theta_r = \\theta_i$.'
    },
    {
      id: 'electric-field',
      name: 'المجال الكهربائي',
      chapter: 'الفصل 9 · المجالات الكهربائية (9-1)',
      page: 287,
      formula: 'E = \\frac{F}{q^{\\prime}}',
      symbols: [
        { sym: 'E', desc: 'شدة المجال الكهربائي', unit: 'N/C أو V/m' },
        { sym: 'F', desc: 'القوة الكهربائية المؤثرة في شحنة الاختبار', unit: 'N' },
        { sym: 'q^{\\prime}', desc: 'شحنة الاختبار', unit: 'C' }
      ],
      note: 'يستخدم الكتاب الرمز $q^{\\prime}$ لشحنة الاختبار الموجبة الصغيرة.'
    },
    {
      id: 'snell',
      name: 'قانون سنل',
      chapter: 'الفصل 6 · الانكسار والعدسات (6-1)',
      page: 197,
      formula: 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2',
      symbols: [
        { sym: 'n_1', desc: 'معامل انكسار الوسط الأول', unit: 'بدون وحدة' },
        { sym: 'n_2', desc: 'معامل انكسار الوسط الثاني', unit: 'بدون وحدة' },
        { sym: '\\theta_1', desc: 'زاوية السقوط', unit: '°' },
        { sym: '\\theta_2', desc: 'زاوية الانكسار', unit: '°' }
      ],
      note: 'تُقاس الزاويتان من العمود المقام على السطح الفاصل بين الوسطين.'
    },
    {
      id: 'coulomb',
      name: 'قانون كولوم',
      chapter: 'الفصل 8 · الشحنة الكهربائية (8-2)',
      page: 253,
      formula: 'F = k \\frac{q_1 q_2}{r^2}',
      symbols: [
        { sym: 'F', desc: 'مقدار القوة الكهربائية المتبادلة', unit: 'N' },
        { sym: 'k', desc: 'ثابت كولوم $= 9.0 \\times 10^9$', unit: 'N·m²/C²' },
        { sym: 'q_1,\\ q_2', desc: 'مقدارا الشحنتين', unit: 'C' },
        { sym: 'r', desc: 'المسافة بين الشحنتين', unit: 'm' }
      ],
      note: 'يكتبها الكتاب بالصورة $F = K \\frac{q_A q_B}{r^2}$، وهي الصيغة نفسها.'
    }
  ],
  questions: [
    /* ================= 1) تأثير دوبلر — 5 أسئلة ================= */
    {
      id: 'law-doppler-1',
      lawId: 'doppler',
      topic: 'doppler',
      page: 105,
      prompt: 'سيارة تنطلق بسرعة $20\\ \\mathrm{m/s}$ نحو مراقب ساكن، ويصدر منبّهها صوتًا تردده $400\\ \\mathrm{Hz}$. إذا كانت سرعة الصوت في الهواء $340\\ \\mathrm{m/s}$، فما التردد الذي يسمعه المراقب؟',
      options: ['$377\\ \\mathrm{Hz}$', '$400\\ \\mathrm{Hz}$', '$425\\ \\mathrm{Hz}$', '$444\\ \\mathrm{Hz}$'],
      answer: 2,
      solution: [
        '$f_d = f_s \\left( \\frac{v - v_d}{v - v_s} \\right)$',
        '$f_d = 400 \\left( \\frac{340 - 0}{340 - 20} \\right) = 400 \\left( \\frac{340}{320} \\right)$',
        '$f_d = 425\\ \\mathrm{Hz}$ (يزداد التردد عند اقتراب المصدر من المراقب)'
      ]
    },
    {
      id: 'law-doppler-2',
      lawId: 'doppler',
      topic: 'doppler',
      page: 105,
      prompt: 'مراقب يتحرك مبتعدًا عن مصدر صوتي ساكن بسرعة $15\\ \\mathrm{m/s}$، والمصدر يصدر ترددًا مقداره $500\\ \\mathrm{Hz}$. ما التردد الذي يسمعه المراقب؟ (سرعة الصوت $340\\ \\mathrm{m/s}$)',
      options: ['$478\\ \\mathrm{Hz}$', '$522\\ \\mathrm{Hz}$', '$500\\ \\mathrm{Hz}$', '$456\\ \\mathrm{Hz}$'],
      answer: 0,
      solution: [
        '$f_d = f_s \\left( \\frac{v - v_d}{v - v_s} \\right)$',
        '$f_d = 500 \\left( \\frac{340 - 15}{340 - 0} \\right)$ (ابتاعد المراقب يعني $v_d = +15\\ \\mathrm{m/s}$)',
        '$f_d \\approx 478\\ \\mathrm{Hz}$ (يقل التردد عند ابتعاد المراقب)'
      ]
    },
    {
      id: 'law-doppler-3',
      lawId: 'doppler',
      topic: 'doppler',
      page: 105,
      prompt: 'مصدر صوتي ساكن تردده $600\\ \\mathrm{Hz}$، ومراقب يتحرك نحو المصدر بسرعة $10\\ \\mathrm{m/s}$. ما التردد الذي يسمعه المراقب؟ (سرعة الصوت $340\\ \\mathrm{m/s}$)',
      options: ['$583\\ \\mathrm{Hz}$', '$600\\ \\mathrm{Hz}$', '$635\\ \\mathrm{Hz}$', '$618\\ \\mathrm{Hz}$'],
      answer: 3,
      solution: [
        '$f_d = f_s \\left( \\frac{v - v_d}{v - v_s} \\right)$',
        '$f_d = 600 \\left( \\frac{340 - (-10)}{340 - 0} \\right) = 600 \\left( \\frac{350}{340} \\right)$ (نحو المصدر يعني $v_d = -10\\ \\mathrm{m/s}$)',
        '$f_d \\approx 618\\ \\mathrm{Hz}$ (يقترب المراقب من المصدر فيزيد التردد)'
      ]
    },
    {
      id: 'law-doppler-4',
      lawId: 'doppler',
      topic: 'doppler',
      page: 105,
      prompt: 'مصدر صوتي يتحرك مبتعدًا عن مراقب ساكن بسرعة $30\\ \\mathrm{m/s}$، ويصدر ترددًا مقداره $800\\ \\mathrm{Hz}$. ما التردد الذي يسمعه المراقب؟ (سرعة الصوت $340\\ \\mathrm{m/s}$)',
      options: ['$800\\ \\mathrm{Hz}$', '$735\\ \\mathrm{Hz}$', '$877\\ \\mathrm{Hz}$', '$729\\ \\mathrm{Hz}$'],
      answer: 1,
      solution: [
        '$f_d = f_s \\left( \\frac{v - v_d}{v - v_s} \\right)$',
        '$f_d = 800 \\left( \\frac{340 - 0}{340 - (-30)} \\right) = 800 \\left( \\frac{340}{370} \\right)$ (الابتعاد يعني $v_s = -30\\ \\mathrm{m/s}$)',
        '$f_d \\approx 735\\ \\mathrm{Hz}$ (يقل التردد عند ابتعاد المصدر)'
      ]
    },
    {
      id: 'law-doppler-5',
      lawId: 'doppler',
      topic: 'doppler',
      page: 105,
      prompt: 'يتحرك مصدر صوتي نحو مراقب ساكن بسرعة $25\\ \\mathrm{m/s}$، فيسمع المراقب ترددًا مقداره $512\\ \\mathrm{Hz}$. ما التردد الصادر عن المصدر؟ (سرعة الصوت $340\\ \\mathrm{m/s}$)',
      options: ['$512\\ \\mathrm{Hz}$', '$553\\ \\mathrm{Hz}$', '$474\\ \\mathrm{Hz}$', '$440\\ \\mathrm{Hz}$'],
      answer: 2,
      solution: [
        '$f_d = f_s \\left( \\frac{v - v_d}{v - v_s} \\right)$',
        '$f_s = f_d \\left( \\frac{v - v_s}{v} \\right) = 512 \\left( \\frac{340 - 25}{340} \\right)$',
        '$f_s \\approx 474\\ \\mathrm{Hz}$'
      ]
    },

    /* ================= 2) الضغط — 5 أسئلة ================= */
    {
      id: 'law-pressure-1',
      lawId: 'pressure',
      topic: 'pressure',
      page: 47,
      prompt: 'قوة مقدارها $200\\ \\mathrm{N}$ تؤثر عموديًا على مساحة قدرها $0.50\\ \\mathrm{m^2}$. ما الضغط الناتج؟',
      options: ['$100\\ \\mathrm{Pa}$', '$400\\ \\mathrm{Pa}$', '$4000\\ \\mathrm{Pa}$', '$250\\ \\mathrm{Pa}$'],
      answer: 1,
      solution: [
        '$P = \\frac{F}{A}$',
        '$P = \\frac{200}{0.50}$',
        '$P = 400\\ \\mathrm{Pa}$'
      ]
    },
    {
      id: 'law-pressure-2',
      lawId: 'pressure',
      topic: 'pressure',
      page: 47,
      prompt: 'ضغط مقداره $1500\\ \\mathrm{Pa}$ يؤثر على مساحة $2.0\\ \\mathrm{m^2}$. ما مقدار القوة المؤثرة عموديًا على السطح؟',
      options: ['$750\\ \\mathrm{N}$', '$1500\\ \\mathrm{N}$', '$7500\\ \\mathrm{N}$', '$3000\\ \\mathrm{N}$'],
      answer: 3,
      solution: [
        '$P = \\frac{F}{A} \\Rightarrow F = P A$',
        '$F = 1500 \\times 2.0$',
        '$F = 3000\\ \\mathrm{N}$'
      ]
    },
    {
      id: 'law-pressure-3',
      lawId: 'pressure',
      topic: 'pressure',
      page: 47,
      prompt: 'جسم وزنه $480\\ \\mathrm{N}$ يستقر على قاعدة مساحتها $0.04\\ \\mathrm{m^2}$. ما الضغط الذي يحدثه الجسم على السطح؟',
      options: ['$12{,}000\\ \\mathrm{Pa}$', '$12\\ \\mathrm{Pa}$', '$120\\ \\mathrm{Pa}$', '$1200\\ \\mathrm{Pa}$'],
      answer: 0,
      solution: [
        '$P = \\frac{F}{A}$',
        '$P = \\frac{480}{0.04}$',
        '$P = 12{,}000\\ \\mathrm{Pa} = 12\\ \\mathrm{kPa}$'
      ]
    },
    {
      id: 'law-pressure-4',
      lawId: 'pressure',
      topic: 'pressure',
      page: 47,
      prompt: 'إذا تضاعفت القوة المؤثرة على سطح ما إلى مثليها، وانخفضت المساحة إلى نصف قيمتها، فماذا يحدث للضغط؟',
      options: [
        'يصبح مثلي قيمته الأصلية',
        'يصبح أربعة أمثال قيمته الأصلية',
        'يبقى كما هو',
        'يصبح نصف قيمته الأصلية'
      ],
      answer: 1,
      solution: [
        '$P = \\frac{F}{A}$',
        'إذا أصبحت القوة $2F$ والمساحة $\\frac{A}{2}$ فإن: $P^{\\prime} = \\frac{2F}{A/2} = 4\\frac{F}{A} = 4P$',
        'يصبح الضغط أربعة أمثال قيمته الأصلية'
      ]
    },
    {
      id: 'law-pressure-5',
      lawId: 'pressure',
      topic: 'pressure',
      page: 47,
      prompt: 'ضغط مقداره $1.5 \\times 10^5\\ \\mathrm{Pa}$ يؤثر على مساحة $4.0 \\times 10^{-3}\\ \\mathrm{m^2}$. ما مقدار القوة المؤثرة؟',
      options: ['$60\\ \\mathrm{N}$', '$6000\\ \\mathrm{N}$', '$600\\ \\mathrm{N}$', '$1.5 \\times 10^5\\ \\mathrm{N}$'],
      answer: 2,
      solution: [
        '$P = \\frac{F}{A} \\Rightarrow F = P A$',
        '$F = (1.5 \\times 10^5)(4.0 \\times 10^{-3})$',
        '$F = 600\\ \\mathrm{N}$'
      ]
    },

    /* ================= 3) الطول الموجي — 5 أسئلة ================= */
    {
      id: 'law-wavelength-1',
      lawId: 'wavelength',
      topic: 'wavelength',
      page: 77,
      prompt: 'موجة صوتية سرعتها $340\\ \\mathrm{m/s}$ وترددها $680\\ \\mathrm{Hz}$. ما طولها الموجي؟',
      options: ['$0.25\\ \\mathrm{m}$', '$2.0\\ \\mathrm{m}$', '$0.50\\ \\mathrm{m}$', '$340\\ \\mathrm{m}$'],
      answer: 2,
      solution: [
        '$\\lambda = \\frac{v}{f}$',
        '$\\lambda = \\frac{340}{680}$',
        '$\\lambda = 0.50\\ \\mathrm{m}$'
      ]
    },
    {
      id: 'law-wavelength-2',
      lawId: 'wavelength',
      topic: 'wavelength',
      page: 77,
      prompt: 'موجة ترددها $250\\ \\mathrm{Hz}$ وطولها الموجي $1.6\\ \\mathrm{m}$. ما سرعة انتشارها؟',
      options: ['$400\\ \\mathrm{m/s}$', '$156\\ \\mathrm{m/s}$', '$250\\ \\mathrm{m/s}$', '$640\\ \\mathrm{m/s}$'],
      answer: 0,
      solution: [
        '$\\lambda = \\frac{v}{f} \\Rightarrow v = \\lambda f$',
        '$v = 1.6 \\times 250$',
        '$v = 400\\ \\mathrm{m/s}$'
      ]
    },
    {
      id: 'law-wavelength-3',
      lawId: 'wavelength',
      topic: 'wavelength',
      page: 77,
      prompt: 'موجة ضوء في الفراغ ترددها $6.0 \\times 10^{14}\\ \\mathrm{Hz}$ وسرعتها $3.0 \\times 10^8\\ \\mathrm{m/s}$. ما طولها الموجي؟',
      options: ['$2.0 \\times 10^{-6}\\ \\mathrm{m}$', '$5.0 \\times 10^{7}\\ \\mathrm{m}$', '$1.8 \\times 10^{23}\\ \\mathrm{m}$', '$5.0 \\times 10^{-7}\\ \\mathrm{m}$'],
      answer: 3,
      solution: [
        '$\\lambda = \\frac{v}{f}$',
        '$\\lambda = \\frac{3.0 \\times 10^8}{6.0 \\times 10^{14}}$',
        '$\\lambda = 5.0 \\times 10^{-7}\\ \\mathrm{m} = 500\\ \\mathrm{nm}$'
      ]
    },
    {
      id: 'law-wavelength-4',
      lawId: 'wavelength',
      topic: 'wavelength',
      page: 77,
      prompt: 'إذا تضاعف تردد موجة صوتية مع بقاء سرعة انتشارها ثابتة، فماذا يحدث لطولها الموجي؟',
      options: ['يتضاعف', 'يبقى ثابتًا', 'يقل إلى النصف', 'يصبح أربعة أمثاله'],
      answer: 2,
      solution: [
        '$\\lambda = \\frac{v}{f}$',
        'الطول الموجي يتناسب عكسيًا مع التردد؛ فإذا أصبح التردد $2f$ فإن: $\\lambda^{\\prime} = \\frac{v}{2f} = \\frac{\\lambda}{2}$',
        'يقل الطول الموجي إلى النصف'
      ]
    },
    {
      id: 'law-wavelength-5',
      lawId: 'wavelength',
      topic: 'wavelength',
      page: 77,
      prompt: 'موجة صوتية في الهواء سرعتها $343\\ \\mathrm{m/s}$ وطولها الموجي $0.25\\ \\mathrm{m}$. ما ترددها؟',
      options: ['$343\\ \\mathrm{Hz}$', '$1372\\ \\mathrm{Hz}$', '$686\\ \\mathrm{Hz}$', '$85.8\\ \\mathrm{Hz}$'],
      answer: 1,
      solution: [
        '$\\lambda = \\frac{v}{f} \\Rightarrow f = \\frac{v}{\\lambda}$',
        '$f = \\frac{343}{0.25}$',
        '$f = 1372\\ \\mathrm{Hz}$'
      ]
    },

    /* ================= 4) قانون هوك — 5 أسئلة ================= */
    {
      id: 'law-hooke-1',
      lawId: 'hooke',
      topic: 'hooke',
      page: 77,
      prompt: 'نابض ثابته $200\\ \\mathrm{N/m}$ استُطيل بمقدار $0.15\\ \\mathrm{m}$ عن وضع الاتزان. ما مقدار قوة الإرجاع التي يؤثر بها؟',
      options: ['$30\\ \\mathrm{N}$', '$15\\ \\mathrm{N}$', '$300\\ \\mathrm{N}$', '$1333\\ \\mathrm{N}$'],
      answer: 0,
      solution: [
        '$F = -k x$',
        '$|F| = k |x| = 200 \\times 0.15$',
        '$|F| = 30\\ \\mathrm{N}$'
      ]
    },
    {
      id: 'law-hooke-2',
      lawId: 'hooke',
      topic: 'hooke',
      page: 77,
      prompt: 'قوة مقدارها $12\\ \\mathrm{N}$ تضغط نابضًا ثابته $300\\ \\mathrm{N/m}$. ما مقدار إزاحة النابض عن وضع الاتزان؟',
      options: ['$0.25\\ \\mathrm{m}$', '$4.0\\ \\mathrm{m}$', '$0.04\\ \\mathrm{m}$', '$25\\ \\mathrm{m}$'],
      answer: 2,
      solution: [
        '$F = -k x$',
        '$|x| = \\frac{|F|}{k} = \\frac{12}{300}$',
        '$|x| = 0.04\\ \\mathrm{m} = 4.0\\ \\mathrm{cm}$'
      ]
    },
    {
      id: 'law-hooke-3',
      lawId: 'hooke',
      topic: 'hooke',
      page: 77,
      prompt: 'يتطلب نابض قوة مقدارها $18\\ \\mathrm{N}$ لاستطالته $0.06\\ \\mathrm{m}$. ما ثابت النابض؟',
      options: ['$1.08\\ \\mathrm{N/m}$', '$30\\ \\mathrm{N/m}$', '$108\\ \\mathrm{N/m}$', '$300\\ \\mathrm{N/m}$'],
      answer: 3,
      solution: [
        '$F = -k x$',
        '$k = \\frac{|F|}{|x|} = \\frac{18}{0.06}$',
        '$k = 300\\ \\mathrm{N/m}$'
      ]
    },
    {
      id: 'law-hooke-4',
      lawId: 'hooke',
      topic: 'hooke',
      page: 77,
      prompt: 'ماذا تعني الإشارة السالبة في قانون هوك $F = -kx$؟',
      options: [
        'قوة الإرجاع تكون في اتجاه الإزاحة',
        'ثابت النابض يكون سالبًا دائمًا',
        'قوة الإرجاع تكون دائمًا عكس اتجاه الإزاحة عن وضع الاتزان',
        'النابض لا يؤثر بقوة عند استطالته'
      ],
      answer: 2,
      solution: [
        '$F = -k x$',
        'الإشارة السالبة تربط اتجاه القوة باتجاه الإزاحة: إذا كانت الإزاحة $+x$ كانت القوة $-kx$، أي في الاتجاه المعاكس.',
        'القوة قوة إرجاع تعيد الجسم نحو وضع الاتزان'
      ]
    },
    {
      id: 'law-hooke-5',
      lawId: 'hooke',
      topic: 'hooke',
      page: 77,
      prompt: 'نابض يستطيل $0.20\\ \\mathrm{m}$ عندما تؤثر فيه قوة مقدارها $8.0\\ \\mathrm{N}$. ما مقدار القوة اللازمة لاستطالته $0.30\\ \\mathrm{m}$؟',
      options: ['$8.0\\ \\mathrm{N}$', '$16\\ \\mathrm{N}$', '$10\\ \\mathrm{N}$', '$12\\ \\mathrm{N}$'],
      answer: 3,
      solution: [
        '$F = -k x$',
        '$k = \\frac{8.0}{0.20} = 40\\ \\mathrm{N/m}$، ثم $|F| = k x = 40 \\times 0.30$',
        '$|F| = 12\\ \\mathrm{N}$'
      ]
    },

    /* ================= 5) قانون الانعكاس — 5 أسئلة ================= */
    {
      id: 'law-reflection-1',
      lawId: 'reflection',
      topic: 'reflection',
      page: 165,
      prompt: 'شعاع ضوء ساقط على مرآة مستوية بزاوية سقوط $35^\\circ$ عن العمود المقام. ما زاوية الانعكاس؟',
      options: ['$55^\\circ$', '$35^\\circ$', '$70^\\circ$', '$145^\\circ$'],
      answer: 1,
      solution: [
        '$\\theta_i = \\theta_r$',
        '$\\theta_r = \\theta_i = 35^\\circ$',
        '$\\theta_r = 35^\\circ$'
      ]
    },
    {
      id: 'law-reflection-2',
      lawId: 'reflection',
      topic: 'reflection',
      page: 165,
      prompt: 'يسقط شعاع ضوء على مرآة مستوية بحيث يصنع مع سطح المرآة زاوية مقدارها $40^\\circ$. ما زاوية الانعكاس؟',
      options: ['$40^\\circ$', '$70^\\circ$', '$50^\\circ$', '$90^\\circ$'],
      answer: 2,
      solution: [
        '$\\theta_i = \\theta_r$ (والزاويتان تُقاسان من العمود المقام)',
        '$\\theta_i = 90^\\circ - 40^\\circ = 50^\\circ$',
        '$\\theta_r = 50^\\circ$'
      ]
    },
    {
      id: 'law-reflection-3',
      lawId: 'reflection',
      topic: 'reflection',
      page: 165,
      prompt: 'إذا زادت زاوية سقوط شعاع على مرآة مستوية بمقدار $15^\\circ$، فماذا يحدث لزاوية الانعكاس؟',
      options: ['تقل بمقدار $15^\\circ$', 'تبقى ثابتة', 'تزداد بمقدار $30^\\circ$', 'تزداد بمقدار $15^\\circ$'],
      answer: 3,
      solution: [
        '$\\theta_r = \\theta_i$',
        'الزاويتان متساويتان دائمًا، فأي زيادة في زاوية السقوط تنتقل كما هي إلى زاوية الانعكاس: $\\theta_r^{\\prime} = \\theta_i + 15^\\circ$',
        'تزداد زاوية الانعكاس بمقدار $15^\\circ$'
      ]
    },
    {
      id: 'law-reflection-4',
      lawId: 'reflection',
      topic: 'reflection',
      page: 165,
      prompt: 'الزاوية بين الشعاع الساقط والشعاع المنعكس تساوي $80^\\circ$. ما زاوية السقوط؟',
      options: ['$50^\\circ$', '$80^\\circ$', '$40^\\circ$', '$100^\\circ$'],
      answer: 2,
      solution: [
        '$\\theta_i = \\theta_r$',
        '$\\theta_i + \\theta_r = 80^\\circ \\Rightarrow 2\\theta_i = 80^\\circ$',
        '$\\theta_i = 40^\\circ$'
      ]
    },
    {
      id: 'law-reflection-5',
      lawId: 'reflection',
      topic: 'reflection',
      page: 165,
      prompt: 'أي العبارات التالية صحيحة وفق قانون الانعكاس؟',
      options: [
        'زاوية السقوط تساوي زاوية الانعكاس، وتُقاسان من العمود المقام على السطح عند نقطة السقوط',
        'زاويتا السقوط والانعكاس تُقاسان من السطح العاكس نفسه',
        'زاوية الانعكاس تساوي ضعف زاوية السقوط دائمًا',
        'قانون الانعكاس ينطبق على المرايا الملساء فقط دون الأسطح الخشنة'
      ],
      answer: 0,
      solution: [
        '$\\theta_i = \\theta_r$',
        'تُقاس الزاويتان من العمود المقام على السطح العاكس عند نقطة السقوط، وينطبق القانون على الأسطح الملساء والخشنة.',
        'العبارة الصحيحة هي الأولى'
      ]
    },

    /* ================= 6) المجال الكهربائي — 5 أسئلة ================= */
    {
      id: 'law-electric-field-1',
      lawId: 'electric-field',
      topic: 'electric-field',
      page: 287,
      prompt: 'تتأثر شحنة اختبار مقدارها $2.0 \\times 10^{-6}\\ \\mathrm{C}$ بقوة كهربائية مقدارها $0.40\\ \\mathrm{N}$. ما شدة المجال الكهربائي عند موقع الشحنة؟',
      options: ['$5.0 \\times 10^{-6}\\ \\mathrm{N/C}$', '$8.0 \\times 10^{-7}\\ \\mathrm{N/C}$', '$2.0 \\times 10^2\\ \\mathrm{N/C}$', '$2.0 \\times 10^5\\ \\mathrm{N/C}$'],
      answer: 3,
      solution: [
        '$E = \\frac{F}{q^{\\prime}}$',
        '$E = \\frac{0.40}{2.0 \\times 10^{-6}}$',
        '$E = 2.0 \\times 10^5\\ \\mathrm{N/C}$'
      ]
    },
    {
      id: 'law-electric-field-2',
      lawId: 'electric-field',
      topic: 'electric-field',
      page: 287,
      prompt: 'مجال كهربائي شدته $500\\ \\mathrm{N/C}$ يؤثر بقوة على شحنة اختبار مقدارها $4.0 \\times 10^{-6}\\ \\mathrm{C}$. ما مقدار هذه القوة؟',
      options: ['$1.25 \\times 10^{5}\\ \\mathrm{N}$', '$2.0 \\times 10^{-3}\\ \\mathrm{N}$', '$5.0 \\times 10^{-4}\\ \\mathrm{N}$', '$2.0 \\times 10^{-6}\\ \\mathrm{N}$'],
      answer: 1,
      solution: [
        '$E = \\frac{F}{q^{\\prime}} \\Rightarrow F = E q^{\\prime}$',
        '$F = (500)(4.0 \\times 10^{-6})$',
        '$F = 2.0 \\times 10^{-3}\\ \\mathrm{N}$'
      ]
    },
    {
      id: 'law-electric-field-3',
      lawId: 'electric-field',
      topic: 'electric-field',
      page: 287,
      prompt: 'في نقطة داخل مجال كهربائي شدته $3.0 \\times 10^4\\ \\mathrm{N/C}$، تتأثر شحنة اختبار بقوة مقدارها $6.0 \\times 10^{-3}\\ \\mathrm{N}$. ما مقدار شحنة الاختبار؟',
      options: ['$2.0 \\times 10^{-7}\\ \\mathrm{C}$', '$5.0 \\times 10^{-9}\\ \\mathrm{C}$', '$1.8 \\times 10^{2}\\ \\mathrm{C}$', '$2.0 \\times 10^{-1}\\ \\mathrm{C}$'],
      answer: 0,
      solution: [
        '$E = \\frac{F}{q^{\\prime}} \\Rightarrow q^{\\prime} = \\frac{F}{E}$',
        '$q^{\\prime} = \\frac{6.0 \\times 10^{-3}}{3.0 \\times 10^4}$',
        '$q^{\\prime} = 2.0 \\times 10^{-7}\\ \\mathrm{C}$'
      ]
    },
    {
      id: 'law-electric-field-4',
      lawId: 'electric-field',
      topic: 'electric-field',
      page: 287,
      prompt: 'أي وحدة مما يلي تُستخدم لقياس شدة المجال الكهربائي؟',
      options: ['$\\mathrm{C/N}$', '$\\mathrm{N \\cdot m}$', '$\\mathrm{N/C}$', '$\\mathrm{J/C}$'],
      answer: 2,
      solution: [
        '$E = \\frac{F}{q^{\\prime}}$',
        'وحدة القوة نيوتن مقسومة على وحدة الشحنة كولوم تعطي $\\mathrm{N/C}$، وهي تساوي الفولت لكل متر $\\mathrm{V/m}$.',
        'الوحدة الصحيحة هي $\\mathrm{N/C}$'
      ]
    },
    {
      id: 'law-electric-field-5',
      lawId: 'electric-field',
      topic: 'electric-field',
      page: 287,
      prompt: 'وفق تعريف المجال الكهربائي، يكون اتجاه المجال عند نقطة هو اتجاه القوة المؤثرة في:',
      options: ['شحنة اختبار موجبة صغيرة', 'شحنة اختبار سالبة صغيرة', 'جسم متعادل كهربائيًا', 'شحنة اختبار سالبة كبيرة'],
      answer: 0,
      solution: [
        '$E = \\frac{F}{q^{\\prime}}$',
        'اتجاه $E$ هو اتجاه القوة المؤثرة في شحنة اختبار موجبة ($q^{\\prime} > 0$)، ويكون عكس اتجاهها على الشحنة السالبة.',
        'إذن الاتجاه يُحدَّد بشحنة اختبار موجبة صغيرة'
      ]
    },

    /* ================= 7) قانون سنل — 5 أسئلة ================= */
    {
      id: 'law-snell-1',
      lawId: 'snell',
      topic: 'snell',
      page: 197,
      prompt: 'ينتقل شعاع ضوء من الهواء ($n_1 = 1.00$) إلى الزجاج ($n_2 = 1.50$) بزاوية سقوط $30^\\circ$. ما زاوية الانكسار؟',
      options: ['$30.0^\\circ$', '$45.0^\\circ$', '$19.5^\\circ$', '$48.6^\\circ$'],
      answer: 2,
      solution: [
        '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$',
        '$\\sin\\theta_2 = \\frac{n_1 \\sin\\theta_1}{n_2} = \\frac{1.00 \\times \\sin 30^\\circ}{1.50} = 0.333$',
        '$\\theta_2 \\approx 19.5^\\circ$'
      ]
    },
    {
      id: 'law-snell-2',
      lawId: 'snell',
      topic: 'snell',
      page: 197,
      prompt: 'ينتقل شعاع ضوء من الماء ($n_1 = 1.33$) إلى الهواء ($n_2 = 1.00$) بزاوية سقوط $40^\\circ$. ما زاوية الانكسار؟',
      options: ['$58.7^\\circ$', '$40.0^\\circ$', '$29.5^\\circ$', '$90.0^\\circ$'],
      answer: 0,
      solution: [
        '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$',
        '$\\sin\\theta_2 = \\frac{1.33 \\times \\sin 40^\\circ}{1.00} \\approx 0.855$',
        '$\\theta_2 \\approx 58.7^\\circ$ (ينحرف الشعاع مبتعدًا عن العمود)'
      ]
    },
    {
      id: 'law-snell-3',
      lawId: 'snell',
      topic: 'snell',
      page: 197,
      prompt: 'يسقط شعاع ضوء من الزجاج ($n_1 = 1.50$) على سطح يفصله عن الهواء ($n_2 = 1.00$) بزاوية سقوط $20^\\circ$. ما زاوية الانكسار؟',
      options: ['$13.3^\\circ$', '$20.0^\\circ$', '$42.0^\\circ$', '$30.9^\\circ$'],
      answer: 3,
      solution: [
        '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$',
        '$\\sin\\theta_2 = \\frac{1.50 \\times \\sin 20^\\circ}{1.00} \\approx 0.513$',
        '$\\theta_2 \\approx 30.9^\\circ$'
      ]
    },
    {
      id: 'law-snell-4',
      lawId: 'snell',
      topic: 'snell',
      page: 197,
      prompt: 'ينتقل شعاع ضوء من الهواء ($n_1 = 1.00$) إلى وسط شفاف بزاوية سقوط $45^\\circ$، فتصبح زاوية الانكسار $30^\\circ$. ما معامل انكسار الوسط الشفاف؟',
      options: ['$1.00$', '$1.41$', '$1.50$', '$0.707$'],
      answer: 1,
      solution: [
        '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$',
        '$n_2 = \\frac{n_1 \\sin\\theta_1}{\\sin\\theta_2} = \\frac{1.00 \\times \\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{0.707}{0.500}$',
        '$n_2 \\approx 1.41$'
      ]
    },
    {
      id: 'law-snell-5',
      lawId: 'snell',
      topic: 'snell',
      page: 197,
      prompt: 'عند انتقال الضوء من الهواء ($n = 1.00$) إلى الماء ($n = 1.33$) بزاوية سقوط $30^\\circ$، أي العبارات التالية صحيحة؟',
      options: [
        'ينحرف الشعاع نحو العمود المقام لأن معامل انكسار الماء أكبر',
        'ينحرف الشعاع مبتعدًا عن العمود المقام لأن سرعة الضوء تقل في الماء',
        'لا ينحرف الشعاع لأن زاوية السقوط $30^\\circ$',
        'ينعكس الشعاع انعكاسًا كليًا داخليًا عند السطح الفاصل'
      ],
      answer: 0,
      solution: [
        '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$',
        '$\\sin\\theta_2 = \\frac{1.00 \\times \\sin 30^\\circ}{1.33} \\approx 0.376 \\Rightarrow \\theta_2 \\approx 22.1^\\circ$',
        'بما أن $\\theta_2 < \\theta_1$ فإن الشعاع ينحرف نحو العمود المقام'
      ]
    },

    /* ================= 8) قانون كولوم — 5 أسئلة ================= */
    {
      id: 'law-coulomb-1',
      lawId: 'coulomb',
      topic: 'coulomb',
      page: 253,
      prompt: 'شحنتان نقطيتان مقدارهما $q_1 = 2.0 \\times 10^{-6}\\ \\mathrm{C}$ و$q_2 = 3.0 \\times 10^{-6}\\ \\mathrm{C}$ تفصل بينهما مسافة $0.10\\ \\mathrm{m}$. ما مقدار القوة الكهربائية المتبادلة بينهما؟ ($k = 9.0 \\times 10^9\\ \\mathrm{N \\cdot m^2/C^2}$)',
      options: ['$0.54\\ \\mathrm{N}$', '$5.4\\ \\mathrm{N}$', '$54\\ \\mathrm{N}$', '$1.35\\ \\mathrm{N}$'],
      answer: 1,
      solution: [
        '$F = k \\frac{q_1 q_2}{r^2}$',
        '$F = (9.0 \\times 10^9) \\frac{(2.0 \\times 10^{-6})(3.0 \\times 10^{-6})}{(0.10)^2}$',
        '$F = 5.4\\ \\mathrm{N}$'
      ]
    },
    {
      id: 'law-coulomb-2',
      lawId: 'coulomb',
      topic: 'coulomb',
      page: 253,
      prompt: 'القوة الكهربائية بين شحنتين مقدارها $0.90\\ \\mathrm{N}$ عندما تكون المسافة بينهما $0.20\\ \\mathrm{m}$. إذا أصبحت المسافة $0.40\\ \\mathrm{m}$، فما مقدار القوة الجديدة؟',
      options: ['$0.45\\ \\mathrm{N}$', '$0.90\\ \\mathrm{N}$', '$0.225\\ \\mathrm{N}$', '$0.1125\\ \\mathrm{N}$'],
      answer: 2,
      solution: [
        '$F = k \\frac{q_1 q_2}{r^2}$',
        'القوة تتناسب عكسيًا مع مربع المسافة؛ مضاعفة $r$ تجعل القوة ربع قيمتها: $F^{\\prime} = F \\left( \\frac{r}{2r} \\right)^2 = \\frac{0.90}{4}$',
        '$F^{\\prime} = 0.225\\ \\mathrm{N}$'
      ]
    },
    {
      id: 'law-coulomb-3',
      lawId: 'coulomb',
      topic: 'coulomb',
      page: 253,
      prompt: 'شحنتان $q_1 = 4.0 \\times 10^{-6}\\ \\mathrm{C}$ و$q_2 = 8.0 \\times 10^{-6}\\ \\mathrm{C}$، والقوة الكهربائية بينهما $7.2\\ \\mathrm{N}$. ما المسافة بينهما؟ ($k = 9.0 \\times 10^9\\ \\mathrm{N \\cdot m^2/C^2}$)',
      options: ['$0.20\\ \\mathrm{m}$', '$0.10\\ \\mathrm{m}$', '$0.40\\ \\mathrm{m}$', '$2.0\\ \\mathrm{m}$'],
      answer: 0,
      solution: [
        '$F = k \\frac{q_1 q_2}{r^2} \\Rightarrow r = \\sqrt{\\frac{k q_1 q_2}{F}}$',
        '$r = \\sqrt{\\frac{(9.0 \\times 10^9)(4.0 \\times 10^{-6})(8.0 \\times 10^{-6})}{7.2}}$',
        '$r = \\sqrt{0.040} = 0.20\\ \\mathrm{m}$'
      ]
    },
    {
      id: 'law-coulomb-4',
      lawId: 'coulomb',
      topic: 'coulomb',
      page: 253,
      prompt: 'شحنتان متساويتان مقدار كل منهما $1.0 \\times 10^{-6}\\ \\mathrm{C}$، وتفصل بينهما مسافة $0.30\\ \\mathrm{m}$. ما مقدار القوة الكهربائية بينهما؟ ($k = 9.0 \\times 10^9\\ \\mathrm{N \\cdot m^2/C^2}$)',
      options: ['$0.010\\ \\mathrm{N}$', '$1.0\\ \\mathrm{N}$', '$0.30\\ \\mathrm{N}$', '$0.10\\ \\mathrm{N}$'],
      answer: 3,
      solution: [
        '$F = k \\frac{q_1 q_2}{r^2}$',
        '$F = (9.0 \\times 10^9) \\frac{(1.0 \\times 10^{-6})^2}{(0.30)^2}$',
        '$F = 0.10\\ \\mathrm{N}$'
      ]
    },
    {
      id: 'law-coulomb-5',
      lawId: 'coulomb',
      topic: 'coulomb',
      page: 253,
      prompt: 'إذا أصبحت إحدى الشحنتين ثلاثة أمثالها وأصبحت الأخرى مثليها، وقُلّصت المسافة بينهما إلى النصف، فكم مرة تصبح القوة الكهربائية مقارنة بقيمتها الأصلية؟',
      options: ['$6$ مرات', '$12$ مرة', '$24$ مرة', '$48$ مرة'],
      answer: 2,
      solution: [
        '$F = k \\frac{q_1 q_2}{r^2}$',
        '$F^{\\prime} = k \\frac{(3q_1)(2q_2)}{(r/2)^2} = 6 \\times 4 \\, k \\frac{q_1 q_2}{r^2}$',
        '$F^{\\prime} = 24 F$ أي 24 مرة'
      ]
    }
  ]
};
/* تسجيل البنك في السجل العام: بنك لكل مادة (المفتاح = subjectId) */
window.LAW_BANKS = window.LAW_BANKS || {};
window.LAW_BANKS.physics = window.PHYSICS_LAWS;
