import type { NewsArticle } from '../types';

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 'zurich-black-books-symposium',
    issueNo: 'No. 14',
    category: 'archive',
    date: '2026-12-12',
    readTimeMin: 6,
    heroImage: '/src/assets/images/news_editorial_symposium_1798432724900.jpg',
    author: {
      zh: '编辑部特约 · 苏黎世通讯',
      en: 'Archival Desk · Zurich Dispatch',
      ja: '編集部特派 · チューリッヒ通信',
      ko: '편집부 특파 · 취리히 통신',
    },
    title: {
      zh: '从《黑书》到《红书》：新一代学者如何重读荣格的内在对话手稿',
      en: 'From The Black Books to Liber Novus: Re-reading Jung’s Private Notebooks',
      ja: '『黒の書』から『赤の書』へ：ユングの内的対話ノートを再読する',
      ko: '『검은 책』에서 『붉은 책』으로: 융의 내면 대화 수첩 다시 읽기',
    },
    deck: {
      zh: '多所欧洲研究机构联合开展跨语言编校，试图将荣格的积极想象练习还原为现代人可借鉴的情绪觉察方法。',
      en: 'European archival scholars are revisiting Jung’s private journals to clarify how active imagination parallels contemporary emotional literacy.',
      ja: '欧州の研究機関がユングの私的記録を横断的に検討し、積極的想像法を現代の自己観察技法として再評価しています。',
      ko: '유럽 연구진이 융의 개인 기록을 다각도로 재검토하며 적극적 상상 기법을 현대적 감정 인식 도구로 재조명하고 있습니다.',
    },
    body: {
      zh: [
        '过去十年间，随着《红书》与七卷本《黑书》的陆续公开，学界对卡尔·荣格的理解已不再停留在“原型词典”或性格类型测试的表层标签。',
        '与会研究者指出，荣格在 1913 年后展开的自我实验本质上是一种极度克制的现象学记录：他并未任由情绪泛滥，而是通过书写、绘画与追问，与焦虑和未知建立稳定边界。',
        '对当代读者而言，这些档案最珍贵的启发或许并非神秘主义色彩，而是一种态度——当内心出现混乱与不安时，允许自己放慢速度、具象化感受，而不是立刻用否定或压抑掩盖它。',
      ],
      en: [
        'Over the past decade, the publication of Liber Novus alongside the seven-volume Black Books has shifted serious scholarship well beyond surface summaries of personality types or archetype checklists.',
        'Archive researchers emphasize that Jung’s inner experiments after 1913 were surprisingly disciplined exercises in phenomenology. Rather than surrendering passively to distress, he wrote, drew, and questioned recurring images to maintain psychological grounding.',
        'For contemporary readers navigating acute stress, the enduring value lies less in mysticism than in stance: naming inner turbulence calmly and giving vague dread a visible form before reacting to it.',
      ],
      ja: [
        '『赤の書』および全7巻の『黒の書』の公刊以降、ユング研究は性格類型や元型の一覧表という表層的な理解を大きく越えて進んでいます。',
        '研究者らが指摘するのは、1913年以降のユングの内的実験が極めて規律正しい現象学的記録であった点です。不安に飲み込まれるのではなく、書き、描き、問い返すことで心の境界を保っていました。',
        '現代の読者にとって最も実践的な示唆は、混乱や不安を無理に否定せず、静かに言葉やイメージとして輪郭を与える姿勢にあると言えます。',
      ],
      ko: [
        '『붉은 책』과 7권으로 구성된 『검은 책』이 잇따라 공개되면서, 융 연구는 단순한 성격 유형이나 원형 사전의 차원을 넘어 깊이 있는 재해석 단계에 접어들었습니다.',
        '연구자들은 1913년 이후 융이 수행한 내면 실험이 철저히 절제된 현상학적 기록이었다는 점에 주목합니다. 그는 불안에 휩쓸리기보다 글쓰기와 그림으로 감정에 형태를 부여하며 중심을 지켰습니다.',
        '오늘날 독자에게 가장 큰 울림은 신비주의가 아니라 태도에 있습니다. 혼란이 찾아올 때 서둘러 억누르기보다 잠시 멈추어 감정의 윤곽을 차분히 바라보는 힘입니다.',
      ],
    },
    citations: {
      zh: [
        'Shamdasani, S. (ed.), The Black Books of C. G. Jung (1913–1932), Philemon Series.',
        'Jung, C. G., Liber Novus (The Red Book), W. W. Norton & Company.',
      ],
      en: [
        'Shamdasani, S. (ed.), The Black Books of C. G. Jung (1913–1932), Philemon Series.',
        'Jung, C. G., Liber Novus (The Red Book), W. W. Norton & Company.',
      ],
      ja: [
        'Shamdasani, S. (ed.), The Black Books of C. G. Jung (1913–1932).',
        'Jung, C. G., Liber Novus (The Red Book), W. W. Norton & Company.',
      ],
      ko: [
        'Shamdasani, S. (ed.), The Black Books of C. G. Jung (1913–1932).',
        'Jung, C. G., Liber Novus (The Red Book), W. W. Norton & Company.',
      ],
    },
  },
  {
    id: 'neuropsychoanalysis-freud-anxiety',
    issueNo: 'No. 13',
    category: 'clinical',
    date: '2026-12-03',
    readTimeMin: 5,
    author: {
      zh: '临床评论组 · 维也纳',
      en: 'Clinical Review · Vienna',
      ja: '臨床レビュー · ウィーン',
      ko: '임상 리뷰 · 빈',
    },
    title: {
      zh: '神经精神分析新视角：重审弗洛伊德“信号焦虑”与呼吸调节的关系',
      en: 'Neuropsychoanalysis Revisited: Freud’s Signal Anxiety and Autonomic Regulation',
      ja: '神経精神分析の新視点：フロイトの「信号不安」と自律神経調整',
      ko: '신경정신분석의 새 시각: 프로이트의 ‘신호 불안’과 자율신경 조절',
    },
    deck: {
      zh: '当现代神经科学谈论延长呼气与迷走神经制动时，研究者发现这与早期精神分析区分“警报”与“创伤”的洞见彼此呼应。',
      en: 'Modern autonomic breathing protocols complement Freud’s distinction between adaptive signal anxiety and overwhelming panic.',
      ja: '呼気を長くする現代の呼吸調整法は、適応的な「信号不安」と圧倒される不安を区別したフロイトの視点と響き合います。',
      ko: '날숨을 길게 하는 현대 호흡 조절법은 적응적 ‘신호 불안’과 압도적 공황을 구분한 프로이트의 통찰과 맞닿아 있습니다.',
    },
    body: {
      zh: [
        '弗洛伊德在 1926 年《抑制、症状与焦虑》中修正了早期观点，提出焦虑并不只是压抑的产物，更是一种自我用来提示潜在冲突的“信号”。',
        '当代临床研究结合呼吸生理学发现，急性焦虑和惊恐发作往往伴随着交感神经的过度警觉。此时仅靠理性辩论难以瞬间奏效，必须先借助缓慢呼气（如生理性叹息）降低生理唤醒度。',
        '唯有当心跳与呼吸重新回到可控区间，精神分析所强调的自由联想、自我反思与情绪整合才真正拥有落脚的空间。',
      ],
      en: [
        'In 1926, Freud revised his early theory to argue that anxiety is not merely a byproduct of repression—it often serves as a signal warning the ego of unresolved inner tension.',
        'Contemporary clinical teams emphasize that during acute panic surges, the sympathetic alarm system outruns verbal reasoning. Slowing the exhale first through structured breathing lowers physiological arousal.',
        'Once heart rate and breath steady, reflective dialogue—whether psychodynamic, Jungian, or cognitive—becomes far more accessible and sustainable.',
      ],
      ja: [
        'フロイトは1926年の論考で、不安を単なる抑圧の結果ではなく、自我が内的緊張を察知する「信号」として捉え直しました。',
        '現代の呼吸生理学では、急性不安やパニック時には交感神経が過剰に反応するため、まず長い呼気などで身体の覚醒度を下げる手順が重要視されます。',
        '呼吸と心拍が穏やかになって初めて、内省や対話による深い理解が現実的な支えとして機能するのです。',
      ],
      ko: [
        '프로이트는 1926년 불안을 단순한 억압의 부산물이 아니라 자아가 내적 긴장을 감지하는 ‘신호’로 재정의했습니다.',
        '현대 임상 연구는 급성 불안이나 공황 순간에는 교감신경이 지나치게 각성되어 언어적 설득만으로 진정되기 어렵다고 지적합니다. 먼저 긴 날숨으로 생리적 흥분을 낮춰야 합니다.',
        '심박과 호흡이 안정된 뒤에야 비로소 내적 성찰과 심리적 대화가 제 역할을 할 수 있습니다.',
      ],
    },
    citations: {
      zh: [
        'Freud, S. (1926). Inhibitions, Symptoms and Anxiety. Standard Edition, Vol. 20.',
        'Balban, M. Y. et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine.',
      ],
      en: [
        'Freud, S. (1926). Inhibitions, Symptoms and Anxiety. Standard Edition, Vol. 20.',
        'Balban, M. Y. et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine.',
      ],
      ja: [
        'Freud, S. (1926). Inhibitions, Symptoms and Anxiety.',
        'Balban, M. Y. et al. (2023). Cell Reports Medicine.',
      ],
      ko: [
        'Freud, S. (1926). Inhibitions, Symptoms and Anxiety.',
        'Balban, M. Y. et al. (2023). Cell Reports Medicine.',
      ],
    },
  },
  {
    id: 'east-asia-jung-dialogue',
    issueNo: 'No. 12',
    category: 'symposium',
    date: '2026-11-24',
    readTimeMin: 4,
    author: {
      zh: '东亚哲学对谈栏',
      en: 'East Asian Symposium Desk',
      ja: '東アジア思想対談欄',
      ko: '동아시아 사상 대담',
    },
    title: {
      zh: '中日韩分析心理学圆桌：东方留白美学与荣格“自性”观的共鸣',
      en: 'CN–JP–KR Roundtable: East Asian Aesthetics and Jung’s Concept of the Self',
      ja: '日中韓シンポジウム：東洋の「余白」とユングの自己観の共鳴',
      ko: '한·중·일 심포지엄: 동양의 여백 미학과 융의 ‘자기’ 개념',
    },
    deck: {
      zh: '来自上海、京都与首尔的心理学者共同讨论如何在高度加速的都市生活中，保留容纳矛盾与静默的心理空间。',
      en: 'Clinicians from Shanghai, Kyoto, and Seoul reflect on creating quiet psychological margin amid high-velocity urban life.',
      ja: '上海・京都・ソウルの臨床家が、過密な都市生活の中で矛盾や沈黙を受け入れる心の余白を語り合いました。',
      ko: '상하이·교토·서울의 임상가들이 빠르게 흘러가는 도시 생활 속에서 침묵과 모순을 품는 심리적 여백에 관해 논의했습니다.',
    },
    body: {
      zh: [
        '圆桌学者指出，现代人的焦虑常源于“时刻必须高效、清晰、无错”的隐性要求，这种状态与荣格所警示的“单向度意识膨胀”如出一辙。',
        '无论是中国水墨中的留白、日本庭园中的间（Ma），还是韩国白瓷的节制线条，都提示我们在自我与世界之间保留一段不急于填满的呼吸距离。',
      ],
      en: [
        'Panelists observed that urban anxiety frequently stems from an unspoken mandate to remain continuously optimized and decisive—echoing Jung’s warning about one-sided conscious control.',
        'From Chinese ink-wash negative space to Japanese Ma and Joseon porcelain restraint, regional traditions remind us to leave unhurried breathing room between stimulus and reaction.',
      ],
      ja: [
        'パネリストは、現代の不安の多くが「常に効率的で明確であるべき」という無言の圧力から生じており、これはユングが戒めた意識の一面的肥大に通じると述べました。',
        '水墨画の余白や日本の「間」、朝鮮白磁の静けさは、刺激と反応のあいだに穏やかな距離を保つ知恵を示しています。',
      ],
      ko: [
        '참석자들은 현대의 불안이 끊임없이 효율적이고 완벽해야 한다는 압박에서 비롯되며, 이는 융이 경고한 일면적 의식 팽창과 맞닿아 있다고 짚었습니다.',
        '수묵화의 여백, 일본의 ‘마(間)’, 조선 백자의 절제된 선은 자극과 반응 사이에 여유로운 숨결의 거리를 남기는 지혜를 전합니다.',
      ],
    },
    citations: {
      zh: ['Jung, C. G., Memories, Dreams, Reflections — Late Reflections on East and West.'],
      en: ['Jung, C. G., Memories, Dreams, Reflections — Late Reflections on East and West.'],
      ja: ['Jung, C. G., Memories, Dreams, Reflections.'],
      ko: ['Jung, C. G., Memories, Dreams, Reflections.'],
    },
  },
  {
    id: 'shadow-work-everyday-essay',
    issueNo: 'No. 11',
    category: 'essay',
    date: '2026-11-11',
    readTimeMin: 5,
    author: {
      zh: '特约撰稿 · 周砚',
      en: 'Essay · Yan Zhou',
      ja: '寄稿 · 周硯',
      ko: '기고 · 주연',
    },
    title: {
      zh: '为何我们总在深夜回想白天说过的话？从“阴影投射”看日常内耗',
      en: 'Why We Replay Conversations at Night: Shadow Projection and Everyday Friction',
      ja: '夜になると昼の言葉を反芻する理由：シャドウ投影から見る心の消耗',
      ko: '밤마다 낮의 대화를 되새기는 이유: 그림자 투사로 본 일상의 소모',
    },
    deck: {
      zh: '过度自责未必只是道德敏感，往往也藏着未被承认的疲惫、愤怒与渴望被理解的需求。',
      en: 'Persistent rumination is rarely pure perfectionism; it often signals unacknowledged fatigue, boundaries, and tenderness.',
      ja: '過度な自責の裏には、まだ認められていない疲労や怒り、理解されたい願いが潜んでいることがあります。',
      ko: '과도한 자책 뒤에는 아직 인정받지 못한 피로와 분노, 이해받고 싶은 마음이 숨어 있는 경우가 많습니다.',
    },
    body: {
      zh: [
        '在安静的夜晚，白天的社交面具（Persona）终于松动，那些被匆忙压下的不适、委屈或微小的嫉妒便会趁机浮出水面。',
        '荣格强调，整合阴影并不意味着放纵情绪，而是诚实承认自己也有脆弱、局限与不想讨好他人的时刻。',
        '下次陷入反刍时，不妨轻轻合上反思的审判庭，问自己一句：“今天我究竟在哪里太用力了？”',
      ],
      en: [
        'At night, when the daytime persona loosens, feelings pushed aside during busy hours quietly return for attention.',
        'Shadow integration does not ask for perfection or indulgence; it invites honest recognition of human limits, irritation, and exhaustion.',
        'When replay loops start tonight, try setting down the inner courtroom and asking simply: “Where did I force myself too hard today?”',
      ],
      ja: [
        '静かな夜、昼間にまとっていたペルソナが緩むと、忙しさの中で脇に置いた疲れや違和感が静かに浮かび上がります。',
        'シャドウの統合とは感情を野放しにすることではなく、自分の限界や弱さもまた人間の一部であると誠実に認めることです。',
        '思考が堂々巡りしたら、自分を裁く法廷をいったん閉じ、「今日、どこで無理をしすぎたのだろう」と尋ねてみてください。',
      ],
      ko: [
        '고요한 밤 낮 동안 쓰고 있던 페르소나가 느슨해지면, 분주함 속에 밀어 두었던 피로와 서운함이 조용히 떠오릅니다.',
        '그림자 통합은 감정을 무작정 방치하는 것이 아니라, 나에게도 한계와 약함이 있음을 정직하게 받아들이는 과정입니다.',
        '반추가 시작될 때 내면의 재판정을 잠시 닫고 이렇게 물어보세요. “오늘 나는 어디에서 너무 애를 썼을까?”',
      ],
    },
    citations: {
      zh: ['Jung, C. G. (1951). Aion: Researches into the Phenomenology of the Self.'],
      en: ['Jung, C. G. (1951). Aion: Researches into the Phenomenology of the Self.'],
      ja: ['Jung, C. G. (1951). Aion.'],
      ko: ['Jung, C. G. (1951). Aion.'],
    },
  },
];
