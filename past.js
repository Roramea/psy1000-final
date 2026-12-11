/* PSY1000 · 过往 Quiz 题库（2026-12-11 用户提供，70 题）
 * 原题来自 Canvas 随堂 quiz；此处补中英对照、正确答案、原因与课程依据。
 * 归入对应章节；clinical 为新增章节（异常心理与治疗）。
 */
(function () {
  "use strict";

  window.CHAPTERS.push({
    id: "clinical",
    en: "Abnormal Psychology & Therapy",
    zh: "异常心理与治疗"
  });

  var P = [

    /* ========== 过往 Quiz 1 · 异常心理与治疗 ========== */
    {
      id: "past-clinical-1", ch: "clinical", past: true,
      en: "What does DSM refer to?",
      zh: "DSM 指的是什么？",
      o: ["A book about diagnosing mental disorders", "A theory about treatment of depression and schizophrenia", "A licensing board for clinical psychologists", "An association of psychiatrists and mental hospitals"],
      oz: ["一本关于精神障碍诊断的书", "一套关于抑郁与精神分裂症治疗的理论", "临床心理学家的执照管理机构", "精神科医生与精神病院的协会"],
      a: 0,
      why: "DSM = Diagnostic and Statistical Manual of Mental Disorders，由美国精神医学学会（APA）出版，是精神障碍的诊断与分类手册。它不是治疗理论、执照机构或行业协会。",
      src: "依据：课程教材 Abnormal Psychology 章节；DSM-5-TR（APA, 2022）对 DSM 的定位。"
    },
    {
      id: "past-clinical-2", ch: "clinical", past: true,
      en: "Which of these is strongly associated with panic disorder?",
      zh: "下列哪项与惊恐障碍（panic disorder）强相关？",
      o: ["Déjà vu experiences", "Hyperventilation", "Restless leg syndrome", "Food cravings"],
      oz: ["似曾相识体验", "过度换气", "不宁腿综合征", "食物渴求"],
      a: 1,
      why: "Panic disorder 的核心是反复、不可预期的惊恐发作，伴随强烈交感神经唤醒；hyperventilation（过度换气）是最典型的生理表现之一。Déjà vu、不宁腿、食物渴求都不是核心症状。",
      src: "依据：课程教材 Abnormal Psychology 章节；DSM-5-TR 惊恐障碍诊断标准。"
    },
    {
      id: "past-clinical-3", ch: "clinical", past: true,
      en: "What is unusual about the memory of obsessive-compulsive checkers?",
      zh: "强迫性检查者的记忆有什么不寻常之处？",
      o: ["Their episodic memories are especially strong", "Their long-term memories consolidate more slowly than normal", "They distrust their memory", "They tend to forget their procedural memories"],
      oz: ["他们的情景记忆特别强", "他们的长时记忆巩固比常人慢", "他们不信任自己的记忆", "他们容易忘记程序性记忆"],
      a: 2,
      why: "强迫检查者往往不信任自己的记忆，反复检查（门锁、炉灶）以降低不确定感；他们的记忆能力本身不一定差，问题在对自己记忆的信心与元认知。",
      src: "依据：课程教材 Abnormal Psychology 章节；OCD checking 与 memory confidence 研究。"
    },
    {
      id: "past-clinical-4", ch: "clinical", past: true,
      en: "Which idea is central to the biopsychosocial model of mental illness?",
      zh: "生物心理社会模型（biopsychosocial model）的核心观点是什么？",
      o: ["Any disorder results from a combination of influences", "Biological factors cause disorders, but psychological and social factors cure them", "Biological causes are the most important, and social causes are the least important", "Three types of disorder occur, differing from one another in their causes"],
      oz: ["任何障碍都是多种影响共同作用的结果", "生物因素致病，心理与社会因素治病", "生物原因最重要，社会原因最不重要", "存在三种障碍，病因各不相同"],
      a: 0,
      why: "Biopsychosocial model 认为任何精神障碍都由 biological、psychological、social 三类因素共同作用产生，不能还原为单一原因。",
      src: "依据：课程教材 Abnormal Psychology 章节；Engel (1977) biopsychosocial model。"
    },
    {
      id: "past-clinical-5", ch: "clinical", past: true,
      en: "What is a repetitive, almost irresistible action?",
      zh: "什么是重复、几乎无法抗拒的「行为」？",
      o: ["A delusion", "A paranoia", "A compulsion", "An obsession"],
      oz: ["妄想", "偏执", "强迫行为", "强迫观念"],
      a: 2,
      why: "Compulsion（强迫行为）= 重复、几乎无法抗拒的行为，如反复洗手、检查；obsession（强迫观念）是反复出现的想法、冲动或意象。",
      src: "依据：课程教材 Abnormal Psychology 章节；DSM-5-TR 强迫症定义。"
    },
    {
      id: "past-clinical-6", ch: "clinical", past: true,
      en: "Exposure therapy is an example of which general process?",
      zh: "暴露疗法属于哪种一般心理过程？",
      o: ["Self-actualization", "Learning", "Conformity", "Unconsciousness"],
      oz: ["自我实现", "学习", "从众", "无意识"],
      a: 1,
      why: "暴露疗法让来访者在安全条件下反复接触恐惧刺激，通过 extinction（消退）与抑制性学习削弱恐惧反应，本质是学习过程。",
      src: "依据：课件《Learning》Slide 6（extinction）；课程教材 Treatment 章节。"
    },
    {
      id: "past-clinical-7", ch: "clinical", past: true,
      en: "What is currently the most successful therapy for obsessive-compulsive disorder?",
      zh: "目前治疗强迫症最成功的疗法是什么？",
      o: ["Lithium or anticonvulsant drugs", "Stimulant drugs such as Ritalin", "Exposure therapy with response prevention", "Long-term psychoanalysis"],
      oz: ["锂盐或抗惊厥药", "利他林等兴奋剂", "暴露与反应阻止疗法", "长期精神分析"],
      a: 2,
      why: "OCD 的一线心理治疗是 exposure and response prevention（ERP，暴露与反应阻止）：暴露于触发线索，同时阻止强迫行为。药物常用 SSRI，不是锂盐、抗惊厥药或兴奋剂。",
      src: "依据：课程教材 Treatment 章节；APA 强迫症治疗指南（ERP 为一线）。"
    },
    {
      id: "past-clinical-8", ch: "clinical", past: true,
      en: "Exposure therapy for a phobia of snakes would begin with which instruction?",
      zh: "针对蛇恐惧的暴露疗法，最开始会给出哪条指令？",
      o: ["Briefly look at this picture of a snake", "Let's see how long you can go without thinking about a snake", "Tell me about your childhood experiences with a snake", "Tell me about any dreams you remember about snakes"],
      oz: ["短暂看一下这张蛇的图片", "看看你能坚持多久不想蛇", "说说你童年与蛇有关的经历", "说说你记得的与蛇有关的梦"],
      a: 0,
      why: "分级暴露从恐惧等级最低的项目开始；对蛇恐惧最先做的是短暂看蛇的图片，而不是谈童年、谈梦或禁止想蛇。",
      src: "依据：课程教材 Treatment 章节；暴露疗法中的 fear hierarchy（恐惧等级表）。"
    },
    {
      id: "past-clinical-9", ch: "clinical", past: true,
      en: "How does phobia differ from panic disorder?",
      zh: "恐惧症（phobia）与惊恐障碍（panic disorder）的区别是什么？",
      o: ["The reaction associated with phobia occurs more briefly", "A specific event or object triggers a phobic reaction", "Phobia produces more severe changes in the body", "Phobia occurs in adulthood, whereas panic disorder occurs in childhood"],
      oz: ["恐惧症的反应持续时间更短", "特定事件或物体触发恐惧反应", "恐惧症引起更严重的身体变化", "恐惧症只发生在成年，惊恐障碍只发生在童年"],
      a: 1,
      why: "Phobia 由特定对象/情境触发，恐惧是局部的、可预期的；panic disorder 的惊恐发作往往不可预期，不依赖特定刺激。",
      src: "依据：课程教材 Abnormal Psychology 章节；DSM-5-TR 特定恐惧症与惊恐障碍的区分。"
    },
    {
      id: "past-clinical-10", ch: "clinical", past: true,
      en: "Other things being equal, what type of object is most likely to be the target of a phobia?",
      zh: "其他条件相同时，哪类对象最可能成为恐惧症的目标？",
      o: ["Something you encounter frequently", "Something with bright colors", "Something uncontrollable", "Something relatively recent in human experience"],
      oz: ["你经常遇到的东西", "颜色鲜艳的东西", "不可控的东西", "人类经验中较新出现的东西"],
      a: 2,
      why: "在其他条件相同的情况下，人更容易对不可控、不可预测的事物形成恐惧；准备性（preparedness）也使进化上危险的刺激更易成为恐惧对象，而「人类经验中较新」反而更不容易。",
      src: "依据：课程教材 Abnormal Psychology 章节；恐惧习得中的 controllability/predictability 与 preparedness。"
    },

    /* ========== 过往 Quiz 2 · 压力与情绪 ========== */
    {
      id: "past-emotion-1", ch: "emotion", past: true,
      en: "Why is problem-focused coping an effective way to deal with stress?",
      zh: "为什么问题聚焦应对（problem-focused coping）能有效处理压力？",
      o: ["Thinking about the problem increases heart rate and breathing rate.", "Thinking about the problem makes it seem less threatening.", "Thinking about the problem is a good distraction.", "Thinking you have control is calming, even if you don't."],
      oz: ["思考问题会提高心率与呼吸率", "思考问题会让它显得没那么有威胁", "思考问题是一种好的分心", "认为自己有控制感就会平静，即使实际并没有"],
      a: 3,
      why: "问题聚焦应对通过采取行动改变压力源，增强「我能控制」的知觉；知觉到的控制本身能降低应激反应，即使实际控制有限。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 17（coping）；Lazarus & Folkman 应对理论。"
    },
    {
      id: "past-emotion-2", ch: "emotion", past: true,
      en: "How did Hans Selye define stress?",
      zh: "汉斯·塞利（Hans Selye）如何定义压力？",
      o: ["The result from facing lifelong difficulties such as poverty", "The way the body reacts to any demand made upon it", "Mental fatigue caused by dealing with unrealistic expectations", "Events that lead to unpleasant emotions such as fear and sadness"],
      oz: ["面对贫困等终身困难的结果", "身体对任何加在它身上的要求的反应方式", "处理不切实际期望造成的心理疲劳", "导致恐惧、悲伤等不愉快情绪的事件"],
      a: 1,
      why: "Selye 把 stress 定义为身体对任何要求的非特异性反应（nonspecific response），不论事件愉快与否。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 12。"
    },
    {
      id: "past-emotion-3", ch: "emotion", past: true,
      en: "When psychologists list six basic emotions, which of these is one of those six?",
      zh: "心理学家列出六种基本情绪时，下列哪项属于其中？",
      o: ["Surprise", "Gratitude", "Embarrassment", "Nostalgia"],
      oz: ["惊讶", "感激", "尴尬", "怀旧"],
      a: 0,
      why: "课程列的六种基本情绪是 happiness, sadness, anger, fear, disgust, surprise；gratitude、embarrassment、nostalgia 不在其中。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 5。"
    },
    {
      id: "past-emotion-4", ch: "emotion", past: true,
      en: "Most psychologists define emotion as a combination of which of these elements?",
      zh: "多数心理学家把情绪定义为下列哪些元素的组合？",
      o: ["Cognitions, physiology, feelings, and actions", "Person, object, perception, transaction", "Mind, brain, body, culture", "Beliefs, knowledge, thoughts, intentions"],
      oz: ["认知、生理、感受与行动", "人、对象、知觉、交易", "心灵、大脑、身体、文化", "信念、知识、想法、意图"],
      a: 0,
      why: "多数定义把情绪看作 cognitions、physiology、feelings、actions 的组合：评价、身体唤醒、主观感受与行为倾向。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 2–4。"
    },
    {
      id: "past-emotion-5", ch: "emotion", past: true,
      en: "Which term refers to an ability to handle difficult situations with a minimum of distress?",
      zh: "哪个术语指以最小痛苦处理困难情境的能力？",
      o: ["Type A personality", "Inoculation", "Subjective well-being", "Resilience"],
      oz: ["A 型人格", "接种（心理免疫）", "主观幸福感", "心理韧性"],
      a: 3,
      why: "Resilience（心理韧性）= 以最小痛苦处理困难情境的能力；subjective well-being 是对生活的自我评价。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 16。"
    },
    {
      id: "past-emotion-6", ch: "emotion", past: true,
      en: "Emotional intelligence refers to which of the following?",
      zh: "情绪智力（emotional intelligence）指的是什么？",
      o: ["The decisions that people make when they feel intense emotions", "The total range of emotions that a person feels during the course of a day", "Remembering the research results about emotion", "The ability to perceive and understand other people's emotions"],
      oz: ["人在强烈情绪下做出的决定", "一个人一天中感受到的情绪总量", "记住关于情绪的研究结果", "感知与理解他人情绪的能力"],
      a: 3,
      why: "Emotional intelligence = 感知、理解、想象情绪，并把情绪信息用于决策；不只是自己一天的情绪范围。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 6。"
    },
    {
      id: "past-emotion-7", ch: "emotion", past: true,
      en: "What assumption is the basis for the polygraph test?",
      zh: "测谎仪（polygraph）基于什么假设？",
      o: ["When people lie, they shift their posture.", "When people lie, they fidget their hands and look away.", "When people lie, they increase their heart rate and breathing rate.", "When people lie, they shift activity from the left hemisphere to the right hemisphere."],
      oz: ["说谎时姿势会改变", "说谎时手会乱动、眼神躲开", "说谎时心率与呼吸率会上升", "说谎时活动从左半球转到右半球"],
      a: 2,
      why: "Polygraph 假设说谎伴随交感神经唤醒，因而心率、呼吸率、血压、皮肤电导上升；它测的是唤醒，不是「谎言本身」。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 9。"
    },
    {
      id: "past-emotion-8", ch: "emotion", past: true,
      en: "What is another name for the sympathetic nervous system?",
      zh: "交感神经系统（sympathetic nervous system）的另一个名字是什么？",
      o: ["The use it or lose it system", "The love and honor system", "The central nervous system", "The fight or flight system"],
      oz: ["用进废退系统", "爱与荣誉系统", "中枢神经系统", "战斗或逃跑系统"],
      a: 3,
      why: "Sympathetic nervous system 负责 fight-or-flight（战斗或逃跑）反应；parasympathetic 负责休息与消化。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 2；《Biological Psychology》Slide 14。"
    },
    {
      id: "past-emotion-9", ch: "emotion", past: true,
      en: "Which of the following describes the James-Lange theory?",
      zh: "下列哪项描述了詹姆斯—兰格理论？",
      o: ["You feel an emotion when you perceive certain changes in your body.", "An emotional feeling causes changes in certain body activities.", "Emotions vary along two dimensions, valence and intensity.", "Emotional experiences are based on six basic emotions."],
      oz: ["当你察觉到身体的某些变化时，你就感受到情绪", "情绪感受引起身体活动的变化", "情绪沿效价与强度两个维度变化", "情绪体验基于六种基本情绪"],
      a: 0,
      why: "James-Lange：先有身体变化，对 bodily changes 的知觉产生情绪感受；「情绪先引起身体变化」是相反方向。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 4。"
    },
    {
      id: "past-emotion-10", ch: "emotion", past: true,
      en: "Of the following, what would a health psychologist be UNLIKELY to study?",
      zh: "下列哪项最不可能是健康心理学家（health psychologist）研究的？",
      o: ["The best type of psychotherapy for treating depression", "How to get people to follow their physician's advice", "Behaviors such as smoking and overeating that influence health", "The behavioral strategies that reduce pain"],
      oz: ["治疗抑郁的最佳心理疗法", "如何让人们遵从医嘱", "吸烟、暴食等影响健康的行为", "减轻疼痛的行为策略"],
      a: 0,
      why: "Health psychology 研究行为、生活方式、依从性、疼痛管理等与健康相关的因素；「哪种心理治疗治抑郁」属于 clinical psychology。",
      src: "依据：课程教材 Health Psychology 章节；课件《Emotions, Stress, and Health》Slide 11–17。"
    },

    /* ========== 过往 Quiz 3 · 动机 ========== */
    {
      id: "past-motivation-1", ch: "motivation", past: true,
      en: "According to the drive theory of motivation, what is motivation?",
      zh: "按动机的驱力理论（drive theory），动机是什么？",
      o: ["A tendency to maintain biological conditions close to their optimum level", "An irritation that energizes behavior to remove the irritation", "An attempt to prepare for future needs.", "A stimulus that pulls the individual toward an action"],
      oz: ["把生理状态维持在最佳水平附近的倾向", "一种不适感，它给行为供能以消除这种不适", "为未来需要做准备的尝试", "把个体拉向某个行动的外部刺激"],
      a: 1,
      why: "Drive theory：生理需要造成一种紧张/不适（drive），驱动行为以消除它，恢复稳态；「外部刺激拉动」是 incentive theory。",
      src: "依据：课件《Motivated Behavior》Slide 3。"
    },
    {
      id: "past-motivation-2", ch: "motivation", past: true,
      en: "If your close relatives are happy in their jobs, you probably are too, even though you have a different job. What conclusion do psychologists draw?",
      zh: "如果你的近亲对工作满意，即使你做的是不同工作，你也很可能满意。心理学家由此得出什么结论？",
      o: ["Your job satisfaction influences your temperament or disposition.", "Your temperament or disposition influences your job satisfaction.", "Your job satisfaction influences your job performance.", "Your job performance influences your job satisfaction."],
      oz: ["工作满意度影响你的气质或倾向", "你的气质或倾向影响工作满意度", "工作满意度影响工作绩效", "工作绩效影响工作满意度"],
      a: 1,
      why: "亲属即使岗位不同也满意，提示共同的 temperament/disposition（气质/倾向）影响 job satisfaction，而不是岗位本身。",
      src: "依据：课件《Motivated Behavior》Slide 9。"
    },
    {
      id: "past-motivation-3", ch: "motivation", past: true,
      en: "What is gender identity?",
      zh: "什么是性别认同（gender identity）？",
      o: ["Whether someone is male or female, according to the chromosomes", "Whether someone is male or female, according to the external anatomy", "Whether someone regards himself or herself as male or female", "Whether someone responds mostly to male or female sexual partners"],
      oz: ["按染色体判断一个人是男是女", "按外生殖器判断一个人是男是女", "一个人把自己视为男性还是女性", "一个人主要对男性还是女性伴侣产生性反应"],
      a: 2,
      why: "Gender identity = 自我认同为男性或女性；染色体、外生殖器是 sex 的生物学指标，性取向是吸引对象。",
      src: "依据：课件《Motivated Behavior》Slide 23–24；课程教材 Gender 章节。"
    },
    {
      id: "past-motivation-4", ch: "motivation", past: true,
      en: "How can someone become infected with AIDS?",
      zh: "一个人可能怎样感染艾滋病（AIDS）？",
      o: ["Any contact with the skin of an infected person can spread the virus.", "Contact with an infected person spreads the virus only if the contact lasts hours.", "Even breathing the same air as an infected person can spread the virus.", "The virus spreads to another person only if it enters that person's bloodstream."],
      oz: ["与感染者皮肤的任何接触都能传播病毒", "与感染者接触数小时才会传播", "与感染者呼吸同一空气就会传播", "病毒只有进入另一个人的血液才会传播"],
      a: 3,
      why: "HIV 只有进入血液才传播：性接触、共用针具、输血等；日常皮肤接触、共处一室、同呼吸不会传播。",
      src: "依据：课件《Motivated Behavior》Slide 21。"
    },
    {
      id: "past-motivation-5", ch: "motivation", past: true,
      en: "A professor let students set their own deadlines for three papers. Which students wrote the best papers?",
      zh: "教授让学生自己设定三篇论文的截止日期。哪组学生写出的论文最好？",
      o: ["Those who spaced out their deadlines equally", "Those who set all their deadlines near the middle of the semester", "Those who turned in their papers ahead of the deadlines", "Those who allowed themselves the whole semester to complete their papers"],
      oz: ["把三个截止日期均匀分散的学生", "把截止日期都设在学期中段的学生", "提前交论文的学生", "给自己整个学期完成论文的学生"],
      a: 0,
      why: "让学生自定三个论文截止日期的研究发现：把截止日期均匀分散的学生论文质量最好；全挤在学期中或全留到最后都更差。",
      src: "依据：课件《Motivated Behavior》Slide 6（deadlines）；Ariely & Wertenbroch (2002) 截止日期研究。"
    },
    {
      id: "past-motivation-6", ch: "motivation", past: true,
      en: "Drive theories and incentive theories differ in their responses to which of these questions?",
      zh: "驱力理论与诱因理论在哪个问题上意见不同？",
      o: ["How much of motivation depends on heredity, and how much depends on environment?", "Does the strength of motivation differ from one time to another?", "Does the strength of motivation differ from one person to another?", "Does motivation come from within the individual, or is it a pull from outside?"],
      oz: ["动机多少来自遗传、多少来自环境？", "动机强度会随时间变化吗？", "动机强度会因人而异吗？", "动机来自个体内部，还是来自外部的拉力？"],
      a: 3,
      why: "Drive theory 把动机看作个体内部张力；incentive theory 看作外部刺激的拉力。两者争论的是「动机来自内还是外」。",
      src: "依据：课件《Motivated Behavior》Slide 3–4。"
    },
    {
      id: "past-motivation-7", ch: "motivation", past: true,
      en: "What is the best way to resist a temptation?",
      zh: "抵抗诱惑最好的方法是什么？",
      o: ["Think about people similar to you who failed to resist the temptation.", "Expose yourself to the temptation shortly after resisting some other temptation.", "Practice resisting other types of temptation.", "Try to avoid the tempting situation."],
      oz: ["想想和你相似但没抵抗住诱惑的人", "在抵抗了别的诱惑后马上接触这个诱惑", "练习抵抗其他类型的诱惑", "尽量避开有诱惑的情境"],
      a: 3,
      why: "最有效的是提前避开诱惑情境（stimulus control）；只靠意志力硬扛效果较差。",
      src: "依据：课件《Motivated Behavior》Slide 6（overcoming procrastination）；自我控制研究。"
    },
    {
      id: "past-motivation-8", ch: "motivation", past: true,
      en: "What do people with anorexia nervosa fear?",
      zh: "神经性厌食症（anorexia nervosa）患者害怕什么？",
      o: ["Physical activity", "Social interactions", "Gaining weight", "The smell of food"],
      oz: ["身体活动", "社交互动", "体重增加", "食物的气味"],
      a: 2,
      why: "Anorexia nervosa 的核心恐惧是 gaining weight（体重增加），即使已经过轻仍害怕发胖。",
      src: "依据：课件《Motivated Behavior》Slide 17。"
    },
    {
      id: "past-motivation-9", ch: "motivation", past: true,
      en: "Which hormone do fat cells release to decrease appetite?",
      zh: "脂肪细胞释放哪种激素来降低食欲？",
      o: ["Ghrelin", "Leptin", "Epinephrine", "Glucagon"],
      oz: ["胃饥饿素", "瘦素", "肾上腺素", "胰高血糖素"],
      a: 1,
      why: "Leptin 由脂肪细胞按脂肪量释放，向大脑传递长期能量储备信号，降低食欲；ghrelin 是胃部分泌的促食欲激素。",
      src: "依据：课件《Motivated Behavior》Slide 12。"
    },
    {
      id: "past-motivation-10", ch: "motivation", past: true,
      en: "In Maslow's hierarchy of needs, which is the lowest need?",
      zh: "在马斯洛需要层次中，最低层的是哪种需要？",
      o: ["Self-esteem", "Self-fulfillment", "Physiological needs", "Social interaction"],
      oz: ["自尊", "自我实现", "生理需要", "社会交往"],
      a: 2,
      why: "Maslow 层次从低到高：physiological → safety → belonging/social → esteem → self-actualization；最低是生理需要。",
      src: "依据：课程教材 Motivation 章节；Maslow (1943) 需要层次理论。"
    },

    /* ========== 过往 Quiz 4 · 智力 ========== */
    {
      id: "past-intelligence-1", ch: "intelligence", past: true,
      en: "Why do psychologists revise and reword IQ tests every few years?",
      zh: "心理学家为什么每隔几年修订、改写 IQ 测验？",
      o: ["To prevent the copyright of the test from expiring", "To make the test as brief as possible", "To keep the difficulty level about the same", "To keep most scores close to the mean"],
      oz: ["防止测验版权过期", "让测验尽可能短", "把难度维持在大致相同的水平", "让多数分数接近平均数"],
      a: 2,
      why: "IQ 分数会随世代上升（Flynn effect），题目会变容易；定期修订/重设常模是为了把难度和平均分维持在原有水平（mean 100）。",
      src: "依据：课件《Intelligence》Slide 10–12。"
    },
    {
      id: "past-intelligence-2", ch: "intelligence", past: true,
      en: "What does \"stereotype threat\" mean?",
      zh: "「刻板印象威胁」是什么意思？",
      o: ["Impaired performance because of poverty, poor health, or poor nutrition", "Impaired performance because a test is biased against someone's group", "Impaired performance because of worry about supporting an unfavorable stereotype", "Impaired performance because of fear of doing better than other group members"],
      oz: ["因贫困、健康差或营养差导致表现受损", "因测验对某人群体有偏导致表现受损", "因担心印证不利刻板印象导致表现受损", "因害怕比同群体其他人表现好导致表现受损"],
      a: 2,
      why: "Stereotype threat：担心自己的表现会印证本群体的负面刻板印象，这种焦虑占用工作记忆，反而降低表现。",
      src: "依据：课件《Intelligence》Slide 15。"
    },
    {
      id: "past-intelligence-3", ch: "intelligence", past: true,
      en: "What does Howard Gardner's theory of multiple intelligences claim?",
      zh: "霍华德·加德纳的多元智能理论主张什么？",
      o: ["We have many types of intelligence that are closely related.", "The same genes that promote one type of intelligence promote them all.", "Any task requires us to use all parts of the brain equally.", "We have many types of intelligence that are independent."],
      oz: ["我们有许多种彼此密切相关的智力", "促进一种智力的基因也促进所有智力", "任何任务都同等使用大脑所有部分", "我们有许多种彼此独立的智力"],
      a: 3,
      why: "Gardner 的 multiple intelligences 主张多种相对独立的智力（语言、逻辑数学、音乐、空间、身体动觉、人际、内省等），不是单一 g。",
      src: "依据：课程教材 Intelligence 章节；Gardner (1983) Frames of Mind。"
    },
    {
      id: "past-intelligence-4", ch: "intelligence", past: true,
      en: "What is the main thing that IQ tests try to predict?",
      zh: "IQ 测验最主要想预测什么？",
      o: ["Performance in school", "Social and emotional adjustment", "Levels of brain activity", "Mental health"],
      oz: ["学校中的表现", "社会与情绪适应", "大脑活动水平", "心理健康"],
      a: 0,
      why: "IQ 测验最主要的效标是 school performance（学业表现），与成绩的相关最高；它也预测部分职业与健康结果，但核心是学业。",
      src: "依据：课件《Intelligence》Slide 6–14。"
    },
    {
      id: "past-intelligence-5", ch: "intelligence", past: true,
      en: "What is the highest possible reliability of a test?",
      zh: "测验可能达到的最高信度是多少？",
      o: ["1", "Infinity", "0", "100"],
      oz: ["1", "无穷大", "0", "100"],
      a: 0,
      why: "信度用相关系数表示，范围 0–1，最高为 1；1 表示完全没有测量误差。",
      src: "依据：课件《Intelligence》Slide 13。"
    },
    {
      id: "past-intelligence-6", ch: "intelligence", past: true,
      en: "What do achievement tests and aptitude tests try to measure?",
      zh: "成就测验与能力倾向测验分别想测量什么？",
      o: ["Achievement tests: academic knowledge. Aptitude tests: practical knowledge.", "Achievement tests: crystallized intelligence. Aptitude tests: fluid intelligence.", "Achievement tests: practical knowledge. Aptitude tests: academic knowledge.", "Achievement tests: fluid intelligence. Aptitude tests: crystallized intelligence."],
      oz: ["成就测验：学术知识。能力倾向测验：实用知识", "成就测验：晶体智力。能力倾向测验：流体智力", "成就测验：实用知识。能力倾向测验：学术知识", "成就测验：流体智力。能力倾向测验：晶体智力"],
      a: 1,
      why: "Achievement tests 测已获得的知识 = crystallized intelligence；aptitude tests 测学习新东西的潜力 = fluid intelligence。",
      src: "依据：课件《Intelligence》Slide 5–6。"
    },
    {
      id: "past-intelligence-7", ch: "intelligence", past: true,
      en: "Fluid intelligence refers to what?",
      zh: "流体智力（fluid intelligence）指什么？",
      o: ["The tendency for IQ scores to increase from one generation to the next", "Expertise in a field that one has studied or practiced", "Abilities that increase and decrease from time to time", "Reasoning and solving new problems"],
      oz: ["IQ 分数逐代上升的趋势", "在某一领域学习或练习出的专长", "会随时增减的能力", "推理与解决新问题"],
      a: 3,
      why: "Fluid intelligence = 推理、使用信息、解决新问题的能力；crystallized 是积累的知识与技能。",
      src: "依据：课件《Intelligence》Slide 5。"
    },
    {
      id: "past-intelligence-8", ch: "intelligence", past: true,
      en: "Most studies of heritability of human intelligence are based on what type of evidence?",
      zh: "多数关于人类智力遗传率的研究基于哪类证据？",
      o: ["Changes from one generation to the next", "Twins and adopted children", "Comparisons among cultures", "The correlation between IQ scores and brain volume"],
      oz: ["世代之间的变化", "双生子与收养儿童", "不同文化之间的比较", "IQ 分数与脑容量的相关"],
      a: 1,
      why: "行为遗传学估计 heritability 主要靠 twins（同卵/异卵）与 adopted children（收养）设计，分离遗传与环境。",
      src: "依据：课程教材 Intelligence 章节；行为遗传学双生子/收养研究。"
    },
    {
      id: "past-intelligence-9", ch: "intelligence", past: true,
      en: "If a test has been standardized, which of these is true?",
      zh: "如果一个测验已经标准化，下列哪项成立？",
      o: ["Rules have been established for interpreting scores on the test.", "People's scores on the test are consistent from one test session to another.", "Researchers have included an equal mix of easy, intermediate, and difficult items.", "Scores on the test correlate significantly with performance on an important task."],
      oz: ["已经建立了测验分数的解释规则", "人们两次测验的分数一致", "研究者加入了等量的易、中、难题目", "测验分数与某项重要任务表现显著相关"],
      a: 0,
      why: "Standardization 的核心是建立统一的施测、评分与解释规则（以及常模），使分数可比较；它不保证重测一致（那是 reliability）。",
      src: "依据：课件《Intelligence》Slide 10。"
    },
    {
      id: "past-intelligence-10", ch: "intelligence", past: true,
      en: "Which of the following is a measure of the repeatability of test scores?",
      zh: "下列哪项是测验分数可重复性的指标？",
      o: ["Validity", "Standardization", "Reliability", "Standard deviation"],
      oz: ["效度", "标准化", "信度", "标准差"],
      a: 2,
      why: "Reliability = 测验分数的可重复性/一致性；validity 是测到目标构念的程度。",
      src: "依据：课件《Intelligence》Slide 13。"
    },

    /* ========== 过往 Quiz 5 · 认知与语言 ========== */
    {
      id: "past-cognition-1", ch: "cognition", past: true,
      en: "To develop expertise at something, what type of practice do you need?",
      zh: "要在某件事上发展出专长，需要哪种练习？",
      o: ["Long but infrequent practice sessions", "Practice that concentrates on improving what you already do well", "Practice with feedback about success", "Practice of just one skill or activity per day"],
      oz: ["长时间但频率很低的练习", "集中改进自己已经做得好的部分", "带有成功反馈的练习", "每天只练一个技能或活动"],
      a: 2,
      why: "Expertise 来自 deliberate practice：有反馈、针对薄弱环节、持续改进，而不是单纯长时间或无反馈重复。",
      src: "依据：课件《Cognition and Language》Slide 6；Ericsson 的 deliberate practice 研究。"
    },
    {
      id: "past-cognition-2", ch: "cognition", past: true,
      en: "The \"confirmation bias\" is the tendency to do what?",
      zh: "「确认偏差」（confirmation bias）是指倾向于做什么？",
      o: ["Express too much confidence in your answers on difficult questions.", "Do something you won't enjoy, just because you already paid for it.", "Look for evidence to support your current belief", "Answer a question differently, depending on how someone phrases it."],
      oz: ["在难题上对自己的答案过度自信", "因为已经付了钱而做自己并不喜欢的事", "寻找支持自己现有信念的证据", "因别人措辞不同而给出不同答案"],
      a: 2,
      why: "Confirmation bias = 先有信念，再只找支持它的证据，忽略反面信息。",
      src: "依据：课件《Cognition and Language》Slide 8。"
    },
    {
      id: "past-cognition-3", ch: "cognition", past: true,
      en: "How do System 1 thinking and System 2 thinking differ?",
      zh: "系统 1 思维与系统 2 思维的区别是什么？",
      o: ["Correct decisions versus errors", "Verbal answers versus nonverbal answers", "Quick answers versus careful consideration", "Individual decisions versus group decisions"],
      oz: ["正确决定 vs 错误", "言语回答 vs 非言语回答", "快速回答 vs 仔细考虑", "个人决定 vs 群体决定"],
      a: 2,
      why: "System 1 快速、自动、启发式；System 2 慢、费力、系统化。区别是速度与控制，不是对错。",
      src: "依据：课件《Cognition and Language》Slide 6。"
    },
    {
      id: "past-cognition-4", ch: "cognition", past: true,
      en: "People with ADHD (attention deficit/hyperactivity disorder) most often show what attention problem?",
      zh: "ADHD（注意缺陷/多动障碍）患者最常表现出哪种注意问题？",
      o: ["They pay more attention to the left side of the world than to the right side.", "They have trouble shifting attention when they need to.", "They cannot pay attention to anything for more than a few minutes at a time.", "They fail to show bottom-up control of attention."],
      oz: ["他们更注意左侧世界而不是右侧", "他们在需要时难以转移注意", "他们对任何事都无法注意超过几分钟", "他们缺乏自下而上的注意控制"],
      a: 1,
      why: "ADHD 的核心注意问题常描述为难以按需要转移/维持注意与抑制冲动，而不是「任何事都只能注意几分钟」或左右半空间偏向。",
      src: "依据：课程教材 Attention/ADHD 章节；课件《Cognition and Language》Slide 3–4。"
    },
    {
      id: "past-cognition-5", ch: "cognition", past: true,
      en: "The \"framing effect\" is the tendency to do what?",
      zh: "「框架效应」（framing effect）是指倾向于做什么？",
      o: ["To think of an object only in terms of the most common way of using it", "To overlook base-rate information", "To answer a question differently when it is phrased differently", "To overestimate the accuracy of your answers to difficult questions"],
      oz: ["只按最常见用途来想一个物体", "忽略基础比率信息", "问题措辞不同就给出不同答案", "高估自己对难题答案的准确性"],
      a: 2,
      why: "Framing effect = 同一问题因措辞/框架不同而得到不同答案。",
      src: "依据：课件《Cognition and Language》Slide 8。"
    },
    {
      id: "past-cognition-6", ch: "cognition", past: true,
      en: "What is meant by a \"top-down\" process in attention?",
      zh: "注意中的「自上而下」过程指什么？",
      o: ["Some stimulus automatically grabs your attention.", "You decide to shift your attention from one item to another.", "Your attention shifts slowly, one step at a time.", "You start by looking at the top half of something."],
      oz: ["某个刺激自动抓住你的注意", "你决定把注意从一个项目转向另一个", "注意一次一步地缓慢转移", "你先看某物的上半部分"],
      a: 1,
      why: "Top-down attention = 由目标、经验、预期主动决定把注意转向哪里；刺激自动抓注意是 bottom-up。",
      src: "依据：课件《Cognition and Language》Slide 3。"
    },
    {
      id: "past-cognition-7", ch: "cognition", past: true,
      en: "What is meant by the \"Stroop effect\"?",
      zh: "「斯特鲁普效应」指什么？",
      o: ["An explanation for making some choice is often made up later.", "For an instant after attending to something, we often overlook something else.", "It is easy to fail to notice something changing, if we were attending to something else.", "It is often easier to read a word than to say the color of the ink."],
      oz: ["做选择后常事后编造解释", "注意某物后的一瞬间常忽略另一物", "注意别处时容易没发现变化", "读单词通常比说出墨水颜色更容易"],
      a: 3,
      why: "Stroop effect：读词高度自动化，与「说墨水颜色」的任务冲突，所以读词更快、更难抑制。",
      src: "依据：课件《Cognition and Language》Slide 4。"
    },
    {
      id: "past-cognition-8", ch: "cognition", past: true,
      en: "The \"availability heuristic\" is the tendency to assume which of the following?",
      zh: "「易得性启发式」让人倾向于假设什么？",
      o: ["Anyone who seems too interested in dating you is probably flawed in some way.", "If you can easily think of examples of something, it must be common.", "The more expensive product is probably the higher-quality product.", "A medicine that is hard to pronounce is probably dangerous."],
      oz: ["太想和你约会的人大概有某种缺陷", "如果某事的例子很容易想到，它一定很常见", "越贵的产品质量大概越好", "名字难念的药大概很危险"],
      a: 1,
      why: "Availability heuristic：越容易想到例子，就越判断该事件常见/概率高。",
      src: "依据：课件《Cognition and Language》Slide 7。"
    },
    {
      id: "past-cognition-9", ch: "cognition", past: true,
      en: "Why is the sentence, \"He hit a man with a bagel\" ambiguous?",
      zh: "为什么「He hit a man with a bagel」这句话有歧义？",
      o: ["It has no surface structure.", "It has more than one surface structure.", "It is a double-embedded sentence.", "It has no deep structure."],
      oz: ["它没有表层结构", "它有不止一个表层结构", "它是双重嵌入句", "它没有深层结构"],
      a: 1,
      why: "「He hit a man with a bagel」有两种句法分析（with a bagel 修饰 hit 或 man），即有不止一个 surface structure；不是没有 surface/deep structure。",
      src: "依据：课件《Cognition and Language》Slide 10；句法歧义（surface-structure ambiguity）。"
    },
    {
      id: "past-cognition-10", ch: "cognition", past: true,
      en: "Which of the following tends to be true of satisficers?",
      zh: "下列关于满足者（satisficers）的说法，哪项通常成立？",
      o: ["They consider many possibilities before making a decision.", "They often regret their decisions and wonder whether another one would have been better.", "They choose fairly quickly but generally feel pleased with their choices.", "They consistently choose the least expensive of the choices available."],
      oz: ["做决定前考虑很多可能性", "常后悔自己的决定，想着另一个会不会更好", "选择相当快，但通常对自己的选择感到满意", "总是选最便宜的选项"],
      a: 2,
      why: "Satisficer 设定「够好就行」的标准，选择较快、后悔较少、对选择更满意；maximizer 才反复比较、容易后悔。",
      src: "依据：课程教材 Decision Making 章节；Schwartz et al. (2002) maximizers vs satisficers。"
    },

    /* ========== 过往 Quiz 6 · 记忆 ========== */
    {
      id: "past-memory-1", ch: "memory", past: true,
      en: "To help you remember an event, someone takes you to where it happened at the same time of day, and asks you to think about what you were doing or thinking about at the time. This makes use of what?",
      zh: "为了帮你想起一件事，有人把你带到事发地点、同一时间，并让你回想当时在做什么、想什么。这利用了什 么？",
      o: ["Law of effect", "Procedural memory", "Implicit memory", "Encoding specificity"],
      oz: ["效果律", "程序性记忆", "内隐记忆", "编码特异性"],
      a: 3,
      why: "回到事件发生的地点/时间并回忆当时的想法，是在重建学习时的 context，利用 encoding specificity：学习时的联结是最好的提取线索。",
      src: "依据：课件《Memory》Slide 8。"
    },
    {
      id: "past-memory-2", ch: "memory", past: true,
      en: "What does an implicit test of memory measure?",
      zh: "内隐记忆测验测量什么？",
      o: ["People's ability to explain the meaning behind the events they remember", "Depth of processing", "Relative activity of several brain areas", "Recent experiences that people may not remember consciously"],
      oz: ["人们解释所记事件背后含义的能力", "加工深度", "几个脑区的相对活动", "人们可能无法有意识回忆的近期经验"],
      a: 3,
      why: "Implicit memory test 不要求有意识回忆，而看先前经验对当前任务的影响（如词干补笔、启动），测的是可能意识不到的近期经验。",
      src: "依据：课件《Memory》Slide 3–6。"
    },
    {
      id: "past-memory-3", ch: "memory", past: true,
      en: "When you try to recall an event from long ago, what do you do?",
      zh: "当你回忆很久以前的事件时，你实际上在做什么？",
      o: ["You consult your memory in a way that is like watching a video", "You repeat what you said the last time you tried to recall that event", "You fill in the gaps with guesses and expectations", "You consult your memory in a way that is like listening to a recording"],
      oz: ["像看录像一样查阅记忆", "重复上次回忆时说过的话", "用猜测和预期填补空缺", "像听录音一样查阅记忆"],
      a: 2,
      why: "长时回忆是 reconstructive：我们用图式、预期和猜测填补空缺，不是像放录像/录音那样原样回放。",
      src: "依据：课件《Memory》Slide 9（false memory/hindsight）；重构性记忆研究。"
    },
    {
      id: "past-memory-4", ch: "memory", past: true,
      en: "What conclusion results from studies of memory in patients with brain damage?",
      zh: "对脑损伤患者记忆的研究得出什么结论？",
      o: ["It is possible to recover a memory that appeared to be lost", "People have several types of memory", "Educational techniques need to be changed", "The hippocampus is equally important for all types of memory"],
      oz: ["看似丢失的记忆可以恢复", "人有好几种类型的记忆", "教育技术需要改变", "海马体对所有类型记忆同等重要"],
      a: 1,
      why: "不同脑损伤患者表现出分离的记忆缺陷（如 H.M. 的顺行性遗忘但程序学习保留），支持记忆不是单一系统，而有多种类型。",
      src: "依据：课件《Memory》Slide 10；Scoville & Milner (1957) H.M. 病例。"
    },
    {
      id: "past-memory-5", ch: "memory", past: true,
      en: "Suppose your final exam is just one essay question: \"Describe everything you learned in this course!\" What type of memory test is that?",
      zh: "假设期末考试只有一道论述题：「描述你这门课学到的一切！」这属于哪种记忆测验？",
      o: ["Free recall", "Recognition", "Savings", "Implicit"],
      oz: ["自由回忆", "再认", "节省法", "内隐"],
      a: 0,
      why: "没有任何提示、要求写出所有内容 = free recall（自由回忆）；recognition 有选项，cued recall 有线索。",
      src: "依据：课件《Memory》Slide 3。"
    },
    {
      id: "past-memory-6", ch: "memory", past: true,
      en: "Which of these is an example of source amnesia?",
      zh: "下列哪项是来源遗忘（source amnesia）的例子？",
      o: ["\"I forget where I read that a UFO landed in Canada.\"", "\"I forget why the United States fought Canada in the War of 1812.\"", "\"I forget what I read is the current population of Canada.\"", "\"I forget who is the prime minister of Canada.\""],
      oz: ["「我忘了在哪读到 UFO 降落加拿大的消息。」", "「我忘了美国为什么在 1812 年战争中打加拿大。」", "「我忘了我读到的加拿大现有人口是多少。」", "「我忘了加拿大总理是谁。」"],
      a: 0,
      why: "Source amnesia = 记得内容却忘了来源。「忘了在哪里读到 UFO 新闻」正是忘了来源；其他选项是忘了事实本身。",
      src: "依据：课件《Memory》Slide 5。"
    },
    {
      id: "past-memory-7", ch: "memory", past: true,
      en: "When you demonstrate how to hit a golf ball, what type of memory do you display?",
      zh: "当你示范如何打高尔夫球时，你展示了哪种记忆？",
      o: ["State dependent", "Semantic", "Episodic", "Procedural"],
      oz: ["状态依存", "语义", "情景", "程序性"],
      a: 3,
      why: "演示动作是 procedural memory（程序性记忆），属于 implicit/nondeclarative memory；episodic 是事件，semantic 是事实。",
      src: "依据：课件《Memory》Slide 3–6。"
    },
    {
      id: "past-memory-8", ch: "memory", past: true,
      en: "What term refers to the aspect of working memory that governs shifts of attention?",
      zh: "工作记忆中负责注意转移的部分叫什么？",
      o: ["Phonological loop", "Availability heuristic", "Executive function", "Visuospatial sketchpad"],
      oz: ["语音环路", "易得性启发式", "执行功能", "视空间画板"],
      a: 2,
      why: "Working memory 中负责注意转移、抑制与协调的是 executive function（中央执行）；phonological loop 与 visuospatial sketchpad 是存储子系统。",
      src: "依据：课件《Memory》Slide 6。"
    },
    {
      id: "past-memory-9", ch: "memory", past: true,
      en: "Which of these is a difference between long-term memory and short-term memory?",
      zh: "下列哪项是长时记忆与短时记忆的区别？",
      o: ["Long-term memory deals with skills instead of language", "Long-term memory decays rapidly if it is not rehearsed", "Long-term memory can store much more information", "Long-term memory is not subject to proactive interference"],
      oz: ["长时记忆处理技能而非语言", "长时记忆不复习就会迅速衰退", "长时记忆能储存多得多的信息", "长时记忆不受前摄干扰影响"],
      a: 2,
      why: "Long-term memory 容量几乎无限、保持久；short-term/working memory 容量小（约 4–7 个组块）且易受干扰。",
      src: "依据：课件《Memory》Slide 5–6。"
    },
    {
      id: "past-memory-10", ch: "memory", past: true,
      en: "You cannot remember the Spanish you studied in elementary school. Nevertheless, you learn it in college faster than those who never studied it before. You demonstrated memory by what method?",
      zh: "你想不起小学学过的西班牙语，但大学重学时比从没学过的人更快。这体现了哪种记忆测量方法？",
      o: ["Savings", "Cued recall", "Recognition", "Free recall"],
      oz: ["节省法", "线索回忆", "再认", "自由回忆"],
      a: 0,
      why: "以前学过西班牙语，大学重学更快，说明仍保存部分记忆；节省法（savings/relearning）测的就是重学省下的时间。",
      src: "依据：课件《Memory》Slide 3。"
    },

    /* ========== 过往 Quiz 7 · 感觉与知觉 ========== */
    {
      id: "past-sensation-1", ch: "sensation", past: true,
      en: "Why is it difficult to tickle yourself?",
      zh: "为什么人很难自己挠痒自己？",
      o: ["Tickle requires surprise.", "Tickle requires a social relationship.", "You cannot get your fingers into the correct position.", "You don't move your fingers fast enough."],
      oz: ["挠痒需要「惊喜」/不可预测", "挠痒需要社会关系", "你的手指放不到正确位置", "你的手指动得不够快"],
      a: 0,
      why: "自己触碰时，大脑能预测感觉后果（efference copy），减弱了对触觉的响应；tickle 需要不可预测的「惊喜」，所以自己挠不痒。",
      src: "依据：课件《Sensation and Perception》Slide 12–17；self-tickling 与感觉预测研究。"
    },
    {
      id: "past-sensation-2", ch: "sensation", past: true,
      en: "Why is it difficult to perceive color in faint light?",
      zh: "为什么在微弱光线下很难分辨颜色？",
      o: ["Perception in faint light depends on the fovea.", "Perception in faint light depends on faster than average action potentials.", "Perception in faint light depends on the cones.", "Perception in faint light depends on the rods."],
      oz: ["暗光知觉依赖中央凹", "暗光知觉依赖比平均更快的动作电位", "暗光知觉依赖视锥细胞", "暗光知觉依赖视杆细胞"],
      a: 3,
      why: "暗光下主要靠 rods（视杆细胞），它们对弱光更敏感但不像 cones 那样分辨颜色；颜色知觉在暗处很弱。",
      src: "依据：课件《Sensation and Perception》Slide 4–5。"
    },
    {
      id: "past-sensation-3", ch: "sensation", past: true,
      en: "How do we localize the source of a sound?",
      zh: "我们如何定位声源？",
      o: ["We compare the responses of the left and right ears.", "We attend to the timbre of the sound.", "We attend to fluctuations in the sound over time.", "We attend to the point of greatest response on the basilar membrane."],
      oz: ["比较左右耳的反应", "注意声音的音色", "注意声音随时间的波动", "注意基底膜上反应最强的点"],
      a: 0,
      why: "方向定位靠两耳比较：声音到达两耳的时间差与响度差；距离靠 reverberation。",
      src: "依据：课件《Sensation and Perception》Slide 10。"
    },
    {
      id: "past-sensation-4", ch: "sensation", past: true,
      en: "From what point in the retina does the optic nerve exit?",
      zh: "视神经从视网膜的哪个部位离开？",
      o: ["At the pupil", "At the fovea", "At all parts of the retina equally", "At the blind spot"],
      oz: ["瞳孔处", "中央凹", "视网膜各处均等", "盲点"],
      a: 3,
      why: "视神经从 blind spot 离开视网膜，该处没有感光细胞。",
      src: "依据：课件《Sensation and Perception》Slide 4。"
    },
    {
      id: "past-sensation-5", ch: "sensation", past: true,
      en: "What happens to enable you to see something?",
      zh: "你能看见某物，是因为发生了什么？",
      o: ["You send out rays from your eyes AND light strikes your eyes.", "Light bouncing off the object strikes your eyes.", "Nothing passes in either direction between your eyes and the object.", "You send rays from your eyes to the object."],
      oz: ["眼睛射出视线，同时光也进入眼睛", "物体反射的光进入眼睛", "眼睛与物体之间没有任何东西通过", "眼睛向物体射出视线"],
      a: 1,
      why: "看见物体是物体反射的光进入眼睛、打到视网膜；不是眼睛发射视线。",
      src: "依据：课件《Sensation and Perception》Slide 2。"
    },
    {
      id: "past-sensation-6", ch: "sensation", past: true,
      en: "Where are the rods and cones?",
      zh: "视杆细胞与视锥细胞在哪里？",
      o: ["In the fovea", "In the pupil", "In the retina", "In the cornea"],
      oz: ["中央凹", "瞳孔", "视网膜", "角膜"],
      a: 2,
      why: "Rods 和 cones 都位于 retina（视网膜）；fovea 是 cones 最密集的区域，但 rods 不在 fovea 中央。",
      src: "依据：课件《Sensation and Perception》Slide 4–5。"
    },
    {
      id: "past-sensation-7", ch: "sensation", past: true,
      en: "What does Gestalt psychology emphasize?",
      zh: "格式塔心理学强调什么？",
      o: ["How unconscious motivations and emotions influence visual perception", "The function of each neuron as a feature detector", "How we coordinate vision with movement", "How we perceive a complex pattern as a whole"],
      oz: ["无意识动机与情绪如何影响视觉知觉", "每个神经元作为特征检测器的功能", "我们如何协调视觉与运动", "我们如何把复杂模式知觉为一个整体"],
      a: 3,
      why: "Gestalt psychology 强调整体大于部分之和，研究我们如何把元素组织成有意义的整体 pattern。",
      src: "依据：课件《Sensation and Perception》Slide 17。"
    },
    {
      id: "past-sensation-8", ch: "sensation", past: true,
      en: "How does the trichromatic theory (Young-Helmholtz theory) explain color vision?",
      zh: "三色理论（杨—亥姆霍兹理论）如何解释颜色视觉？",
      o: ["The brain compares responses in one retinal area to responses in another.", "The brain compares the amplitude of an action potential to its velocity.", "The brain responds to the ratio of firing among three types of cones.", "The brain has a red-versus-green system and a yellow-versus-blue system."],
      oz: ["大脑比较视网膜一个区域与另一区域的反应", "大脑比较动作电位的振幅与速度", "大脑对三种视锥细胞发放的比率作出反应", "大脑有红—绿系统与黄—蓝系统"],
      a: 2,
      why: "Trichromatic theory：三种 cones 对不同波长敏感，颜色由三者相对发放比率决定；对立过程才讲 red-green/yellow-blue 系统。",
      src: "依据：课件《Sensation and Perception》Slide 5。"
    },
    {
      id: "past-sensation-9", ch: "sensation", past: true,
      en: "What is the snail-shaped structure that contains the receptors for hearing?",
      zh: "含听觉感受器的蜗牛状结构是什么？",
      o: ["Cochlea", "Malleus", "Incus", "Stapes"],
      oz: ["耳蜗", "锤骨", "砧骨", "镫骨"],
      a: 0,
      why: "Cochlea（耳蜗）是内耳蜗牛状、充满液体的结构，含听觉感受器（毛细胞）；malleus/incus/stapes 是中耳听小骨。",
      src: "依据：课件《Sensation and Perception》Slide 8–9。"
    },
    {
      id: "past-sensation-10", ch: "sensation", past: true,
      en: "What is a phantom limb?",
      zh: "什么是幻肢（phantom limb）？",
      o: ["A limb with normal strength but no sensation", "A sensation as if an amputated limb were still present", "A limb with greater than normal sensation", "A limb with greater than normal strength"],
      oz: ["力量正常但没有感觉的肢体", "仿佛被截除的肢体仍然存在的感觉", "感觉比正常更强的肢体", "力量比正常更强的肢体"],
      a: 1,
      why: "Phantom limb = 截肢后仍感到该肢体存在，甚至疼痛；不是力量或感觉增强的真实肢体。",
      src: "依据：课件《Sensation and Perception》Slide 12。"
    }
  ];

  window.QUESTIONS.push.apply(window.QUESTIONS, P);
})();
