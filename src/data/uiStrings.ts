import type { BreathingPhaseKind, Locale, NewsArticle, SectionId } from '../types';

export const LOCALE_LABELS: Record<Locale, string> = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
};

export interface UiCopy {
  brandTitle: string;
  pageTitle: string;
  editionNote: string;
  nav: Record<SectionId, string>;
  sosButton: string;
  common: {
    all: string;
    jung: string;
    freud: string;
    saved: string;
    searchPlaceholder: string;
    clearSearch: string;
    close: string;
    readMore: string;
    openVideo: string;
    watchOnYoutube: string;
    minutes: string;
    pages: string;
    saveBook: string;
    savedBook: string;
    noResults: string;
    resetFilters: string;
    backToOverview: string;
  };
  home: {
    kicker: string;
    heroHeadline: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    figureCaption: string;
    dialecticLabel: string;
    featuredBooksTitle: string;
    featuredBooksDesc: string;
    viewAllBooks: string;
    latestNewsTitle: string;
    latestNewsDesc: string;
    viewAllNews: string;
    videoPreviewTitle: string;
    videoPreviewDesc: string;
    viewAllVideos: string;
    reliefGatewayKicker: string;
    reliefGatewayTitle: string;
    reliefGatewayDesc: string;
    openAnxietyCta: string;
    openPanicCta: string;
  };
  books: {
    kicker: string;
    title: string;
    subtitle: string;
    accessionLabel: string;
    originalTitleLabel: string;
    conceptsLabel: string;
    chaptersLabel: string;
    personalNoteLabel: string;
    personalNotePlaceholder: string;
    noteSaved: string;
    savedCountLabel: string;
  };
  news: {
    kicker: string;
    title: string;
    subtitle: string;
    categories: Record<'all' | NewsArticle['category'], string>;
    citationsLabel: string;
    leadLabel: string;
  };
  videos: {
    kicker: string;
    title: string;
    subtitle: string;
    topics: {
      all: string;
      jung: string;
      freud: string;
      interview: string;
    };
    bestForLabel: string;
    languageNoteLabel: string;
  };
  counseling: {
    kicker: string;
    title: string;
    subtitle: string;
    modalitiesTitle: string;
    originLabel: string;
    cadenceLabel: string;
    specialistsTitle: string;
    modalityFilterLabel: string;
    languageFilterLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    modalitySelectLabel: string;
    preferredLangLabel: string;
    timeSlotLabel: string;
    timeSlots: {
      morning: string;
      afternoon: string;
      evening: string;
    };
    concernLabel: string;
    concernPlaceholder: string;
    submitButton: string;
    submittedSuccess: string;
    historyTitle: string;
    historyEmpty: string;
    deleteRecord: string;
    errors: {
      nameRequired: string;
      contactRequired: string;
      contactInvalid: string;
      concernRequired: string;
      concernTooShort: string;
    };
    hotlinesTitle: string;
    hotlinesSubtitle: string;
  };
  relief: {
    kicker: string;
    title: string;
    subtitle: string;
    tabs: {
      anxiety: string;
      panic: string;
    };
    anxietyHeroTitle: string;
    anxietyHeroDesc: string;
    panicHeroTitle: string;
    panicHeroDesc: string;
    reassuranceLine: string;
    pacerTitle: string;
    startLabel: string;
    pauseLabel: string;
    resetLabel: string;
    cyclesLabel: string;
    readyLabel: string;
    phases: Record<BreathingPhaseKind, string>;
    groundingTitle: string;
    groundingSubtitle: string;
    groundingReset: string;
    groundingComplete: string;
    groundingSteps: { count: number; label: string; prompt: string }[];
    anxietyVideosTitle: string;
    anxietyVideosDesc: string;
    panicVideosTitle: string;
    panicVideosDesc: string;
    crisisTitle: string;
    crisisNote: string;
  };
  footer: {
    disclaimer: string;
    rights: string;
    languageHeading: string;
    sectionsHeading: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  zh: {
    brandTitle: '深度档案',
    pageTitle: '深度档案 · 荣格与弗洛伊德哲学阅读及情绪舒缓',
    editionNote: '分析心理学与精神分析文献室',
    nav: {
      home: '首页',
      books: '典籍书库',
      news: '动态专刊',
      counseling: '心理咨询',
      videos: '视频讲座',
      relief: '舒缓急救',
    },
    sosButton: '紧急舒缓',
    common: {
      all: '全部',
      jung: '卡尔·荣格',
      freud: '西格蒙德·弗洛伊德',
      saved: '已收藏',
      searchPlaceholder: '检索书名、概念或作者...',
      clearSearch: '清除检索',
      close: '关闭',
      readMore: '阅读全文',
      openVideo: '播放视频',
      watchOnYoutube: '前往 YouTube 观看',
      minutes: '分钟',
      pages: '页',
      saveBook: '加入收藏',
      savedBook: '已收藏典籍',
      noResults: '未找到符合当前筛选条件的内容。',
      resetFilters: '重置筛选',
      backToOverview: '返回总览',
    },
    home: {
      kicker: '苏黎世 — 维也纳 · 深度心理学典藏',
      heroHeadline: '凝视潜意识的深井，为当下的心灵留一盏灯',
      heroSubtitle:
        '围绕卡尔·荣格的分析心理学与西格蒙德·弗洛伊德的精神分析，汇集核心典籍、思想动态、专业咨询指引、精选 YouTube 讲座，以及针对急性焦虑与惊恐发作的即时舒缓视频与呼吸节律。',
      heroPrimaryCta: '浏览核心典籍',
      heroSecondaryCta: '紧急焦虑 / 惊恐舒缓',
      figureCaption: '图 1 — 早期精神分析与分析心理学书房档案意象。',
      dialecticLabel: '双脉络导读 · 梦境、原型、阴影与自我整合',
      featuredBooksTitle: '核心典籍导读',
      featuredBooksDesc: '精选荣格与弗洛伊德最具奠基意义的原典，附核心概念与个人读书笔记。',
      viewAllBooks: '进入完整书库',
      latestNewsTitle: '思想动态与专刊',
      latestNewsDesc: '手稿整理、精神分析与当代神经科学对话，以及深度心理学前沿简讯。',
      viewAllNews: '阅读全部专刊',
      videoPreviewTitle: '精选 YouTube 讲座',
      videoPreviewDesc: 'BBC 1959 年荣格珍贵访谈、阴影整合与弗洛伊德精神分析导论。',
      viewAllVideos: '打开视频馆',
      reliefGatewayKicker: '随时可用 · 零干扰情绪镇静空间',
      reliefGatewayTitle: '如果此刻焦虑袭来，或正在经历惊恐发作',
      reliefGatewayDesc:
        '无需急于思考或分析。直接进入呼吸引导与感官着陆空间，并观看经临床心理学者录制的即时舒缓视频。',
      openAnxietyCta: '紧急焦虑症对应视频',
      openPanicCta: '惊恐发作对应视频',
    },
    books: {
      kicker: '文献室 · 核心书目',
      title: '荣格与弗洛伊德核心典籍',
      subtitle: '以博物馆馆藏编目方式整理六部奠基著作。点击书目可查看章节脉络、核心引文并保存您的阅读札记。',
      accessionLabel: '馆藏编号',
      originalTitleLabel: '原著书名',
      conceptsLabel: '核心概念',
      chaptersLabel: '结构脉络',
      personalNoteLabel: '个人阅读笔记（仅保存在本机浏览器）',
      personalNotePlaceholder: '记录您对本书梦境、阴影或潜意识概念的思考...',
      noteSaved: '笔记已自动保存',
      savedCountLabel: '已收藏',
    },
    news: {
      kicker: '通讯与评论',
      title: '哲学与深度心理学动态专刊',
      subtitle: '追踪全球荣格与弗洛伊德档案研究、神经精神分析进展与东亚临床实践对话。',
      categories: {
        all: '全部栏目',
        archive: '档案文献',
        clinical: '临床前沿',
        symposium: '学术对谈',
        essay: '思想随笔',
      },
      citationsLabel: '参考文献与注释',
      leadLabel: '本期头条',
    },
    videos: {
      kicker: '影音档案',
      title: 'YouTube 精选推荐视频',
      subtitle: '严格筛选已验证的学术讲座、经典历史影像与高质量深度心理学导读。',
      topics: {
        all: '全部影像',
        jung: '荣格专题',
        freud: '弗洛伊德专题',
        interview: '历史访谈',
      },
      bestForLabel: '适合观看',
      languageNoteLabel: '语言提示',
    },
    counseling: {
      kicker: '临床与支持',
      title: '心理咨询取向与预约意向',
      subtitle: '了解精神分析、荣格分析、CBT 与躯体体验疗法的差异，筛选多语种咨询师并记录您的预约意向。',
      modalitiesTitle: '主要心理咨询流派对照',
      originLabel: '理论渊源',
      cadenceLabel: '常见频率',
      specialistsTitle: '参考咨询师名录',
      modalityFilterLabel: '按取向筛选',
      languageFilterLabel: '按工作语言筛选',
      formTitle: '填写私密咨询意向单',
      formSubtitle: '提交后的意向记录仅保存在您当前设备的浏览器中，用于整理预约前想讨论的议题。',
      nameLabel: '您的称呼',
      namePlaceholder: '例如：林女士 / Alex',
      contactLabel: '联系方式（邮箱或电话）',
      contactPlaceholder: 'name@example.com',
      modalitySelectLabel: '期望咨询取向',
      preferredLangLabel: '期望沟通语言',
      timeSlotLabel: '偏好的联系时段',
      timeSlots: {
        morning: '上午',
        afternoon: '下午',
        evening: '晚间',
      },
      concernLabel: '希望梳理的困扰或议题',
      concernPlaceholder: '简述近期情绪状态、睡眠、梦境或焦虑感受...',
      submitButton: '保存咨询意向',
      submittedSuccess: '已保存您的咨询意向记录，可在下方随时查看或删除。',
      historyTitle: '已保存的咨询意向记录',
      historyEmpty: '暂无本地保存的咨询意向记录。',
      deleteRecord: '删除',
      errors: {
        nameRequired: '请填写您的称呼。',
        contactRequired: '请填写邮箱或电话以便联系。',
        contactInvalid: '请输入至少 5 个字符的有效联系方式。',
        concernRequired: '请简单描述您希望讨论的议题。',
        concernTooShort: '请至少输入 8 个字符，方便咨询前梳理重点。',
      },
      hotlinesTitle: '中英日韩 24 小时危机援助热线',
      hotlinesSubtitle: '如您正处于极度痛苦、绝望或需要即时人工倾听，请优先拨打所在地区的专业免费热线。',
    },
    relief: {
      kicker: '即时镇静空间 · 非紧急医疗替代',
      title: '焦虑与惊恐发作舒缓引导',
      subtitle: '先让身体慢下来，再让思绪归位。请选择对应状态以查看呼吸节律与经验证的 YouTube 舒缓视频。',
      tabs: {
        anxiety: '紧急焦虑症对应',
        panic: '惊恐发作对应',
      },
      anxietyHeroTitle: '当胸口发紧、思绪不断加速时',
      anxietyHeroDesc: '采用「生理性叹息」或「箱式呼吸法」延长呼气，向神经系统发出安全信号，并同步观看专业指导视频。',
      panicHeroTitle: '你此刻很安全，这阵波浪很快退去',
      panicHeroDesc: '惊恐发作虽令人恐惧，但它并非致命危险。请跟随屏幕上的 5-4-3-2-1 感官着陆步骤，或立即播放心理师引导视频。',
      reassuranceLine: '双脚踩稳地面 · 松开下颌与双肩 · 让每一次呼气比吸气更长。',
      pacerTitle: '可视化呼吸引导器',
      startLabel: '开始呼吸',
      pauseLabel: '暂停',
      resetLabel: '重置',
      cyclesLabel: '已完成循环',
      readyLabel: '准备就绪',
      phases: {
        inhale: '缓慢吸气',
        inhale2: '轻补一口气',
        hold: '柔和屏息',
        exhale: '慢慢长呼气',
        holdAfter: '停留放松',
      },
      groundingTitle: '5-4-3-2-1 感官着陆练习',
      groundingSubtitle: '每完成一项便轻触勾选，将注意力从内心的警报温和带回眼前的真实空间。',
      groundingReset: '重新开始练习',
      groundingComplete: '已完成全部感官着陆步骤。留意此刻呼吸与身体的变化。',
      groundingSteps: [
        { count: 5, label: '看见 5 样物体', prompt: '环顾四周，在心里默念 5 件看得见的颜色、线条或物品。' },
        { count: 4, label: '触摸 4 种质感', prompt: '感受椅面、衣袖、桌面或脚下地板的真实触感与温度。' },
        { count: 3, label: '听见 3 种声音', prompt: '分辨远处或近处的细微声响，例如空气流动、脚步或钟声。' },
        { count: 2, label: '闻到 2 种气味', prompt: '留意室内空气、茶香、肥皂或木头的味道。' },
        { count: 1, label: '感受 1 种安稳', prompt: '吞咽一口空气或温水，在心里说：“此刻我在原地，我是安全的。”' },
      ],
      anxietyVideosTitle: '紧急焦虑症对应 YouTube 视频',
      anxietyVideosDesc: '由斯坦福神经科学研究者与医院物理治疗团队发布的快速降压呼吸教学。',
      panicVideosTitle: '惊恐发作对应 YouTube 视频',
      panicVideosDesc: '由执业心理治疗师与教育机构录制的惊恐安抚与 5-4-3-2-1 现场引导视频。',
      crisisTitle: '需要即时人工协助？',
      crisisNote: '如出现剧烈胸痛、呼吸困难或自我伤害冲动，请立即拨打当地急救电话（中国 120 / 北美 911 / 日本 119 / 韩国 119）或联系亲友陪同就医。',
    },
    footer: {
      disclaimer: '本站内容用于哲学阅读、心理科普与自助舒缓，不能替代执业医师的诊断或紧急医疗救助。',
      rights: '© 2026 深度档案 Psyche Archive · 献给每一个认真倾听内心的人。',
      languageHeading: '切换语言',
      sectionsHeading: '栏目导航',
    },
  },
  en: {
    brandTitle: 'Psyche Archive',
    pageTitle: 'Psyche Archive — Jung, Freud, Philosophy & Calm Relief',
    editionNote: 'Analytical Psychology & Psychoanalysis Journal',
    nav: {
      home: 'Overview',
      books: 'Books',
      news: 'News',
      counseling: 'Counseling',
      videos: 'Videos',
      relief: 'Relief',
    },
    sosButton: 'SOS Calm',
    common: {
      all: 'All',
      jung: 'Carl Jung',
      freud: 'Sigmund Freud',
      saved: 'Saved',
      searchPlaceholder: 'Search titles or concepts...',
      clearSearch: 'Clear search',
      close: 'Close',
      readMore: 'Read Essay',
      openVideo: 'Play Video',
      watchOnYoutube: 'Open on YouTube',
      minutes: 'min',
      pages: 'pages',
      saveBook: 'Save Volume',
      savedBook: 'Saved',
      noResults: 'No entries match your current filter.',
      resetFilters: 'Reset filters',
      backToOverview: 'Back to Overview',
    },
    home: {
      kicker: 'Zurich — Vienna · Depth Psychology Archive',
      heroHeadline: 'Looking into the unconscious while keeping a steady light nearby',
      heroSubtitle:
        'An editorial sanctuary centered on Carl Jung and Sigmund Freud: foundational monographs, current essays, multilingual counseling guidance, curated YouTube lectures, and immediate relief videos for acute anxiety and panic attacks.',
      heroPrimaryCta: 'Explore the Books',
      heroSecondaryCta: 'Anxiety & Panic Relief',
      figureCaption: 'Fig. 1 — Archival study mood reflecting early Viennese and Zurich psychoanalytic traditions.',
      dialecticLabel: 'Core Themes · Dreams, Archetypes, Shadow & Integration',
      featuredBooksTitle: 'Foundational Volumes',
      featuredBooksDesc: 'Six landmark works by Jung and Freud with structural outlines, excerpts, and local study notes.',
      viewAllBooks: 'View full library',
      latestNewsTitle: 'Journal & Dispatches',
      latestNewsDesc: 'New archival translations, neuroscience dialogues, and contemporary depth-psychology commentary.',
      viewAllNews: 'Read all dispatches',
      videoPreviewTitle: 'Curated YouTube Lectures',
      videoPreviewDesc: 'Historic 1959 BBC interviews, shadow integration, and structured introductions to psychoanalysis.',
      viewAllVideos: 'Open video library',
      reliefGatewayKicker: 'Always Available · Distraction-Free Calm Room',
      reliefGatewayTitle: 'If anxiety is rising or a panic attack has started',
      reliefGatewayDesc:
        'Pause analysis for a moment. Step straight into guided breathing, 5-4-3-2-1 grounding, and clinician-led YouTube relief videos.',
      openAnxietyCta: 'Acute Anxiety Videos',
      openPanicCta: 'Panic Attack Videos',
    },
    books: {
      kicker: 'Reading Room · Core Catalogue',
      title: 'Essential Works of Jung & Freud',
      subtitle: 'Six pivotal monographs indexed in museum catalog order. Open any volume for concepts, outlines, and private study notes.',
      accessionLabel: 'Accession',
      originalTitleLabel: 'Original Title',
      conceptsLabel: 'Key Concepts',
      chaptersLabel: 'Structural Outline',
      personalNoteLabel: 'Private Reading Note (stored locally on this device)',
      personalNotePlaceholder: 'Capture thoughts on dreams, shadow work, or key passages...',
      noteSaved: 'Saved locally',
      savedCountLabel: 'Saved',
    },
    news: {
      kicker: 'Dispatches & Essays',
      title: 'Philosophy & Psychoanalysis Journal',
      subtitle: 'Coverage of archival releases, neuropsychoanalysis studies, East-West Jungian dialogue, and clinical reflection.',
      categories: {
        all: 'All Sections',
        archive: 'Archives',
        clinical: 'Clinical',
        symposium: 'Symposium',
        essay: 'Essays',
      },
      citationsLabel: 'References & Notes',
      leadLabel: 'Lead Dispatch',
    },
    videos: {
      kicker: 'Screening Room',
      title: 'Recommended YouTube Lectures',
      subtitle: 'Verified lectures, classic archival footage, and thoughtful introductions to analytical psychology and psychoanalysis.',
      topics: {
        all: 'All Videos',
        jung: 'Carl Jung',
        freud: 'Sigmund Freud',
        interview: 'Interviews',
      },
      bestForLabel: 'Best for',
      languageNoteLabel: 'Audio note',
    },
    counseling: {
      kicker: 'Clinical Guidance & Support',
      title: 'Counseling Modalities & Intake Notes',
      subtitle: 'Compare depth-oriented and evidence-based therapies, filter multilingual practitioners, and organize a private consultation request.',
      modalitiesTitle: 'Therapeutic Modalities Compared',
      originLabel: 'Lineage',
      cadenceLabel: 'Typical cadence',
      specialistsTitle: 'Reference Practitioner Directory',
      modalityFilterLabel: 'Filter by modality',
      languageFilterLabel: 'Filter by language',
      formTitle: 'Private Consultation Request Draft',
      formSubtitle: 'Saved locally in your browser so you can clarify your goals before contacting a licensed clinician.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Clara / Alex',
      contactLabel: 'Email or Phone',
      contactPlaceholder: 'name@example.com',
      modalitySelectLabel: 'Preferred Modality',
      preferredLangLabel: 'Preferred Language',
      timeSlotLabel: 'Preferred Contact Window',
      timeSlots: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        evening: 'Evening',
      },
      concernLabel: 'What would you like to explore?',
      concernPlaceholder: 'Briefly note current anxiety, sleep, recurring dreams, or life transitions...',
      submitButton: 'Save Consultation Draft',
      submittedSuccess: 'Consultation draft saved locally. Review or remove it anytime below.',
      historyTitle: 'Saved Consultation Drafts',
      historyEmpty: 'No consultation drafts saved yet.',
      deleteRecord: 'Remove',
      errors: {
        nameRequired: 'Please enter your name or preferred alias.',
        contactRequired: 'Please provide an email address or phone number.',
        contactInvalid: 'Enter at least 5 characters for your contact method.',
        concernRequired: 'Please briefly describe what brings you here.',
        concernTooShort: 'Please write at least 8 characters to prepare your note.',
      },
      hotlinesTitle: '24/7 Crisis Support Lines (CN / EN / JP / KR)',
      hotlinesSubtitle: 'If you are in acute distress or need someone to talk to immediately, please call a free local helpline.',
    },
    relief: {
      kicker: 'Immediate Grounding Space · Non-Emergency Aid',
      title: 'Anxiety & Panic Attack Relief',
      subtitle: 'Steady the body first so the mind can follow. Choose a mode below for paced breathing and verified YouTube relief videos.',
      tabs: {
        anxiety: 'Acute Anxiety',
        panic: 'Panic Attack SOS',
      },
      anxietyHeroTitle: 'When your chest feels tight and thoughts accelerate',
      anxietyHeroDesc: 'Use the Physiological Sigh or Box Breathing to lengthen your exhale and ease sympathetic tension, paired with clinical breathing videos.',
      panicHeroTitle: 'You are safe right now. This wave peaks and passes.',
      panicHeroDesc: 'A panic surge feels intense, yet it is temporary and not physically dangerous. Walk through the 5-4-3-2-1 steps or play a guided talk-down below.',
      reassuranceLine: 'Plant both feet · Unclench your jaw · Make every exhale slower than the inhale.',
      pacerTitle: 'Visual Breathing Pacer',
      startLabel: 'Start Breathing',
      pauseLabel: 'Pause',
      resetLabel: 'Reset',
      cyclesLabel: 'Completed cycles',
      readyLabel: 'Ready',
      phases: {
        inhale: 'Inhale slowly',
        inhale2: 'Top-up inhale',
        hold: 'Hold gently',
        exhale: 'Long slow exhale',
        holdAfter: 'Rest empty',
      },
      groundingTitle: '5-4-3-2-1 Sensory Grounding',
      groundingSubtitle: 'Check off each prompt gently to bring attention back from alarm thoughts into the room around you.',
      groundingReset: 'Reset checklist',
      groundingComplete: 'All five grounding anchors complete. Notice how your shoulders and breathing feel now.',
      groundingSteps: [
        { count: 5, label: 'See 5 things', prompt: 'Look around slowly and silently name 5 colors, shapes, or objects in view.' },
        { count: 4, label: 'Feel 4 textures', prompt: 'Notice the chair beneath you, clothing on your skin, a cool surface, or the floor under your feet.' },
        { count: 3, label: 'Hear 3 sounds', prompt: 'Listen for subtle near and distant sounds—air flow, traffic, footsteps, or quiet room tone.' },
        { count: 2, label: 'Notice 2 scents', prompt: 'Pause and notice the air, tea, soap, paper, or linen around you.' },
        { count: 1, label: 'Name 1 steady truth', prompt: 'Take a small sip of water or swallow calmly: “Right now I am here, and I am safe.”' },
      ],
      anxietyVideosTitle: 'Acute Anxiety Relief Videos (YouTube)',
      anxietyVideosDesc: 'Evidence-informed breathing and nervous-system downshift tutorials from Stanford and hospital clinics.',
      panicVideosTitle: 'Panic Attack Relief Videos (YouTube)',
      panicVideosDesc: 'Guided talk-downs and 5-4-3-2-1 grounding exercises created by licensed psychotherapists and educators.',
      crisisTitle: 'Need immediate human help?',
      crisisNote: 'If you experience severe chest pain, trouble breathing, or thoughts of self-harm, call local emergency services (911 / 999 / 120 / 119) immediately.',
    },
    footer: {
      disclaimer: 'This archive is intended for philosophical reading, education, and self-soothing, not medical diagnosis or emergency care.',
      rights: '© 2026 Psyche Archive · Quiet study & immediate calm.',
      languageHeading: 'Languages',
      sectionsHeading: 'Sections',
    },
  },
  ja: {
    brandTitle: '深層アーカイブ',
    pageTitle: '深層アーカイブ — ユングとフロイトの哲学読書・不安鎮静',
    editionNote: '分析心理学・精神分析アーカイブ',
    nav: {
      home: 'ホーム',
      books: '書籍室',
      news: 'ジャーナル',
      counseling: '心理相談',
      videos: '推薦動画',
      relief: '緊急鎮静',
    },
    sosButton: '緊急鎮静',
    common: {
      all: 'すべて',
      jung: 'カール・ユング',
      freud: 'ジークムント・フロイト',
      saved: '保存済み',
      searchPlaceholder: '書名・概念・著者で検索...',
      clearSearch: '検索をクリア',
      close: '閉じる',
      readMore: '全文を読む',
      openVideo: '動画を再生',
      watchOnYoutube: 'YouTube で開く',
      minutes: '分',
      pages: '頁',
      saveBook: '保存する',
      savedBook: '保存済み',
      noResults: '条件に一致する項目が見つかりません。',
      resetFilters: '絞り込みを解除',
      backToOverview: 'ホームに戻る',
    },
    home: {
      kicker: 'チューリッヒ — ウィーン · 深層心理学アーカイブ',
      heroHeadline: '無意識の深淵を見つめつつ、今ここの心に穏やかな灯りを',
      heroSubtitle:
        'カール・ユングとジークムント・フロイトを中心に、主要著作、最新論考、多言語カウンセリング案内、厳選 YouTube 講義、そして急性不安・パニック発作に対応する鎮静動画と呼吸ガイドをまとめました。',
      heroPrimaryCta: '主要書籍を見る',
      heroSecondaryCta: '不安・パニック緊急鎮静',
      figureCaption: '図 1 — 初期精神分析および分析心理学の書斎アーカイブイメージ。',
      dialecticLabel: '主要テーマ · 夢・元型・シャドウ・自己統合',
      featuredBooksTitle: '必読の原典ガイド',
      featuredBooksDesc: 'ユングとフロイトを代表する6冊を収録。章立て・引用・個人メモ機能を備えています。',
      viewAllBooks: '書庫をすべて見る',
      latestNewsTitle: '最新ニュース・論考',
      latestNewsDesc: '未公開書簡の研究、神経精神分析の知見、東アジアにおける臨床対話。',
      viewAllNews: '記事一覧へ',
      videoPreviewTitle: '厳選 YouTube 講義',
      videoPreviewDesc: '1959年 BBC ユング貴重なインタビューやシャドウ統合、精神分析の入門講義。',
      viewAllVideos: '動画ライブラリへ',
      reliefGatewayKicker: 'いつでも開ける · 静かな鎮静スペース',
      reliefGatewayTitle: '今、強い不安やパニック発作を感じている方へ',
      reliefGatewayDesc:
        'まずは分析を止め、呼吸を整えましょう。ガイド付き呼吸法、5-4-3-2-1 グラウンディング、専門家による鎮静動画へすぐ移動できます。',
      openAnxietyCta: '急性不安の対応動画',
      openPanicCta: 'パニック発作の対応動画',
    },
    books: {
      kicker: '閲覧室 · 主要目録',
      title: 'ユング＆フロイト主要書籍',
      subtitle: '6冊の古典をアーカイブ目録として整理。クリックすると核心概念・構成・個人読書メモが開きます。',
      accessionLabel: '目録番号',
      originalTitleLabel: '原題',
      conceptsLabel: '核心概念',
      chaptersLabel: '構成アウトライン',
      personalNoteLabel: '個人メモ（この端末のブラウザにのみ保存）',
      personalNotePlaceholder: '夢分析やシャドウ、無意識に関する気づきを書き留める...',
      noteSaved: '自動保存済み',
      savedCountLabel: '保存数',
    },
    news: {
      kicker: '報道・エッセイ',
      title: '哲学・深層心理学ジャーナル',
      subtitle: 'アーカイブ刊行、臨床研究、神経精神分析の対話、現代の心の課題を取り上げます。',
      categories: {
        all: 'すべて',
        archive: '資料研究',
        clinical: '臨床動向',
        symposium: '対談・学会',
        essay: 'エッセイ',
      },
      citationsLabel: '参考文献・注記',
      leadLabel: '特集記事',
    },
    videos: {
      kicker: '映像アーカイブ',
      title: 'YouTube 推薦動画',
      subtitle: '実在の確認済み講義、歴史的インタビュー、深層心理学の解説動画を厳選。',
      topics: {
        all: 'すべて',
        jung: 'ユング',
        freud: 'フロイト',
        interview: '歴史対談',
      },
      bestForLabel: 'おすすめ',
      languageNoteLabel: '音声言語',
    },
    counseling: {
      kicker: '臨床案内・サポート',
      title: '心理カウンセリングと相談メモ',
      subtitle: 'ユング分析、精神分析、CBT、ソマティック療法を比較し、多言語対応の相談先や自身の相談整理メモを残せます。',
      modalitiesTitle: '主な心理療法アプローチ',
      originLabel: '理論的背景',
      cadenceLabel: '一般的な頻度',
      specialistsTitle: '参考カウンセラー一覧',
      modalityFilterLabel: '療法で絞る',
      languageFilterLabel: '言語で絞る',
      formTitle: '相談希望メモを作成（ローカル保存）',
      formSubtitle: '入力内容はお使いの端末内にのみ保存され、初回相談前の整理に活用できます。',
      nameLabel: 'お名前（呼称）',
      namePlaceholder: '例：佐藤 / Alex',
      contactLabel: '連絡先（メールまたは電話）',
      contactPlaceholder: 'name@example.com',
      modalitySelectLabel: '希望アプローチ',
      preferredLangLabel: '希望言語',
      timeSlotLabel: '連絡希望時間帯',
      timeSlots: {
        morning: '午前',
        afternoon: '午後',
        evening: '夜間',
      },
      concernLabel: '相談したいテーマ・お悩み',
      concernPlaceholder: '不安感、睡眠、繰り返す夢、人間関係など簡単にご記入ください...',
      submitButton: '相談メモを保存',
      submittedSuccess: '相談メモを端末に保存しました。下部で確認・削除できます。',
      historyTitle: '保存済みの相談メモ',
      historyEmpty: 'まだ保存された相談メモはありません。',
      deleteRecord: '削除',
      errors: {
        nameRequired: 'お名前または呼称を入力してください。',
        contactRequired: '連絡先を入力してください。',
        contactInvalid: '5文字以上の有効な連絡先を入力してください。',
        concernRequired: '相談テーマをご記入ください。',
        concernTooShort: '8文字以上でご記入ください。',
      },
      hotlinesTitle: '中・英・日・韓 24時間相談窓口',
      hotlinesSubtitle: '今すぐ誰かに話を聴いてほしい時や危機的状況では、無料の公的相談窓口をご利用ください。',
    },
    relief: {
      kicker: '即時グラウンディング · 医療行為の代替ではありません',
      title: '急性不安・パニック発作の鎮静ガイド',
      subtitle: 'まず身体のペースを緩めましょう。目的に合わせて呼吸ペーサーと検証済み YouTube 動画をご利用ください。',
      tabs: {
        anxiety: '急性不安への対応',
        panic: 'パニック発作 SOS',
      },
      anxietyHeroTitle: '胸が張り詰め、思考が止まらない時に',
      anxietyHeroDesc: '「生理的ため息」や「ボックスブリージング」で呼気を長くし、神経系を穏やかに落ち着かせます。',
      panicHeroTitle: '今あなたは安全です。この波は必ず引いていきます。',
      panicHeroDesc: 'パニック発作は強烈ですが命に関わるものではありません。5-4-3-2-1 ステップやガイド動画をゆっくり試してください。',
      reassuranceLine: '両足を床につける · 奥歯と肩の力を抜く · 吸う息より長く吐く。',
      pacerTitle: '呼吸ガイドペーサー',
      startLabel: '開始する',
      pauseLabel: '一時停止',
      resetLabel: 'リセット',
      cyclesLabel: '完了サイクル',
      readyLabel: '待機中',
      phases: {
        inhale: 'ゆっくり吸う',
        inhale2: 'もう一息吸う',
        hold: '穏やかに止める',
        exhale: '細く長く吐く',
        holdAfter: '力を抜いて休む',
      },
      groundingTitle: '5-4-3-2-1 グラウンディング',
      groundingSubtitle: '項目にチェックを入れながら、意識を目の前の安全な空間へ優しく戻します。',
      groundingReset: 'チェックを戻す',
      groundingComplete: 'すべて完了しました。今の呼吸と肩の軽さを感じてみてください。',
      groundingSteps: [
        { count: 5, label: '視覚：5つ見る', prompt: '周囲を見渡し、色や形、物を5つ心の中で名指しします。' },
        { count: 4, label: '触覚：4つ触れる', prompt: '椅子、服の生地、机、床に触れている感覚や温度に気づきます。' },
        { count: 3, label: '聴覚：3つ聴く', prompt: '空調の音や遠くの気配など、3つの小さな音に耳を澄まします。' },
        { count: 2, label: '嗅覚：2つ感じる', prompt: '部屋の空気、お茶、石けん、紙などの香りに意識を向けます。' },
        { count: 1, label: '安心を1つ確認', prompt: 'ひと口飲み物を飲むか唾を飲み込み、「今ここにいて、大丈夫」と心で唱えます。' },
      ],
      anxietyVideosTitle: '緊急の不安を和らげる YouTube 動画',
      anxietyVideosDesc: 'スタンフォード大学研究者や医療機関による、自律神経を整える呼吸解説動画です。',
      panicVideosTitle: 'パニック発作に対応する YouTube 動画',
      panicVideosDesc: '公認心理療法士や教育機関による安心ガイドと 5-4-3-2-1 実践動画です。',
      crisisTitle: '緊急の支援が必要な場合',
      crisisNote: '激しい胸痛や呼吸困難、自傷衝動がある場合は、ただちに地域の救急番号（日本 119 / 中国 120 / 北米 911 / 韓国 119）へご連絡ください。',
    },
    footer: {
      disclaimer: '本サイトの情報は哲学読書・教育・セルフケアを目的としており、医学的診断や救急医療に代わるものではありません。',
      rights: '© 2026 深層アーカイブ Psyche Archive.',
      languageHeading: '言語',
      sectionsHeading: 'セクション',
    },
  },
  ko: {
    brandTitle: '심층 아카이브',
    pageTitle: '심층 아카이브 — 융·프로이트 철학 서재 및 불안 진정 가이드',
    editionNote: '분석심리학·정신분석 아카이브',
    nav: {
      home: '홈',
      books: '도서실',
      news: '저널',
      counseling: '심리상담',
      videos: '추천영상',
      relief: '긴급진정',
    },
    sosButton: '긴급 진정',
    common: {
      all: '전체',
      jung: '칼 융',
      freud: '지그문트 프로이트',
      saved: '저장됨',
      searchPlaceholder: '도서명, 개념, 저자 검색...',
      clearSearch: '검색 지우기',
      close: '닫기',
      readMore: '전체 읽기',
      openVideo: '영상 재생',
      watchOnYoutube: 'YouTube에서 보기',
      minutes: '분',
      pages: '쪽',
      saveBook: '서재에 저장',
      savedBook: '저장됨',
      noResults: '현재 필터 조건에 맞는 항목이 없습니다.',
      resetFilters: '필터 초기화',
      backToOverview: '홈으로 돌아가기',
    },
    home: {
      kicker: '취리히 — 빈 · 심층심리학 아카이브',
      heroHeadline: '무의식의 심연을 들여다보면서도 지금 여기의 마음에 빛을 두다',
      heroSubtitle:
        '칼 융의 분석심리학과 지그문트 프로이트의 정신분석을 중심으로 핵심 고전, 사상 저널, 다국어 심리상담 안내, 엄선된 YouTube 강의, 급성 불안과 공황발작 대응 영상을 한곳에 담았습니다.',
      heroPrimaryCta: '핵심 도서 살펴보기',
      heroSecondaryCta: '불안·공황 긴급 진정',
      figureCaption: '도판 1 — 초기 빈과 취리히 정신분석 서재를 모티브로 한 아카이브 이미지.',
      dialecticLabel: '핵심 주제 · 꿈, 원형, 그림자, 자기통합',
      featuredBooksTitle: '핵심 고전 도서',
      featuredBooksDesc: '융과 프로이트의 대표 저작 6권의 구조, 인용구, 개인 독서 노트를 제공합니다.',
      viewAllBooks: '전체 도서실 보기',
      latestNewsTitle: '저널과 동향',
      latestNewsDesc: '미공개 서간 연구, 신경정신분석 흐름, 동아시아 임상 대담을 전합니다.',
      viewAllNews: '전체 기사 읽기',
      videoPreviewTitle: '추천 YouTube 강의',
      videoPreviewDesc: '1959년 BBC 융 인터뷰, 그림자 통합, 프로이트 정신분석 입문 강의.',
      viewAllVideos: '영상관 열기',
      reliefGatewayKicker: '언제나 열려 있는 · 방해 없는 진정 공간',
      reliefGatewayTitle: '지금 급성 불안이나 공황발작이 밀려오고 있다면',
      reliefGatewayDesc:
        '분석은 잠시 멈추고 호흡부터 고르세요. 시각 호흡 가이드, 5-4-3-2-1 그라운딩, 전문가의 진정 영상을 바로 이용할 수 있습니다.',
      openAnxietyCta: '급성 불안 대응 영상',
      openPanicCta: '공황발작 대응 영상',
    },
    books: {
      kicker: '열람실 · 핵심 목록',
      title: '융 & 프로이트 핵심 저작',
      subtitle: '6권의 고전을 아카이브 번호 순으로 정리했습니다. 각 도서를 열어 핵심 개념과 개인 노트를 남겨 보세요.',
      accessionLabel: '아카이브 번호',
      originalTitleLabel: '원서 제목',
      conceptsLabel: '핵심 개념',
      chaptersLabel: '구성 개요',
      personalNoteLabel: '개인 독서 노트 (현재 기기 브라우저에만 저장)',
      personalNotePlaceholder: '꿈, 그림자, 무의식 개념에 대한 생각을 기록하세요...',
      noteSaved: '자동 저장됨',
      savedCountLabel: '저장됨',
    },
    news: {
      kicker: '리포트 · 에세이',
      title: '철학 및 심층심리학 저널',
      subtitle: '아카이브 출간 소식, 신경정신분석 연구, 임상 대담 및 사색 에세이를 다룹니다.',
      categories: {
        all: '전체',
        archive: '문헌 연구',
        clinical: '임상 동향',
        symposium: '학술 대담',
        essay: '에세이',
      },
      citationsLabel: '참고문헌 및 주석',
      leadLabel: '주요 리포트',
    },
    videos: {
      kicker: '영상 아카이브',
      title: 'YouTube 추천 영상',
      subtitle: '검증된 학술 강의, 역사적 인터뷰, 심층심리학 입문 영상을 엄선했습니다.',
      topics: {
        all: '전체 영상',
        jung: '칼 융',
        freud: '프로이트',
        interview: '역사 인터뷰',
      },
      bestForLabel: '추천 대상',
      languageNoteLabel: '음성 언어',
    },
    counseling: {
      kicker: '임상 안내 · 지원',
      title: '심리상담 접근법과 상담 메모',
      subtitle: '융 분석, 정신분석, CBT, 소마틱 접근을 비교하고 다국어 상담가 목록과 개인 상담 메모를 정리할 수 있습니다.',
      modalitiesTitle: '주요 심리치료 접근 비교',
      originLabel: '이론적 기반',
      cadenceLabel: '권장 주기',
      specialistsTitle: '참고 상담가 디렉터리',
      modalityFilterLabel: '접근법 필터',
      languageFilterLabel: '언어 필터',
      formTitle: '비공개 상담 요청 초안 작성',
      formSubtitle: '작성한 내용은 현재 브라우저에만 저장되어 실제 상담 전 고민을 정리하는 데 쓰입니다.',
      nameLabel: '성함(호칭)',
      namePlaceholder: '예: 민지 / Alex',
      contactLabel: '연락처 (이메일 또는 전화)',
      contactPlaceholder: 'name@example.com',
      modalitySelectLabel: '희망 상담 방식',
      preferredLangLabel: '희망 언어',
      timeSlotLabel: '선호 연락 시간대',
      timeSlots: {
        morning: '오전',
        afternoon: '오후',
        evening: '저녁',
      },
      concernLabel: '나누고 싶은 주제',
      concernPlaceholder: '최근 불안감, 수면, 반복되는 꿈 등을 간단히 적어 주세요...',
      submitButton: '상담 메모 저장',
      submittedSuccess: '상담 초안이 브라우저에 저장되었습니다. 아래에서 확인·삭제할 수 있습니다.',
      historyTitle: '저장된 상담 메모',
      historyEmpty: '아직 저장된 상담 메모가 없습니다.',
      deleteRecord: '삭제',
      errors: {
        nameRequired: '성함 또는 호칭을 입력해 주세요.',
        contactRequired: '이메일 또는 전화번호를 입력해 주세요.',
        contactInvalid: '연락처는 최소 5자 이상 입력해 주세요.',
        concernRequired: '상담하고 싶은 내용을 간단히 적어 주세요.',
        concernTooShort: '최소 8자 이상 입력해 주세요.',
      },
      hotlinesTitle: '한·중·영·일 24시간 위기 상담 전화',
      hotlinesSubtitle: '지금 즉시 누군가의 도움이 필요하거나 극심한 고통 중이라면 무료 전문 상담 전화를 이용해 주세요.',
    },
    relief: {
      kicker: '즉시 안정 공간 · 응급 의료 대체 불가',
      title: '급성 불안·공황발작 진정 가이드',
      subtitle: '먼저 몸의 속도를 늦추고 마음의 균형을 되찾으세요. 상태에 맞는 호흡 가이드와 검증된 YouTube 영상을 제공합니다.',
      tabs: {
        anxiety: '급성 불안 대응',
        panic: '공황발작 SOS',
      },
      anxietyHeroTitle: '가슴이 답답하고 생각이 멈추지 않을 때',
      anxietyHeroDesc: '생리적 한숨과 박스 호흡으로 날숨을 길게 유지해 자율신경계의 긴장을 부드럽게 낮춥니다.',
      panicHeroTitle: '지금 당신은 안전합니다. 이 파도는 곧 지나갑니다.',
      panicHeroDesc: '공황발작은 매우 강렬하지만 생명을 위협하지 않습니다. 5-4-3-2-1 감각 그라운딩과 가이드 영상을 따라가 보세요.',
      reassuranceLine: '두 발을 바닥에 딛기 · 턱과 어깨 힘 빼기 · 들이마실 때보다 길게 내쉬기.',
      pacerTitle: '시각 호흡 가이드',
      startLabel: '호흡 시작',
      pauseLabel: '일시정지',
      resetLabel: '초기화',
      cyclesLabel: '완료 사이클',
      readyLabel: '준비 완료',
      phases: {
        inhale: '천천히 들이마시기',
        inhale2: '한 번 더 짧게 마시기',
        hold: '편안히 멈추기',
        exhale: '길고 천천히 내쉬기',
        holdAfter: '비운 채 이완하기',
      },
      groundingTitle: '5-4-3-2-1 감각 그라운딩',
      groundingSubtitle: '각 항목을 하나씩 체크하며 머릿속 경보에서 눈앞의 안전한 공간으로 주의를 옮깁니다.',
      groundingReset: '체크 초기화',
      groundingComplete: '다섯 단계를 모두 마쳤습니다. 지금의 호흡과 어깨 긴장을 느껴 보세요.',
      groundingSteps: [
        { count: 5, label: '보이는 것 5가지', prompt: '주변을 천천히 둘러보며 눈에 들어오는 색이나 물건 5가지를 떠올립니다.' },
        { count: 4, label: '만져지는 것 4가지', prompt: '의자, 옷감, 책상, 발바닥에 닿는 바닥의 질감과 온도를 느낍니다.' },
        { count: 3, label: '들리는 것 3가지', prompt: '공기 소리나 멀리서 들리는 생활음 등 3가지 소리에 귀를 기울입니다.' },
        { count: 2, label: '맡을 수 있는 향 2가지', prompt: '실내 공기, 차 향, 비누나 종이 냄새에 잠시 주의를 둡니다.' },
        { count: 1, label: '안전한 감각 1가지', prompt: '물 한 모금을 마시거나 천천히 삼키며 “나는 지금 안전하다”고 말합니다.' },
      ],
      anxietyVideosTitle: '급성 불안 대응 YouTube 영상',
      anxietyVideosDesc: '스탠퍼드 연구자 및 의료기관이 제작한 신경계 안정 호흡 영상입니다.',
      panicVideosTitle: '공황발작 대응 YouTube 영상',
      panicVideosDesc: '전문 심리치료사와 교육 기관의 진정 안내 및 5-4-3-2-1 실습 영상입니다.',
      crisisTitle: '즉각적인 도움이 필요하신가요?',
      crisisNote: '심한 흉통이나 호흡곤란, 자해 충동이 있다면 즉시 지역 응급번호(한국 119 / 중국 120 / 북미 911 / 일본 119)로 연락해 주세요.',
    },
    footer: {
      disclaimer: '이 아카이브는 철학 독서와 심리 교육, 자기 진정을 돕기 위한 공간이며 의학적 진단이나 응급 처치를 대체하지 않습니다.',
      rights: '© 2026 심층 아카이브 Psyche Archive.',
      languageHeading: '언어 선택',
      sectionsHeading: '메뉴',
    },
  },
};
