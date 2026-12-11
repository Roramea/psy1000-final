/* PSY1000 · 教材 Ch14 Personality（课程 deck 未单列，按标准人格心理学考点补）
 * 双语选择题；每题带中文原因与依据。
 */
(function () {
  "use strict";

  window.CHAPTERS.push({
    id: "personality",
    en: "Personality",
    zh: "人格"
  });

  var P = [
    {
      id: "personality-1", ch: "personality", past: false,
      en: "In psychology, personality refers to:",
      zh: "心理学中的人格（personality）指：",
      o: ["A person's relatively consistent pattern of behavior, thoughts, and emotions", "A person's score on an intelligence test", "The way a person performs in a single situation", "A person's physical appearance"],
      oz: ["一个人相对稳定的行为、想法与情绪模式", "一个人在智力测验上的分数", "一个人在单一情境中的表现", "一个人的外貌"],
      a: 0,
      why: "Personality = 个体相对一致、跨情境的行为、思想与情绪模式；不是单一情境的反应，也不是智力或外貌。",
      src: "依据：课程教材 Personality 章节；Allport (1937) 人格定义。"
    },
    {
      id: "personality-2", ch: "personality", past: false,
      en: "According to Freud, which structure operates on the pleasure principle and seeks immediate gratification?",
      zh: "按弗洛伊德，哪个结构遵循快乐原则、追求即时满足？",
      o: ["The id", "The ego", "The superego", "The collective unconscious"],
      oz: ["本我", "自我", "超我", "集体无意识"],
      a: 0,
      why: "Id（本我）遵循 pleasure principle，追求本能冲动与即时满足；ego 遵循 reality principle，superego 代表道德。",
      src: "依据：课程教材 Personality 章节；Freud (1923) The Ego and the Id。"
    },
    {
      id: "personality-3", ch: "personality", past: false,
      en: "Which Freudian structure follows the reality principle and mediates between the id and superego?",
      zh: "哪个弗洛伊德结构遵循现实原则，在本我与超我之间协调？",
      o: ["The id", "The ego", "The superego", "The persona"],
      oz: ["本我", "自我", "超我", "人格面具"],
      a: 1,
      why: "Ego（自我）遵循 reality principle，在 id 的冲动、superego 的道德要求与外部现实之间协调。",
      src: "依据：课程教材 Personality 章节；Freud (1923)。"
    },
    {
      id: "personality-4", ch: "personality", past: false,
      en: "The superego is best described as:",
      zh: "超我（superego）最好描述为：",
      o: ["The source of biological instincts", "The part that represents internalized morals and ideals", "The part that tests reality", "The part that stores procedural memories"],
      oz: ["生物本能的来源", "内化的道德与理想", "检验现实的部分", "储存程序性记忆的部分"],
      a: 1,
      why: "Superego = 内化的社会规范、道德与理想（conscience + ego-ideal），对本我冲动施加道德约束。",
      src: "依据：课程教材 Personality 章节；Freud (1923)。"
    },
    {
      id: "personality-5", ch: "personality", past: false,
      en: "A man who cannot remember a traumatic childhood event is using which defense mechanism?",
      zh: "一个人想不起创伤性童年事件，他在使用哪种防御机制？",
      o: ["Repression", "Projection", "Displacement", "Reaction formation"],
      oz: ["压抑", "投射", "置换", "反向形成"],
      a: 0,
      why: "Repression（压抑）= 把威胁性的想法、记忆或冲动排除在意识之外；不是投射（推给别人）或置换（转向安全对象）。",
      src: "依据：课程教材 Personality 章节；Freud 的防御机制。"
    },
    {
      id: "personality-6", ch: "personality", past: false,
      en: "A student who feels hostile toward a teacher accuses the teacher of hating students. This is:",
      zh: "学生对老师有敌意，却说是老师讨厌学生。这是：",
      o: ["Projection", "Repression", "Rationalization", "Sublimation"],
      oz: ["投射", "压抑", "合理化", "升华"],
      a: 0,
      why: "Projection（投射）= 把自己不可接受的冲动/情绪归到别人身上，从而减轻焦虑。",
      src: "依据：课程教材 Personality 章节；Freud 的防御机制。"
    },
    {
      id: "personality-7", ch: "personality", past: false,
      en: "After being angry at his boss, a man goes home and yells at his dog. This is:",
      zh: "被老板激怒后，男人回家对狗大吼。这是：",
      o: ["Displacement", "Projection", "Denial", "Regression"],
      oz: ["置换", "投射", "否认", "退行"],
      a: 0,
      why: "Displacement（置换）= 把不能直接对原对象表达的情绪转向更安全的对象（老板→狗）。",
      src: "依据：课程教材 Personality 章节；Freud 的防御机制。"
    },
    {
      id: "personality-8", ch: "personality", past: false,
      en: "A person who feels strong attraction toward someone yet insists that the person is disgusting is using:",
      zh: "一个人强烈被某人吸引，却坚持说对方很恶心。这是：",
      o: ["Reaction formation", "Sublimation", "Projection", "Rationalization"],
      oz: ["反向形成", "升华", "投射", "合理化"],
      a: 0,
      why: "Reaction formation（反向形成）= 表现出与真实冲动相反的态度/行为，以压抑不可接受的冲动。",
      src: "依据：课程教材 Personality 章节；Freud 的防御机制。"
    },
    {
      id: "personality-9", ch: "personality", past: false,
      en: "A student fails an exam and says, 'The test was unfair and the teacher explained nothing.' This is:",
      zh: "学生考砸后说「题不公平、老师什么都没讲」。这是：",
      o: ["Rationalization", "Repression", "Displacement", "Identification"],
      oz: ["合理化", "压抑", "置换", "认同"],
      a: 0,
      why: "Rationalization（合理化）= 用看似合理的解释掩盖真实原因，保护自尊。",
      src: "依据：课程教材 Personality 章节；Freud 的防御机制。"
    },
    {
      id: "personality-10", ch: "personality", past: false,
      en: "Which is NOT one of the Big Five personality dimensions?",
      zh: "下列哪项不属于大五人格维度？",
      o: ["Openness to experience", "Conscientiousness", "Intelligence", "Neuroticism"],
      oz: ["开放性", "尽责性", "智力", "神经质"],
      a: 2,
      why: "Big Five = openness, conscientiousness, extraversion, agreeableness, neuroticism（OCEAN）；intelligence 属于能力/智力，不是人格维度。",
      src: "依据：课程教材 Personality 章节；McCrae & Costa (1987) 五因素模型。"
    },
    {
      id: "personality-11", ch: "personality", past: false,
      en: "A person who is organized, dependable, and self-disciplined scores high on:",
      zh: "有条理、可靠、自律的人，在哪个维度上得分高？",
      o: ["Conscientiousness", "Openness", "Agreeableness", "Extraversion"],
      oz: ["尽责性", "开放性", "宜人性", "外向性"],
      a: 0,
      why: "Conscientiousness（尽责性）= 有条理、负责、自律、目标导向。",
      src: "依据：课程教材 Personality 章节；McCrae & Costa (1987)。"
    },
    {
      id: "personality-12", ch: "personality", past: false,
      en: "A person who is sociable, assertive, and seeks stimulation is high in:",
      zh: "爱社交、果断、寻求刺激的人，在哪个维度上高？",
      o: ["Extraversion", "Neuroticism", "Conscientiousness", "Openness"],
      oz: ["外向性", "神经质", "尽责性", "开放性"],
      a: 0,
      why: "Extraversion = 外向、健谈、果断、喜欢刺激与社交；其反面是 introversion。",
      src: "依据：课程教材 Personality 章节；McCrae & Costa (1987)。"
    },
    {
      id: "personality-13", ch: "personality", past: false,
      en: "Neuroticism is best described as the tendency to:",
      zh: "神经质（neuroticism）最好描述为：",
      o: ["Experience negative emotions such as anxiety and moodiness", "Be imaginative and curious", "Be cooperative and trusting", "Be organized and disciplined"],
      oz: ["体验焦虑、情绪波动等负面情绪的倾向", "富有想象力和好奇心", "合作、信任他人", "有条理、自律"],
      a: 0,
      why: "Neuroticism = 情绪不稳定、易焦虑、易沮丧、情绪波动大；不是开放性、宜人性或尽责性。",
      src: "依据：课程教材 Personality 章节；McCrae & Costa (1987)。"
    },
    {
      id: "personality-14", ch: "personality", past: false,
      en: "Eysenck's trait model primarily used which two dimensions?",
      zh: "艾森克的特质模型主要使用哪两个维度？",
      o: ["Extraversion and neuroticism", "Openness and conscientiousness", "Masculinity and femininity", "Optimism and pessimism"],
      oz: ["外向性与神经质", "开放性与尽责性", "男性化与女性化", "乐观与悲观"],
      a: 0,
      why: "Eysenck 最初用 extraversion–introversion 与 neuroticism–stability 两个维度，后来加入 psychoticism。",
      src: "依据：课程教材 Personality 章节；Eysenck (1967)。"
    },
    {
      id: "personality-15", ch: "personality", past: false,
      en: "Allport called a trait that dominates and defines a person's entire life a:",
      zh: "奥尔波特把支配并定义一个人整个人生的特质称为：",
      o: ["Cardinal trait", "Central trait", "Secondary trait", "Common trait"],
      oz: ["首要特质", "中心特质", "次要特质", "共同特质"],
      a: 0,
      why: "Allport：cardinal trait 支配整个人格（如「吝啬鬼」）；central traits 是日常描述用的 5–10 个核心特质；secondary traits 只在特定情境出现。",
      src: "依据：课程教材 Personality 章节；Allport (1937)。"
    },
    {
      id: "personality-16", ch: "personality", past: false,
      en: "Cattell used factor analysis to identify how many basic personality factors?",
      zh: "卡特尔用因素分析识别出多少个基本人格因素？",
      o: ["3", "5", "16", "100"],
      oz: ["3", "5", "16", "100"],
      a: 2,
      why: "Cattell 的 16PF 提出 16 个基本人格因素；Eysenck 是 3 个，Big Five 是 5 个。",
      src: "依据：课程教材 Personality 章节；Cattell (1946) 16PF。"
    },
    {
      id: "personality-17", ch: "personality", past: false,
      en: "The person-situation debate concerns:",
      zh: "人格—情境之争（person-situation debate）讨论：",
      o: ["Whether behavior is more consistent across situations or varies with the situation", "Whether personality is inherited or learned", "Whether tests are reliable or valid", "Whether Freud was right about the unconscious"],
      oz: ["行为是跨情境更一致，还是随情境变化", "人格是遗传还是习得", "测验是信度还是效度问题", "弗洛伊德的无意识理论是否正确"],
      a: 0,
      why: "Person-situation debate 争论人格特质跨情境的稳定性 vs 情境对行为的塑造；现代观点多采 interactionism（两者交互）。",
      src: "依据：课程教材 Personality 章节；Mischel (1968) 与后续交互作用论。"
    },
    {
      id: "personality-18", ch: "personality", past: false,
      en: "A person who believes that outcomes depend mainly on their own efforts has:",
      zh: "认为结果主要取决于自己努力的人，具有：",
      o: ["An internal locus of control", "An external locus of control", "High neuroticism", "Low self-efficacy"],
      oz: ["内部控制点", "外部控制点", "高神经质", "低自我效能"],
      a: 0,
      why: "Internal locus of control（内部控制点）= 相信结果由自己的行为/努力决定；external 则归因于运气、他人或环境。",
      src: "依据：课程教材 Personality 章节；Rotter (1966) locus of control。"
    },
    {
      id: "personality-19", ch: "personality", past: false,
      en: "Self-efficacy is:",
      zh: "自我效能（self-efficacy）是：",
      o: ["One's belief in one's ability to succeed at a specific task", "The degree to which a person values a reward", "A stable, inherited personality trait", "The tendency to blame others for failure"],
      oz: ["对自己能完成某项任务的能力信念", "一个人对奖励的重视程度", "稳定、遗传的人格特质", "把失败归咎他人的倾向"],
      a: 0,
      why: "Self-efficacy = 对自己在特定任务上能成功的信念；它影响是否尝试、坚持多久。",
      src: "依据：课程教材 Personality 章节；Bandura (1997) Self-Efficacy。"
    },
    {
      id: "personality-20", ch: "personality", past: false,
      en: "Rogers believed that psychological health requires:",
      zh: "罗杰斯认为心理健康需要：",
      o: ["Unconditional positive regard and congruence between self-concept and experience", "Strict punishment of undesirable behavior", "Suppression of unconscious impulses", "High scores on the MMPI"],
      oz: ["无条件积极关注，以及自我概念与经验的一致性", "严格惩罚不良行为", "压抑无意识冲动", "MMPI 高分"],
      a: 0,
      why: "Rogers 的人本主义：无条件积极关注（unconditional positive regard）与 congruence（自我概念、经验、表达一致）促进健康成长。",
      src: "依据：课程教材 Personality 章节；Rogers (1961) On Becoming a Person。"
    },
    {
      id: "personality-21", ch: "personality", past: false,
      en: "Maslow's concept of self-actualization refers to:",
      zh: "马斯洛的自我实现（self-actualization）指：",
      o: ["Fulfilling one's potential and becoming all one can be", "Satisfying hunger and safety needs", "Conforming to social expectations", "Avoiding all stress"],
      oz: ["发挥潜能、成为自己能成为的人", "满足饥饿与安全需要", "顺从社会期望", "避免所有压力"],
      a: 0,
      why: "Self-actualization 是 Maslow 需要层次的最高层：发挥潜能、实现个人理想。",
      src: "依据：课程教材 Personality 章节；Maslow (1943, 1970)。"
    },
    {
      id: "personality-22", ch: "personality", past: false,
      en: "The Rorschach Inkblot Test is an example of a:",
      zh: "罗夏墨迹测验属于：",
      o: ["Projective test", "Self-report inventory", "Achievement test", "Intelligence test"],
      oz: ["投射测验", "自陈量表", "成就测验", "智力测验"],
      a: 0,
      why: "Rorschach 让受测者解释模糊墨迹，属于 projective test；MMPI 才是 self-report inventory。",
      src: "依据：课程教材 Personality 章节；Rorschach (1921)。"
    },
    {
      id: "personality-23", ch: "personality", past: false,
      en: "The MMPI is a:",
      zh: "MMPI 是一种：",
      o: ["Self-report personality inventory with validity scales", "Projective inkblot test", "Measure of fluid intelligence", "Behavioral observation checklist"],
      oz: ["带效度量表的自陈人格问卷", "投射墨迹测验", "流体智力测验", "行为观察清单"],
      a: 0,
      why: "MMPI（Minnesota Multiphasic Personality Inventory）是自陈人格问卷，含 validity scales 检测作答态度/夸大/掩饰。",
      src: "依据：课程教材 Personality 章节；Hathaway & McKinley (1943) MMPI。"
    },
    {
      id: "personality-24", ch: "personality", past: false,
      en: "The Barnum effect is the tendency to:",
      zh: "巴纳姆效应（Barnum effect）是指：",
      o: ["Accept vague, general personality descriptions as uniquely accurate for oneself", "Overestimate one's own intelligence", "Conform to a group's incorrect judgment", "Remember the first trait in a list"],
      oz: ["把模糊、笼统的人格描述当成特别准确地适用于自己", "高估自己的智力", "顺从群体的错误判断", "记住列表中的第一个特质"],
      a: 0,
      why: "Barnum effect = 模糊、普遍适用的描述（如星座、算命）被个人认为「说的就是我」，是人格测验解释的常见陷阱。",
      src: "依据：课程教材 Personality 章节；Forer (1949) Barnum effect。"
    }
  ];

  window.QUESTIONS.push.apply(window.QUESTIONS, P);
})();
