/* PSY1000 · 50 道试卷题（用户 2026-12-12 从 8 张试卷照片整理）
 * 覆盖 Week 11-15：cognition / intelligence / motivation / emotion / clinical。
 * 每题补中英对照、答案、原因与课程依据。
 */
(function () {
  "use strict";

  var P = [
    /* ---------- clinical ---------- */
    {
      id: "paper-1", ch: "clinical", examset: true,
      en: "A mother is constantly worried about her children, work, aged parents, and safety of their home most days for months. This pattern is most consistent with:",
      zh: "一位母亲连续数月大多数日子都担心孩子、工作、年迈父母和家里安全。这最符合：",
      o: ["Schizophrenia", "Obsessive-Compulsive Disorder", "Panic disorder", "Generalized Anxiety Disorder"],
      oz: ["精神分裂症", "强迫症", "惊恐障碍", "广泛性焦虑障碍"],
      a: 3,
      why: "GAD = 对多个生活领域（家庭、工作、健康、安全）持续至少 6 个月、难以控制的过度担忧，不是针对单一对象的强迫或惊恐发作。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR GAD。"
    },
    {
      id: "paper-2", ch: "motivation", examset: true,
      en: "A senior student at WKU is motivated to graduate with high GPA because her parents promised that they will give her a new car. The promise of a car functions as:",
      zh: "WKU 一名大四学生努力学习拿高 GPA，因为父母答应给她买新车。这辆车的作用是：",
      o: ["Self-efficacy", "Extrinsic reward", "Intrinsic motivation", "Homeostatic regulation"],
      oz: ["自我效能", "外在奖励", "内在动机", "稳态调节"],
      a: 1,
      why: "Extrinsic reward 来自活动之外（车、钱、分数）；intrinsic motivation 来自活动本身的兴趣与满足。",
      src: "依据：课件《Motivated Behavior》Slide 4；课程教材 Motivation 章节。"
    },
    {
      id: "paper-3", ch: "emotion", examset: true,
      en: "Imagine a person is in a particularly positive mood. According to the broaden-and-build hypothesis, how will this mood most likely affect their behavior?",
      zh: "假设一个人心情特别好。按拓展—建构假说，这种心情最可能怎样影响行为？",
      o: ["They will experience a decrease in their startle reflex and a complete loss of fear.", "They will focus narrowly on a single, repetitive task to maintain their current mood.", "They will show an increased readiness to explore new ideas and opportunities.", "They will withdraw from social environments to avoid potential negative stimuli."],
      oz: ["惊跳反射降低，并完全失去恐惧", "只专注单一重复任务以维持当前心情", "更愿意探索新想法与新机会", "回避社交环境以避免潜在负面刺激"],
      a: 2,
      why: "Broaden-and-build：好心情拓宽认知与行为资源，让人更愿意探索新想法、新机会，并建立资源。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 3。"
    },
    {
      id: "paper-4", ch: "motivation", examset: true,
      en: "A person drinks water after running a marathon because dehydration has affected his body's equilibrium. This behavior is best explained by:",
      zh: "跑完马拉松后，因为脱水打破身体平衡而喝水。这最好用什么解释？",
      o: ["Incentive theory", "Self-actualization", "Goal setting", "Homeostasis"],
      oz: ["诱因理论", "自我实现", "目标设定", "稳态"],
      a: 3,
      why: "Homeostasis：身体把水分等内部变量维持在稳定水平；脱水造成失衡，喝水恢复平衡。",
      src: "依据：课件《Motivated Behavior》Slide 3。"
    },
    {
      id: "paper-5", ch: "motivation", examset: true,
      en: "Glucose is important because it is:",
      zh: "葡萄糖重要，因为它是：",
      o: ["Responsible for emotional regulation", "Stored only in fat tissue", "A stress hormone", "The body's main energy source, especially for the brain"],
      oz: ["负责情绪调节", "只储存在脂肪组织", "一种压力激素", "身体的主要能量来源，尤其是大脑"],
      a: 3,
      why: "Glucose 是血液中最丰富的糖，也是身体（尤其大脑）最主要的能量来源；胰岛素帮助它进入细胞。",
      src: "依据：课件《Motivated Behavior》Slide 11。"
    },
    {
      id: "paper-6", ch: "clinical", examset: true,
      en: "People with OCD who repeatedly check locks often:",
      zh: "反复检查门锁的强迫症患者常常：",
      o: ["Distrust their memory.", "Have schizophrenia.", "Experience mania.", "Possess exceptional memory confidence."],
      oz: ["不信任自己的记忆", "患有精神分裂症", "经历躁狂", "对自己的记忆异常自信"],
      a: 0,
      why: "强迫检查者往往不信任自己的记忆，反复检查以降低不确定感；他们的记忆能力不一定差，问题在记忆信心。",
      src: "依据：课程教材 Disorders and Treatment 章节；OCD checking 研究。"
    },
    {
      id: "paper-7", ch: "cognition", examset: true,
      en: "The framing effect refers to:",
      zh: "框架效应指：",
      o: ["Using deep structure to interpret a sentence", "Different decisions depending on presentation", "Repeating information until remembered", "Making decisions slowly"],
      oz: ["用深层结构解释句子", "因呈现方式不同而做出不同决定", "重复信息直到记住", "慢慢做决定"],
      a: 1,
      why: "Framing effect：同一信息用不同措辞/框架呈现（如 90% 存活 vs 10% 死亡），会导致不同判断与选择。",
      src: "依据：课件《Cognition and Language》Slide 8。"
    },
    {
      id: "paper-8", ch: "intelligence", examset: true,
      en: "A Chinese undergraduate quickly learns how to use a new data analysis software but struggles to remember concepts learned in a psychology course last semester. Which statement best explains this pattern?",
      zh: "一名中国本科生很快学会新数据分析软件，却记不住上学期心理学课的概念。哪句最好解释？",
      o: ["The student shows weak fluid intelligence and weak crystallized intelligence", "The student shows stronger crystallized intelligence than fluid intelligence", "The student shows stronger fluid intelligence than crystallized intelligence", "The student shows balanced fluid intelligence and crystallized intelligence"],
      oz: ["流体与晶体智力都弱", "晶体智力强于流体智力", "流体智力强于晶体智力", "流体与晶体智力均衡"],
      a: 2,
      why: "学新软件、解决新问题靠 fluid intelligence；记住已学课程概念靠 crystallized intelligence。前者表现好、后者吃力，说明 fluid > crystallized。",
      src: "依据：课件《Intelligence》Slide 5。"
    },
    {
      id: "paper-9", ch: "emotion", examset: true,
      en: "According to the Schachter-Singer theory, what identifies the type of emotion you feel?",
      zh: "按沙赫特—辛格理论，是什么决定了你感受到的情绪类型？",
      o: ["Only the degree of sympathetic arousal", "Your genetic background", "Your facial expression alone", "A cognitive appraisal of the situation"],
      oz: ["仅交感唤醒程度", "遗传背景", "仅面部表情", "对情境的认知评价"],
      a: 3,
      why: "Schachter-Singer：生理唤醒提供强度，cognitive appraisal 解释唤醒来源，从而决定情绪类型。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 4。"
    },
    {
      id: "paper-10", ch: "motivation", examset: true,
      en: "After eating a large meal, insulin primarily helps by:",
      zh: "吃完大餐后，胰岛素主要帮助：",
      o: ["Reducing metabolic rate", "Converting glucose into oxygen", "Moving glucose into body cells", "Increasing satiety signals directly"],
      oz: ["降低代谢率", "把葡萄糖变成氧气", "把葡萄糖送入身体细胞", "直接提高饱腹信号"],
      a: 2,
      why: "Insulin 促进 glucose 及其他营养物质进入身体细胞，从而降低血糖；不是直接产生饱腹感。",
      src: "依据：课件《Motivated Behavior》Slide 11。"
    },
    {
      id: "paper-11", ch: "cognition", examset: true,
      en: "How do System 1 thinking and System 2 thinking differ?",
      zh: "系统 1 与系统 2 思维的区别是：",
      o: ["Quick answers versus careful consideration", "Correct decisions versus errors", "Individual decisions versus group decisions", "Verbal answers versus nonverbal answers"],
      oz: ["快速回答 vs 仔细考虑", "正确决定 vs 错误", "个人决定 vs 群体决定", "言语回答 vs 非言语回答"],
      a: 0,
      why: "System 1 快速、自动、省力；System 2 缓慢、费力、审慎。区别是速度与控制，不是对错。",
      src: "依据：课件《Cognition and Language》Slide 6。"
    },
    {
      id: "paper-12", ch: "motivation", examset: true,
      en: "A person eats more at a party than when dining alone, despite not being hungrier. This best illustrates:",
      zh: "一个人在聚会上比独自吃饭吃得更多，尽管并不更饿。这最好说明：",
      o: ["Homeostasis", "Social influences on eating", "Leptin resistance", "Classical conditioning"],
      oz: ["稳态", "进食的社会影响", "瘦素抵抗", "经典条件作用"],
      a: 1,
      why: "Social/cultural influences on eating：他人在场、社交氛围会改变进食量，即使生理饥饿没有增加。",
      src: "依据：课件《Motivated Behavior》Slide 14。"
    },
    {
      id: "paper-13", ch: "motivation", examset: true,
      en: "Which statement of your goal is most likely to increase your motivation to study for the exam, according to research?",
      zh: "按研究，哪种目标表述最可能提高你复习考试的动机？",
      o: ["\"I will prepare thoroughly for the exam by reviewing the course materials and studying whenever I have available time.\"", "\"I will earn at least 75% on the exam by studying one chapter and completing one practice quiz each day until the test date.\"", "\"I will work harder than I did on previous exams by increasing the amount of time I spend reviewing the material.\"", "\"I will improve my understanding of the course content by studying regularly and monitoring my progress during my preparation.\""],
      oz: ["「我会彻底准备考试，有空就复习课程材料。」", "「我会在考试前每天学一章并完成一套练习，争取至少 75%。」", "「我会比以前更努力，增加复习时间。」", "「我会定期学习并监控进度，以提高对课程内容的理解。」"],
      a: 1,
      why: "具体、困难但现实、带明确每日行动与截止日期的目标最有效；「有空就学」「更努力」都太模糊。",
      src: "依据：课件《Motivated Behavior》Slide 6。"
    },
    {
      id: "paper-14", ch: "motivation", examset: true,
      en: "Sexual orientation refers to:",
      zh: "性取向（sexual orientation）指：",
      o: ["Biological sex assigned at birth", "Pattern of romantic and sexual attraction", "Internal sense of gender identity", "Socially expected gender behaviors"],
      oz: ["出生时分配的生理性别", "浪漫与性吸引的模式", "内在的性别认同", "社会预期的性别行为"],
      a: 1,
      why: "Sexual orientation = 对男性、女性、两者或都不产生性/浪漫吸引的持久模式；不是生理性别、性别认同或性别角色。",
      src: "依据：课件《Motivated Behavior》Slide 24。"
    },
    {
      id: "paper-15", ch: "emotion", examset: true,
      en: "What does \"resilience\" mean in the context of stress?",
      zh: "在压力语境中，resilience 指什么？",
      o: ["The ability to avoid all stress", "The tendency to become sick when stressed", "The ability to handle difficult situations with little distress", "The act of ignoring problems"],
      oz: ["避免所有压力的能力", "一有压力就生病的倾向", "以很小痛苦处理困难情境的能力", "忽视问题的行为"],
      a: 2,
      why: "Resilience = 面对困难情境时把痛苦降到最低、仍能适应的能力；不是完全避开压力或无视问题。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 16。"
    },
    {
      id: "paper-16", ch: "cognition", examset: true,
      en: "The \"confirmation bias\" is the tendency to do what?",
      zh: "确认偏差（confirmation bias）是指倾向于：",
      o: ["Look for evidence to support your current belief", "Express too much confidence in your answers on difficult questions", "Answer a question differently, depending on how someone phrases it", "Do something you won't enjoy, just because you already paid for it"],
      oz: ["寻找支持自己现有信念的证据", "在难题上过度自信", "因措辞不同而给出不同答案", "因为已付钱而做不喜欢的事"],
      a: 0,
      why: "Confirmation bias = 先有信念，再只找支持它的证据，忽略反面信息。",
      src: "依据：课件《Cognition and Language》Slide 8。"
    },
    {
      id: "paper-17", ch: "clinical", examset: true,
      en: "A classmate says she has been suffering from sudden episodes of rapid heartbeat, sweating, trembling, and fear. This is characteristic of a:",
      zh: "同学说她反复出现突然的心跳加速、出汗、发抖和恐惧。这最符合：",
      o: ["Obsessive-Compulsive Disorder", "Panic disorder", "Depression", "Autism"],
      oz: ["强迫症", "惊恐障碍", "抑郁", "自闭症"],
      a: 1,
      why: "反复、突然的强烈恐惧伴心悸、出汗、发抖等交感唤醒，是 panic attack 的典型表现；反复发作并担心再发即为 panic disorder。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 惊恐障碍。"
    },
    {
      id: "paper-18", ch: "clinical", examset: true,
      en: "Exposure therapy for a phobia of snakes would begin with which instruction?",
      zh: "蛇恐惧的暴露疗法最开始会给出哪条指令？",
      o: ["Tell me about your childhood experiences with a snake", "Briefly look at this picture of a snake", "Tell me about any dreams you remember about snakes", "Let's see how long you can go without thinking about a snake"],
      oz: ["说说你童年与蛇有关的经历", "短暂看一下这张蛇的图片", "说说你记得的与蛇有关的梦", "看看你能坚持多久不想蛇"],
      a: 1,
      why: "分级暴露从恐惧等级最低的项目开始；对蛇恐惧最先做的是短暂看蛇的图片，而不是谈童年或梦。",
      src: "依据：课程教材 Disorders and Treatment 章节；fear hierarchy。"
    },
    {
      id: "paper-19", ch: "motivation", examset: true,
      en: "According to the drive theory of motivation, what is motivation?",
      zh: "按动机的驱力理论，动机是什么？",
      o: ["A tendency to maintain biological conditions close to their optimum level", "An attempt to prepare for future needs", "An irritation that energizes behavior to remove the irritation", "A stimulus that pulls the individual toward an action"],
      oz: ["把生理状态维持在最佳水平附近的倾向", "为未来需要做准备的尝试", "一种不适感，给行为供能以消除它", "把个体拉向行动的外部刺激"],
      a: 2,
      why: "Drive theory：生理需要造成紧张/不适（drive），驱动行为以消除它；「外部刺激拉动」是 incentive theory。",
      src: "依据：课件《Motivated Behavior》Slide 3。"
    },
    {
      id: "paper-20", ch: "emotion", examset: true,
      en: "Which brain structure is specifically mentioned as being important for the startle reflex and anxiety?",
      zh: "哪个脑结构被特别提到与惊跳反射和焦虑有关？",
      o: ["The prefrontal cortex", "The cerebellum", "The amygdala", "The hippocampus"],
      oz: ["前额叶皮层", "小脑", "杏仁核", "海马体"],
      a: 2,
      why: "Amygdala 与 fear/anxiety、startle reflex 密切相关；海马体更多与记忆有关。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 9。"
    },
    {
      id: "paper-21", ch: "motivation", examset: true,
      en: "Maslow's hierarchy suggests that:",
      zh: "马斯洛需要层次理论主张：",
      o: ["All needs are equally motivating.", "Basic needs generally take priority over higher-level needs.", "Self-actualization is usually the most urgent need", "Social needs are more important than physiological needs."],
      oz: ["所有需要同等重要", "基本需要通常优先于高层次需要", "自我实现通常是最紧迫的需要", "社会需要比生理需要更重要"],
      a: 1,
      why: "Maslow：生理、安全等基本需要一般先于归属、自尊、自我实现等高层次需要。",
      src: "依据：课程教材 Motivation 章节；Maslow (1943)。"
    },
    {
      id: "paper-22", ch: "emotion", examset: true,
      en: "If a student decides that a \"bad grade is not very important\" to feel less stressed, they are using which strategy?",
      zh: "学生告诉自己「成绩不好也没那么重要」来减轻压力，这属于哪种策略？",
      o: ["Reappraisal", "Emotion-focused coping", "Problem-focused coping", "Behavioral observation"],
      oz: ["重新评价", "情绪聚焦应对", "问题聚焦应对", "行为观察"],
      a: 0,
      why: "Reappraisal = 换一个角度解释事件、降低其威胁性；它是情绪聚焦应对中的一种具体策略，本题更精确的答案是 reappraisal。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 17。"
    },
    {
      id: "paper-23", ch: "emotion", examset: true,
      en: "Hans Selye's General Adaptation Syndrome (GAS) identifies three stages in the body's response to stress. What is the correct order of these stages?",
      zh: "塞利的一般适应综合征（GAS）三阶段，正确顺序是：",
      o: ["Excitement, Adjustment, and Normalization", "Arousal, Confrontation, and Fatigue", "Shock, Resistance, and Recovery", "Alarm, Resistance, and Exhaustion"],
      oz: ["兴奋、调整、正常化", "唤醒、对抗、疲劳", "休克、抵抗、恢复", "警觉、抵抗、衰竭"],
      a: 3,
      why: "GAS 三阶段：alarm（警觉）、resistance（抵抗）、exhaustion（衰竭）。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 13。"
    },
    {
      id: "paper-24", ch: "intelligence", examset: true,
      en: "A psychology professor develops a scale to measure Chinese college students' academic stress. Students complete it twice, and scores are very similar. However, most items ask about sleep habits rather than academic stress. Which statement is most accurate?",
      zh: "教授编制量表测量中国大学生的学业压力。学生两次作答分数很接近，但大多数题目问的是睡眠习惯而非学业压力。哪句最准确？",
      o: ["The scale has high reliability but low validity", "The scale has low reliability and low validity", "The scale has low reliability but high validity", "The scale has high reliability and high validity"],
      oz: ["信度高、效度低", "信度低、效度低", "信度低、效度高", "信度高、效度高"],
      a: 0,
      why: "两次分数接近 = high reliability；题目测的是睡眠而非学业压力 = low validity。信度不等于效度。",
      src: "依据：课件《Intelligence》Slide 13–14。"
    },
    {
      id: "paper-25", ch: "clinical", examset: true,
      en: "A teenager who intensely fears gaining weight and persistently restricts food intake is showing symptoms most consistent with:",
      zh: "青少年极度害怕体重增加、长期限制进食，最符合：",
      o: ["Bulimia nervosa", "Anorexia nervosa", "Binge-eating disorder", "Obesity"],
      oz: ["神经性贪食症", "神经性厌食症", "暴食障碍", "肥胖"],
      a: 1,
      why: "Anorexia nervosa 的核心是害怕体重增加、限制进食、体重显著过低；bulimia 有暴食后补偿行为，binge-eating 无补偿。",
      src: "依据：课件《Motivated Behavior》Slide 17。"
    },
    {
      id: "paper-26", ch: "emotion", examset: true,
      en: "Which of the following best defines a \"microexpression\"?",
      zh: "下列哪项最好地定义了「微表情」？",
      o: ["A voluntary facial expression used to convey complex social information", "An expression that lasts for several seconds to ensure the observer notices it", "A brief, sudden emotional expression that is difficult for a person to control", "A localized facial movement involving only the lower mouth muscles"],
      oz: ["用来传达复杂社交信息的自主面部表情", "持续数秒以确保被注意到的表情", "短暂、突然、难以控制的情绪表情", "只涉及嘴部下方的局部面部动作"],
      a: 2,
      why: "Microexpression = very brief, sudden emotional expression，常难以自主控制，是行为观察情绪的一种线索。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 2。"
    },
    {
      id: "paper-27", ch: "emotion", examset: true,
      en: "A person is walking through a dark alley when they hear a sudden loud noise. If their sympathetic nervous system is activated, which of the following physical symptoms are they most likely to experience?",
      zh: "一个人走在暗巷里，突然听到巨响。若交感神经被激活，最可能出现哪种生理反应？",
      o: ["Stomach becomes more active", "Heart beats faster and they start sweating more", "A significant decrease in heart rate and breathing rate", "Pupils get smaller and mouth makes more saliva"],
      oz: ["胃活动增加", "心跳加快、出汗增多", "心率与呼吸率显著下降", "瞳孔缩小、唾液增多"],
      a: 1,
      why: "Sympathetic activation = fight-or-flight：心率、呼吸加快，出汗、瞳孔放大、消化受抑制；副交感才负责休息与消化。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 2。"
    },
    {
      id: "paper-28", ch: "clinical", examset: true,
      en: "Repeated handwashing to reduce anxiety reflects:",
      zh: "反复洗手以降低焦虑，反映的是：",
      o: ["Obsession", "Compulsion", "Mania", "Hallucination"],
      oz: ["强迫观念", "强迫行为", "躁狂", "幻觉"],
      a: 1,
      why: "Compulsion = 重复、几乎无法抗拒的行为或心理动作，用来降低焦虑；obsession 是闯入性想法。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 强迫症。"
    },
    {
      id: "paper-29", ch: "motivation", examset: true,
      en: "The body's tendency to maintain a stable level of hunger-related variables is known as:",
      zh: "身体维持饥饿相关变量稳定水平的倾向叫：",
      o: ["Reinforcement value", "Set point", "Intrinsic motivation", "Incentive regulation"],
      oz: ["强化价值", "设定点", "内在动机", "诱因调节"],
      a: 1,
      why: "Set point = 身体努力维持的某一变量水平（如体重、能量储备）；homeostasis 是更一般的稳定倾向。",
      src: "依据：课件《Motivated Behavior》Slide 12。"
    },
    {
      id: "paper-30", ch: "cognition", examset: true,
      en: "A gamer continues playing an extremely frustrating game because they already spent 50 hours trying to finish it. This BEST demonstrates:",
      zh: "玩家因为已经花了 50 小时而继续玩一个极其挫败的游戏。这最好说明：",
      o: ["Sunk Cost Effect", "Framing Effect", "Availability Heuristic", "Overconfidence"],
      oz: ["沉没成本效应", "框架效应", "易得性启发式", "过度自信"],
      a: 0,
      why: "Sunk cost effect = 因为已经投入的时间/金钱/努力而继续，即使继续并不理性。",
      src: "依据：课件《Cognition and Language》Slide 8。"
    },
    {
      id: "paper-31", ch: "intelligence", examset: true,
      en: "IQ scores have increased across generations in many countries, even when intelligence tests remain similar. Which explanation best reflects the Flynn effect?",
      zh: "许多国家的 IQ 分数逐代上升，即使智力测验保持相似。哪种解释最符合弗林效应？",
      o: ["Genetic changes have rapidly increased intelligence across generations", "Environmental changes have contributed to higher average IQ scores over time", "Individual IQ scores naturally increase as people become older", "Intelligence tests have become easier for newer generations to complete"],
      oz: ["遗传变化使智力逐代快速提高", "环境变化使平均 IQ 随时间上升", "个人 IQ 随年龄自然上升", "智力测验对新一代变得更容易"],
      a: 1,
      why: "Flynn effect 指平均 IQ 逐代上升，通常归因于环境改善（教育、营养、技术、抽象思维训练），不是基因快速变化。",
      src: "依据：课件《Intelligence》Slide 12。"
    },
    {
      id: "paper-32", ch: "intelligence", examset: true,
      en: "What is the main thing that IQ tests try to predict?",
      zh: "IQ 测验最主要想预测什么？",
      o: ["Mental health", "Social and emotional adjustment", "Performance in school", "Levels of brain activity"],
      oz: ["心理健康", "社会与情绪适应", "学校中的表现", "大脑活动水平"],
      a: 2,
      why: "IQ 测验最主要的效标是 school performance（学业表现），与成绩相关最高。",
      src: "依据：课件《Intelligence》Slide 6–14。"
    },
    {
      id: "paper-33", ch: "intelligence", examset: true,
      en: "What does Howard Gardner's theory of multiple intelligences claim?",
      zh: "加德纳的多元智能理论主张什么？",
      o: ["We have many types of intelligence that are independent.", "We have many types of intelligence that are closely related.", "Any task requires us to use all parts of the brain equally.", "The same genes that promote one type of intelligence promote them all."],
      oz: ["我们有许多种彼此独立的智力", "我们有许多种密切相关的智力", "任何任务都同等使用大脑所有部分", "促进一种智力的基因也促进所有智力"],
      a: 0,
      why: "Gardner 主张多种相对独立的智力（语言、逻辑数学、音乐、空间、身体动觉、人际、内省等），不是单一 g。",
      src: "依据：课程教材 Intelligence 章节；Gardner (1983)。"
    },
    {
      id: "paper-34", ch: "motivation", examset: true,
      en: "A WKU student continues studying despite feeling tired because she wants to earn admission to graduate school. Which theory best explains her behavior?",
      zh: "WKU 学生虽然疲惫仍继续学习，因为她想考上研究生。哪种理论最好解释？",
      o: ["Incentive theory", "Set-point theory", "Homeostasis theory", "Drive theory"],
      oz: ["诱因理论", "设定点理论", "稳态理论", "驱力理论"],
      a: 0,
      why: "她的行为由外部目标/结果（研究生录取）拉动，属于 incentive theory；驱力理论强调消除内部紧张。",
      src: "依据：课件《Motivated Behavior》Slide 3。"
    },
    {
      id: "paper-35", ch: "emotion", examset: true,
      en: "Why is the \"Guilt-knowledge test\" considered a more accurate alternative to the standard polygraph test?",
      zh: "为什么「犯罪知情测验」被认为比标准测谎仪更准确？",
      o: ["It utilizes more sophisticated brain-scanning technology rather than simple heart rate monitors.", "It asks questions that should be threatening only to someone who knows the specific, hidden facts of a crime.", "It ignores physiological arousal and focuses entirely on behavioral microexpressions.", "It requires the subject to remain in a state of exhaustion, which prevents them from lying effectively."],
      oz: ["它使用更复杂的脑扫描技术而非简单心率监测", "它问的问题只对知道犯罪隐藏细节的人有威胁", "它忽略生理唤醒，完全依赖微表情", "它要求被试保持疲惫以防说谎"],
      a: 1,
      why: "Guilty-knowledge test 问只有真凶知道的细节；无辜者对所有细节都无特别反应，真凶会对关键细节产生更强生理反应。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 10。"
    },
    {
      id: "paper-36", ch: "cognition", examset: true,
      en: "If you look at a complex scene, close your eyes for a second, and look again, you probably won't notice a small difference in the scene. What is this phenomenon called?",
      zh: "看一个复杂场景，闭眼一秒再看，可能察觉不到场景里的小变化。这叫什么？",
      o: ["Change blindness", "Spreading activation", "Functional fixedness", "Choice blindness"],
      oz: ["变化盲视", "扩散激活", "功能固着", "选择盲视"],
      a: 0,
      why: "Change blindness = 未能察觉场景中某部分的变化，因为注意有限且变化未被编码。",
      src: "依据：课件《Cognition and Language》Slide 4。"
    },
    {
      id: "paper-37", ch: "emotion", examset: true,
      en: "What is \"subjective well-being\"?",
      zh: "什么是「主观幸福感」？",
      o: ["The ratio of pleasure to displeasure that someone feels at a given moment", "The feeling that one's life is satisfying and meaningful", "The average health and wealth of a community", "The amount of synaptic activity in brain areas responsible for reward"],
      oz: ["某时刻愉快与不愉快的比率", "觉得自己的生活令人满意且有意义的感受", "一个社区的平均健康与财富", "奖赏相关脑区的突触活动量"],
      a: 1,
      why: "Subjective well-being = 对自己生活愉快、有趣、满意且有意义的自我评价。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 11。"
    },
    {
      id: "paper-38", ch: "intelligence", examset: true,
      en: "According to g-factor theory, what does the \"g\" factor represent?",
      zh: "按 g 因素理论，g 代表什么？",
      o: ["A learned strategy that improves performance through repeated practice", "A general mental ability that influences performance across cognitive tasks", "A specific skill that affects performance within one type of ability", "A personality trait that determines motivation during testing"],
      oz: ["通过重复练习提高表现的学习策略", "影响多种认知任务表现的一般心理能力", "只影响某一类能力的特定技能", "决定考试动机的人格特质"],
      a: 1,
      why: "g = general intelligence，影响多种认知任务的共同一般能力；s 是特定领域的特殊能力。",
      src: "依据：课件《Intelligence》Slide 3。"
    },
    {
      id: "paper-39", ch: "motivation", examset: true,
      en: "Which hormone do fat cells release to decrease appetite?",
      zh: "脂肪细胞释放哪种激素来降低食欲？",
      o: ["Glucagon", "Leptin", "Epinephrine", "Ghrelin"],
      oz: ["胰高血糖素", "瘦素", "肾上腺素", "胃饥饿素"],
      a: 1,
      why: "Leptin 由脂肪细胞按脂肪量释放，降低食欲；ghrelin 是胃部分泌的促食欲激素。",
      src: "依据：课件《Motivated Behavior》Slide 12。"
    },
    {
      id: "paper-40", ch: "motivation", examset: true,
      en: "What is a primary problem with using checklists to measure stress?",
      zh: "用清单测量压力有什么主要问题？",
      o: ["They are only available in English", "They are too easy to fill out", "They only list unpleasant events", "They assume that many small stressors add up to the same as one large stressor"],
      oz: ["只有英文版", "太容易填写", "只列出不愉快事件", "假设许多小压力源相加等于一个大压力源"],
      a: 3,
      why: "压力清单的严重问题之一是假设小压力源可以简单相加，忽略事件的意义、可控性与个体差异。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 14。"
    },
    {
      id: "paper-41", ch: "motivation", examset: true,
      en: "Compared with hunger, sexual motivation differs because:",
      zh: "与饥饿动机相比，性动机的不同在于：",
      o: ["It cannot be inhibited or controlled voluntarily.", "It never involves physiological factors.", "A suitable partner often plays a critical role.", "It requires deprivation."],
      oz: ["它不能被自主抑制或控制", "它完全不涉及生理因素", "合适的伴侣常起关键作用", "它需要剥夺"],
      a: 2,
      why: "性动机常需要合适伴侣；饥饿不需要他人。性动机也可被抑制，且涉及生理因素。",
      src: "依据：课件《Motivated Behavior》Slide 19。"
    },
    {
      id: "paper-42", ch: "emotion", examset: true,
      en: "A student notices that her heart is racing and her hands are shaking after seeing a snake. She then experiences fear. This sequence is most consistent with:",
      zh: "学生看到蛇后先察觉心跳加速、手发抖，然后才感到恐惧。这个顺序最符合：",
      o: ["James-Lange theory", "Schachter and Singer theory", "Psychoanalytic theory", "Social learning theory"],
      oz: ["詹姆斯—兰格理论", "沙赫特—辛格理论", "精神分析理论", "社会学习理论"],
      a: 0,
      why: "James-Lange：先有身体变化，对身体变化的知觉产生情绪感受；顺序是 body → feeling。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 4。"
    },
    {
      id: "paper-43", ch: "emotion", examset: true,
      en: "A student trips while walking into class and everyone looks at her. She immediately feels uncomfortable and self-conscious. Which emotion is most likely?",
      zh: "学生走进教室时绊倒，所有人都看着她。她立刻感到不自在、难为情。最可能是哪种情绪？",
      o: ["Shock", "Embarrassment", "Contempt", "Disgust"],
      oz: ["震惊", "尴尬", "轻蔑", "厌恶"],
      a: 1,
      why: "Embarrassment = 对犯错、成为注意中心或「尴尬处境」的反应；不是震惊、轻蔑或厌恶。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 8。"
    },
    {
      id: "paper-44", ch: "intelligence", examset: true,
      en: "What is the intention behind the Raven's Progressive Matrices?",
      zh: "瑞文推理测验的设计目的是什么？",
      o: ["To measure intelligence while also determining the factors that influence it", "To measure strengths and weaknesses on a variety of specialized intellectual skills", "To measure intelligence with as little cultural influence as possible", "To measure intelligence and personality at the same time"],
      oz: ["测量智力并确定影响智力的因素", "测量多种专门智力技能的强弱", "尽可能少受文化影响地测量智力", "同时测量智力与人格"],
      a: 2,
      why: "Progressive matrices 只用图形、不用语言或事实知识，是最广泛使用的 culture-reduced test。",
      src: "依据：课件《Intelligence》Slide 9。"
    },
    {
      id: "paper-45", ch: "clinical", examset: true,
      en: "Which definition best describes abnormal behavior?",
      zh: "哪种定义最好地描述异常行为？",
      o: ["A personal pattern of behavior that differs from social expectations without impairment", "A clinically significant disturbance in thinking, emotion regulation, or behavior linked to psychological dysfunction", "A temporary emotional response to stressful events that occurs during everyday life experiences", "A characteristic way of responding to situations shaped mainly by culture and learning"],
      oz: ["偏离社会期望但没有功能受损的个人行为模式", "与心理功能失调相关的、临床显著的思维、情绪调节或行为紊乱", "日常生活中对压力事件的暂时情绪反应", "主要由文化与学习塑造的典型反应方式"],
      a: 1,
      why: "异常行为的关键是 clinically significant disturbance + dysfunction/distress，而不是单纯「与众不同」或暂时情绪反应。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR。"
    },
    {
      id: "paper-46", ch: "cognition", examset: true,
      en: "Why do people experience the Stroop effect when naming the ink color of a word?",
      zh: "为什么人们在说出单词墨水颜色时会经历斯特鲁普效应？",
      o: ["Ink colors and word meanings are processed independently", "The meaning of words is processed more automatically than ink colors", "Ink colors and word meanings are processed at equal speed", "Ink colors are processed more automatically than word meanings"],
      oz: ["墨水颜色与词义独立加工", "词义比墨水颜色加工得更自动化", "墨水颜色与词义加工速度相同", "墨水颜色比词义加工得更自动化"],
      a: 1,
      why: "阅读高度自动化，词义会干扰「说颜色」的任务，因此读词更快、更难抑制。",
      src: "依据：课件《Cognition and Language》Slide 4。"
    },
    {
      id: "paper-47", ch: "cognition", examset: true,
      en: "A Chinese undergraduate briefly sees a letter flashed on a screen. The student identifies it more accurately when it appears within a word than when it appears alone. Which concept best explains this finding?",
      zh: "中国本科生短暂看屏幕上闪过的字母。字母在单词中比单独出现时识别得更准确。哪个概念最好解释？",
      o: ["Top-down processing because expectations guide interpretation", "Word superiority effect because letters are recognized better within words", "Selective attention because attention improves processing efficiency", "Bottom-up processing because perception depends on sensory input"],
      oz: ["自上而下加工，因为预期引导解释", "词优效应，因为字母在单词中识别更好", "选择性注意，因为注意提高加工效率", "自下而上加工，因为知觉依赖感觉输入"],
      a: 1,
      why: "Word-superiority effect = 同一个字母在单词中比单独呈现时更容易被正确识别。",
      src: "依据：课件《Cognition and Language》Slide 11。"
    },
    {
      id: "paper-48", ch: "clinical", examset: true,
      en: "What is meant by a \"compulsion\"?",
      zh: "「强迫行为」指什么？",
      o: ["A belief that is strongly held despite a lack of evidence for it", "A repetitive, almost irresistible action", "A repetitive, unwanted thought", "A fear that interferes with everyday life"],
      oz: ["缺乏证据仍坚信的信念", "重复、几乎无法抗拒的行为", "重复、不想要的想法", "妨碍日常生活的恐惧"],
      a: 1,
      why: "Compulsion = 重复、几乎无法抗拒的行为或心理动作；obsession 是重复、闯入性的想法。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR。"
    },
    {
      id: "paper-49", ch: "intelligence", examset: true,
      en: "Fluid intelligence refers to what?",
      zh: "流体智力指什么？",
      o: ["Abilities that increase and decrease from time to time", "Reasoning and solving new problems", "Expertise in a field that one has studied or practiced", "The tendency for IQ scores to increase from one generation to the next"],
      oz: ["会随时增减的能力", "推理与解决新问题", "在某一领域学习或练习出的专长", "IQ 分数逐代上升的趋势"],
      a: 1,
      why: "Fluid intelligence = 推理、使用信息、解决新问题的能力；crystallized 是积累的知识与专长。",
      src: "依据：课件《Intelligence》Slide 5。"
    },
    {
      id: "paper-50", ch: "emotion", examset: true,
      en: "What is a major limitation of using self-reports to measure emotions?",
      zh: "用自我报告测量情绪的主要局限是什么？",
      o: ["They are too expensive", "They require special machinery", "Their accuracy is limited", "They take too much time"],
      oz: ["太贵", "需要特殊仪器", "准确性有限", "太耗时"],
      a: 2,
      why: "Self-report 依赖个体对自己情绪的描述，受记忆、社会赞许性与表达能力的限制，准确性有限。",
      src: "依据：课件《Emotions, Stress, and Health》Slide 2。"
    }
  ];

  window.QUESTIONS.push.apply(window.QUESTIONS, P);
})();
