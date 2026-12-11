/* PSY1000 Final · bilingual MCQ bank
 * Source: PSY1000 lecture decks (What is Psychology, Scientific Methods,
 * Biological Psychology, Sensation & Perception, Development, Learning,
 * Memory, Cognition & Language, Intelligence, Motivated Behavior,
 * Emotions/Stress/Health, Social Psychology).
 * Format: q.en / q.zh, o[] English options, oz[] Chinese options, a = index, why = Chinese explanation.
 */
window.CHAPTERS = [
  { id: "intro",       en: "What Is Psychology",       zh: "心理学导论" },
  { id: "methods",     en: "Scientific Methods",       zh: "科学方法" },
  { id: "bio",         en: "Biological Psychology",    zh: "生物心理学" },
  { id: "sensation",   en: "Sensation & Perception",   zh: "感觉与知觉" },
  { id: "development", en: "Development",              zh: "发展心理学" },
  { id: "learning",    en: "Learning",                 zh: "学习" },
  { id: "memory",      en: "Memory",                   zh: "记忆" },
  { id: "cognition",   en: "Cognition & Language",     zh: "认知与语言" },
  { id: "intelligence",en: "Intelligence",             zh: "智力" },
  { id: "motivation",  en: "Motivated Behavior",       zh: "动机行为" },
  { id: "emotion",     en: "Emotions, Stress & Health",zh: "情绪、压力与健康" },
  { id: "social",      en: "Social Psychology",        zh: "社会心理学" }
];

window.QUESTIONS = [
  /* ================= 1. What Is Psychology ================= */
  {
    id: "intro-1", ch: "intro",
    en: "Which statement best defines psychology as presented in the course?",
    zh: "按课程定义，下面哪句最准确地描述心理学？",
    o: ["The study of mental illness only", "The systematic study of behavior and experience", "The study of the brain's anatomy", "The study of personality types"],
    oz: ["只研究心理疾病", "对行为与经验的系统研究", "研究大脑解剖结构", "研究人格类型"],
    a: 1,
    why: "心理学 = the systematic study of behavior and experience。它既研究可直接观察的行为，也研究想法、感受、动机等看不见的经验。"
  },
  {
    id: "intro-2", ch: "intro",
    en: "The course lists three general statements about psychology. Which one is NOT among them?",
    zh: "课程给出关于心理学的三条总体陈述，哪一条不属于其中？",
    o: ["It depends", "Progress depends on good measurement", "Confidence should depend on the strength of the evidence", "All psychological traits are inherited"],
    oz: ["视情况而定", "进步取决于好的测量", "信心应取决于证据的强度", "所有心理特质都是遗传的"],
    a: 3,
    why: "三条是：it depends、progress depends on good measurement、confidence in the conclusion should depend on the strength of the evidence。遗传决定一切是错的。"
  },
  {
    id: "intro-3", ch: "intro",
    en: "Determinism is the idea that:",
    zh: "决定论（determinism）主张：",
    o: ["behavior is caused by a person's independent decisions", "everything that happens has a cause someone could observe or measure", "the mind is separate from the brain", "heredity matters more than environment"],
    oz: ["行为由个人独立决定", "发生的一切都有可观察、可测量的原因", "心灵与大脑分离", "遗传比环境更重要"],
    a: 1,
    why: "Determinism = 一切发生的事都有原因（可观察/测量）；相反的是 free will（行为由个人自主决定）。"
  },
  {
    id: "intro-4", ch: "intro",
    en: "Monism is the view that:",
    zh: "一元论（monism）认为：",
    o: ["the mind is separate from the brain but controls it", "conscious experience is inseparable from the physical brain", "behavior is entirely learned", "only observable behavior should be studied"],
    oz: ["心灵独立于大脑但控制大脑", "意识经验与物理大脑不可分割", "行为完全是习得的", "只应研究可观察行为"],
    a: 1,
    why: "Monism：mental activity is brain activity，意识经验离不开大脑。Dualism 才认为心灵独立于大脑。"
  },
  {
    id: "intro-5", ch: "intro",
    en: "The nature-nurture issue asks about:",
    zh: "先天—后天（nature-nurture）问题问的是：",
    o: ["how differences in behavior relate to heredity and environment", "whether the mind and brain are the same", "whether behavior is free or determined", "how to measure intelligence fairly"],
    oz: ["行为差异如何与遗传和环境相关", "心灵与大脑是否同一", "行为是自由还是被决定", "如何公平测量智力"],
    a: 0,
    why: "Nature-nurture = 行为差异在多大程度上来自遗传（heredity）与环境（environment）。"
  },
  {
    id: "intro-6", ch: "intro",
    en: "Wilhelm Wundt is known for:",
    zh: "冯特（Wilhelm Wundt）以什么闻名？",
    o: ["founding behaviorism", "establishing the first psychology laboratory in 1879", "creating the first IQ test", "founding psychoanalysis"],
    oz: ["创立行为主义", "1879 年建立第一个心理学实验室", "编制第一个智力测验", "创立精神分析"],
    a: 1,
    why: "Wundt 1879 年在莱比锡建立第一个心理学实验室，主张经验的基本元素是感觉与情感，用 introspection（内省）研究。"
  },
  {
    id: "intro-7", ch: "intro",
    en: "Edward Titchener's approach, which tried to describe the structures that compose the mind, is called:",
    zh: "铁钦纳（Titchener）试图描述构成心灵的结构，这一取向叫：",
    o: ["functionalism", "behaviorism", "structuralism", "humanistic psychology"],
    oz: ["机能主义", "行为主义", "结构主义", "人本主义"],
    a: 2,
    why: "Structuralism（结构主义）= 描述构成心灵的结构。James 的取向是 functionalism。"
  },
  {
    id: "intro-8", ch: "intro",
    en: "Who is considered the founder of American psychology and wrote The Principles of Psychology (1890)?",
    zh: "谁被视为美国心理学之父，并写了《心理学原理》（1890）？",
    o: ["William James", "John Watson", "Sigmund Freud", "Wilhelm Wundt"],
    oz: ["威廉·詹姆斯", "约翰·华生", "西格蒙德·弗洛伊德", "威廉·冯特"],
    a: 0,
    why: "William James 是美国心理学创始人，《The Principles of Psychology》(1890) 定义了许多至今仍主导心理学的问题。"
  },
  {
    id: "intro-9", ch: "intro",
    en: "Behaviorism, as represented by John B. Watson, emphasized:",
    zh: "华生（John B. Watson）代表的行为主义强调：",
    o: ["unconscious conflicts", "observable, measurable behavior rather than mental processes", "the structure of conscious experience", "evolutionary history of behavior"],
    oz: ["无意识冲突", "可观察、可测量的行为，而非心理过程", "意识经验的结构", "行为的进化史"],
    a: 1,
    why: "Behaviorism 只关注 observable, measurable behaviors，不研究 mental processes。"
  },
  {
    id: "intro-10", ch: "intro",
    en: "Research that seeks theoretical knowledge for its own sake is called:",
    zh: "为理论本身而追求知识的研究叫：",
    o: ["applied research", "basic research", "action research", "case research"],
    oz: ["应用研究", "基础研究", "行动研究", "个案研究"],
    a: 1,
    why: "Basic research 追求理论知识本身；applied research 解决实际问题。"
  },
  {
    id: "intro-11", ch: "intro",
    en: "Positive psychology is the study of:",
    zh: "积极心理学研究的是：",
    o: ["mental disorders and their treatment", "the predispositions and experiences that make people happy, productive, and successful", "how groups make decisions", "how neurons transmit impulses"],
    oz: ["心理障碍及其治疗", "让人快乐、高效、成功的倾向与经验", "群体如何决策", "神经元如何传导冲动"],
    a: 1,
    why: "Positive psychology = 研究使人 happy, productive, successful 的 predispositions and experiences。"
  },
  {
    id: "intro-12", ch: "intro",
    en: "Which mental health professional holds an MD plus a psychiatric residency?",
    zh: "哪种心理健康专业人员拥有医学博士（MD）并完成精神科住院医师培训？",
    o: ["clinical psychologist", "psychiatrist", "counseling psychologist", "psychoanalyst"],
    oz: ["临床心理学家", "精神科医生", "咨询心理学家", "精神分析师"],
    a: 1,
    why: "Psychiatrist = MD + psychiatric residency，本科后共约 8 年；clinical psychologist 通常是 PhD/PsyD。"
  },
  {
    id: "intro-13", ch: "intro",
    en: "A biopsychologist is most likely to study:",
    zh: "生物心理学家最可能研究：",
    o: ["how job opportunities affect distress", "the relationship between brain and behavior", "how to redesign an airplane cockpit", "how children learn in school"],
    oz: ["就业机会如何影响心理困扰", "大脑与行为的关系", "如何重新设计飞机驾驶舱", "儿童在学校如何学习"],
    a: 1,
    why: "Biopsychologist 研究 brain-behavior relationship，例如饥饿与饱腹的身体信号。"
  },

  /* ================= 2. Scientific Methods ================= */
  {
    id: "methods-1", ch: "methods",
    en: "Which is the correct sequence of a scientific study?",
    zh: "科学研究的正确顺序是：",
    o: ["Results → Hypothesis → Method → Interpretation", "Hypothesis → Method → Results → Interpretation", "Method → Results → Hypothesis → Interpretation", "Hypothesis → Results → Method → Interpretation"],
    oz: ["结果→假设→方法→解释", "假设→方法→结果→解释", "方法→结果→假设→解释", "假设→结果→方法→解释"],
    a: 1,
    why: "先提出 hypothesis，再用 method 收集数据，得到 results，最后 interpretation（支持或修改假设）。"
  },
  {
    id: "methods-2", ch: "methods",
    en: "Replicable results are data that:",
    zh: "可重复（replicable）的结果指：",
    o: ["are statistically significant", "anyone can obtain, at least approximately, by following the same procedures", "come from a very large sample", "support the researcher's hypothesis"],
    oz: ["达到统计显著", "任何人按同样程序都能（至少近似）得到", "来自很大的样本", "支持研究者的假设"],
    a: 1,
    why: "Replicable = 别人照同样程序也能得到（至少近似）的结果，这是科学证据可信的基础。"
  },
  {
    id: "methods-3", ch: "methods",
    en: "A meta-analysis does which of the following?",
    zh: "元分析（meta-analysis）做什么？",
    o: ["tests one participant in great depth", "combines results of many experiments, weighting each by number of participants", "observes people in their natural setting", "randomly assigns participants to groups"],
    oz: ["深入研究一名被试", "合并许多实验的结果，按被试人数加权", "在自然环境中观察人", "把被试随机分到各组"],
    a: 1,
    why: "Meta-analysis 把多个实验的结果合并，并按每项研究的 participants 数量加权，求总体平均效应。"
  },
  {
    id: "methods-4", ch: "methods",
    en: "A theory or hypothesis is falsifiable when:",
    zh: "一个理论或假设「可证伪」是指：",
    o: ["it has already been proven true", "it is stated clearly enough that we can see what evidence would count against it", "it is supported by the majority of people", "it cannot be tested"],
    oz: ["它已被证明为真", "它表述得足够清楚，能看出什么证据会否定它", "多数人支持它", "它无法被检验"],
    a: 1,
    why: "Falsifiable = 说得足够清楚、精确，能指出什么证据会 count against it。不可证伪的说法不算科学假设。"
  },
  {
    id: "methods-5", ch: "methods",
    en: "Parsimony means that, all else being equal, scientists prefer:",
    zh: "简约性（parsimony）意味着，在其他条件相同时，科学家偏好：",
    o: ["the theory with the most assumptions", "the theory that relies on simpler assumptions", "the newest theory", "the theory supported by famous researchers"],
    oz: ["假设最多的理论", "依赖更简单假设的理论", "最新的理论", "著名研究者支持的理论"],
    a: 1,
    why: "Parsimony（简约原则）= 其他条件相同，优先选择假设更简单、或与已接受理论一致的理论。"
  },
  {
    id: "methods-6", ch: "methods",
    en: "Which measure of central tendency is most affected by an extreme outlier?",
    zh: "哪种集中趋势指标最容易受极端异常值影响？",
    o: ["mean", "median", "mode", "range"],
    oz: ["平均数", "中位数", "众数", "全距"],
    a: 0,
    why: "Mean 把每个值都加进去，极端值会明显拉动它；median 只看中间位置，mode 只看出现次数。"
  },
  {
    id: "methods-7", ch: "methods",
    en: "The score that occurs with the greatest frequency is the:",
    zh: "出现频率最高的分数是：",
    o: ["mean", "median", "mode", "standard deviation"],
    oz: ["平均数", "中位数", "众数", "标准差"],
    a: 2,
    why: "Mode（众数）= the score that occurs with the greatest frequency。"
  },
  {
    id: "methods-8", ch: "methods",
    en: "In inferential statistics, a smaller p value means:",
    zh: "在推断统计中，p 值越小意味着：",
    o: ["the result is less impressive", "the result is more impressive because it is less likely by chance", "the sample is smaller", "the correlation is negative"],
    oz: ["结果更不重要", "结果更显著，因为更不可能是偶然", "样本更小", "相关是负的"],
    a: 1,
    why: "p 越小，结果由偶然造成的可能性越低，因而更 impressive。但近年心理学家也反对只看 p 值。"
  },
  {
    id: "methods-9", ch: "methods",
    en: "A 95% confidence interval is:",
    zh: "95% 置信区间是：",
    o: ["the range within which the true mean lies, with 95% certainty", "the range containing 95% of the raw scores", "the probability that the hypothesis is true", "the difference between the highest and lowest scores"],
    oz: ["真实均值有 95% 把握落在其中的范围", "包含 95% 原始分数的范围", "假设为真的概率", "最高分与最低分之差"],
    a: 0,
    why: "95% CI = 真实均值（true mean）有 95% 把握所在的区间，用区间估计代替单一 p 值判断。"
  },
  {
    id: "methods-10", ch: "methods",
    en: "A researcher defines happiness as 'the number of times a person smiles.' This is a(n):",
    zh: "研究者把幸福定义为「一个人微笑的次数」，这是：",
    o: ["conceptual definition", "operational definition", "correlational definition", "theoretical definition"],
    oz: ["概念定义", "操作定义", "相关定义", "理论定义"],
    a: 1,
    why: "Operational definition 把抽象变量变成可测量的具体操作；conceptual definition 只是概念描述（如 well-being and contentment）。"
  },
  {
    id: "methods-11", ch: "methods",
    en: "The main purpose of random assignment in an experiment is to:",
    zh: "实验中随机分配的主要目的是：",
    o: ["make the sample larger", "reduce preexisting differences between groups", "guarantee the hypothesis is true", "eliminate the need for a control group"],
    oz: ["扩大样本", "减少组间原有差异", "保证假设为真", "取消控制组的需要"],
    a: 1,
    why: "Random assignment 让被试随机进入实验组/控制组，平衡个体差异，使组间差异更可能来自自变量。"
  },
  {
    id: "methods-12", ch: "methods",
    en: "In an experiment on sleep and memory, the researcher manipulates hours of sleep and measures task performance. Hours of sleep is the:",
    zh: "在睡眠与记忆的实验中，研究者操纵睡眠时长、测量任务表现。睡眠时长是：",
    o: ["dependent variable", "independent variable", "control variable", "correlational variable"],
    oz: ["因变量", "自变量", "控制变量", "相关变量"],
    a: 1,
    why: "Independent variable = 被操纵的变量（睡眠时长）；dependent variable = 被测量的结果（任务表现）。"
  },
  {
    id: "methods-13", ch: "methods",
    en: "Which statement about correlation is correct?",
    zh: "关于相关，哪句正确？",
    o: ["Correlation implies causation", "Correlation does not imply causation", "A correlation of zero proves no relationship of any kind", "Correlations can only be positive"],
    oz: ["相关意味着因果", "相关不等于因果", "相关为零证明完全无关", "相关只能是正的"],
    a: 1,
    why: "Correlation ≠ causation。两个变量相关可能是第三变量造成，也可能方向相反。"
  },
  {
    id: "methods-14", ch: "methods",
    en: "Believing that two things are related because they are easy to associate, even when the evidence does not support it, is:",
    zh: "因为两件事容易联想就相信它们相关，即使证据不支持，这叫：",
    o: ["illusory correlation", "meta-analysis", "random assignment", "operational definition"],
    oz: ["错觉相关", "元分析", "随机分配", "操作定义"],
    a: 0,
    why: "Illusory correlation = 误以为两个变量有关（如少数群体与某行为），实际证据不足。"
  },
  {
    id: "methods-15", ch: "methods",
    en: "Telling participants what to expect and obtaining their agreement to continue is called:",
    zh: "告诉被试研究预期内容并取得其继续参与的同意，叫：",
    o: ["debriefing", "informed consent", "random assignment", "confidentiality"],
    oz: ["事后说明", "知情同意", "随机分配", "保密"],
    a: 1,
    why: "Informed consent = 参与者被告知可预期的情况并同意继续。Debriefing 是研究结束后说明。"
  },

  /* ================= 3. Biological Psychology ================= */
  {
    id: "bio-1", ch: "bio",
    en: "Glia cells support neurons by doing all of the following EXCEPT:",
    zh: "胶质细胞（glia）支持神经元，下列哪项不是它的功能？",
    o: ["insulating neurons", "synchronizing activity among neighboring neurons", "removing waste products", "conducting action potentials over long distances"],
    oz: ["绝缘神经元", "同步邻近神经元活动", "清除代谢废物", "沿长距离传导动作电位"],
    a: 3,
    why: "传导动作电位（action potential）是 neuron 的功能。Glia 负责绝缘、同步活动、清除废物等支持工作。"
  },
  {
    id: "bio-2", ch: "bio",
    en: "Neurons are cells that:",
    zh: "神经元是：",
    o: ["store glucose for the brain", "receive information and transmit it by conducting electrochemical impulses", "produce hormones", "insulate axons"],
    oz: ["为大脑储存葡萄糖", "接收信息并通过电化学冲动传递", "产生激素", "为轴突绝缘"],
    a: 1,
    why: "Neurons = 接收信息并通过 electrochemical impulses 传给其他细胞的神经系统细胞。"
  },
  {
    id: "bio-3", ch: "bio",
    en: "The all-or-none law states that an axon:",
    zh: "全或无定律（all-or-none law）指出，轴突：",
    o: ["cannot vary the strength or velocity of its action potentials", "fires more strongly for stronger stimuli", "can only fire once", "transmits graded potentials"],
    oz: ["不能改变动作电位的强度或速度", "刺激越强发放越强", "只能发放一次", "传导分级电位"],
    a: 0,
    why: "Action potential 沿轴突以恒定强度传导，不随距离衰减；轴突不能改变其强度或速度。"
  },
  {
    id: "bio-4", ch: "bio",
    en: "The bulge at the end of an axon from which it releases neurotransmitter is the:",
    zh: "轴突末端释放神经递质的膨大部分是：",
    o: ["dendrite", "terminal bouton", "myelin sheath", "synapse"],
    oz: ["树突", "终扣", "髓鞘", "突触"],
    a: 1,
    why: "Terminal bouton（终扣）= 轴突末端的膨大，从这里释放 neurotransmitter；synapse 是两神经元相接的部位。"
  },
  {
    id: "bio-5", ch: "bio",
    en: "Damage to dopamine pathways is most closely associated with:",
    zh: "多巴胺通路受损与哪种疾病最相关？",
    o: ["Parkinson's disease", "Alzheimer's disease", "multiple sclerosis", "epilepsy"],
    oz: ["帕金森病", "阿尔茨海默病", "多发性硬化", "癫痫"],
    a: 0,
    why: "Dopamine 的一条通路与运动有关，受损导致 Parkinson's disease；L-dopa 可增加多巴胺可用性。"
  },
  {
    id: "bio-6", ch: "bio",
    en: "GABA is best described as:",
    zh: "GABA 最好被描述为：",
    o: ["the brain's main excitatory transmitter", "the brain's main inhibitory transmitter", "a hormone released by the thyroid", "a pain-blocking endorphin"],
    oz: ["大脑主要的兴奋性递质", "大脑主要的抑制性递质", "甲状腺释放的激素", "阻断疼痛的内啡肽"],
    a: 1,
    why: "GABA = 大脑主要 inhibitory transmitter。抗焦虑药和抗癫痫药常增强 GABA 的活动。"
  },
  {
    id: "bio-7", ch: "bio",
    en: "Most antidepressant drugs work mainly by:",
    zh: "多数抗抑郁药主要通过什么起作用？",
    o: ["blocking histamine", "prolonging activity at serotonin synapses", "increasing dopamine reuptake", "stimulating endorphin receptors"],
    oz: ["阻断组胺", "延长血清素突触的活动", "增加多巴胺回收", "刺激内啡肽受体"],
    a: 1,
    why: "Most antidepressant drugs prolong activity at serotonin synapses（SSRI 即抑制回收）。"
  },
  {
    id: "bio-8", ch: "bio",
    en: "Antihistamines for allergies often cause drowsiness because they:",
    zh: "抗过敏的抗组胺药常引起困倦，因为它们：",
    o: ["block histamine, which increases arousal and alertness", "increase GABA reuptake", "stimulate dopamine receptors", "block serotonin receptors"],
    oz: ["阻断组胺，而组胺提高觉醒与警觉", "增加 GABA 回收", "刺激多巴胺受体", "阻断血清素受体"],
    a: 0,
    why: "Histamine 提高 arousal/alertness；antihistamines 阻断它，所以会让人想睡。"
  },
  {
    id: "bio-9", ch: "bio",
    en: "Morphine and heroin produce their effects mainly by:",
    zh: "吗啡和海洛因主要如何产生作用？",
    o: ["blocking dopamine receptors", "stimulating endorphin synapses", "increasing serotonin reuptake", "facilitating GABA"],
    oz: ["阻断多巴胺受体", "刺激内啡肽突触", "增加血清素回收", "促进 GABA"],
    a: 1,
    why: "Opiates（morphine, heroin）stimulate endorphin synapses，从而减痛并产生欣快感。"
  },
  {
    id: "bio-10", ch: "bio",
    en: "Cocaine increases energy and alertness mainly because it:",
    zh: "可卡因提高精力与警觉，主要因为它：",
    o: ["decreases reuptake of dopamine, prolonging its effects", "blocks acetylcholine receptors", "increases GABA activity", "stimulates serotonin type 2 receptors"],
    oz: ["减少多巴胺回收，延长其作用", "阻断乙酰胆碱受体", "增强 GABA 活动", "刺激血清素 2 型受体"],
    a: 0,
    why: "Cocaine decreases reuptake of dopamine，使多巴胺在突触中停留更久。"
  },
  {
    id: "bio-11", ch: "bio",
    en: "Alcohol's relaxing and disinhibiting effects are mainly due to its facilitation of:",
    zh: "酒精的放松与去抑制效果，主要因为它促进了：",
    o: ["dopamine", "GABA", "histamine", "endorphins"],
    oz: ["多巴胺", "GABA", "组胺", "内啡肽"],
    a: 1,
    why: "Alcohol facilitates effects of GABA（抑制性递质），因此放松、降低抑制、损害记忆与判断。"
  },
  {
    id: "bio-12", ch: "bio",
    en: "The corpus callosum is:",
    zh: "胼胝体（corpus callosum）是：",
    o: ["a set of axons connecting the left and right hemispheres", "the outer covering of the forebrain", "a gland that releases hormones", "the area where the optic nerve exits the eye"],
    oz: ["连接左右半球的轴突束", "前脑的外层覆盖", "释放激素的腺体", "视神经离开眼睛的部位"],
    a: 0,
    why: "Corpus callosum = 连接左右大脑皮层半球的 axons，两半球不断交换信息。"
  },
  {
    id: "bio-13", ch: "bio",
    en: "In most people, language is controlled mainly by the:",
    zh: "在多数人中，语言主要由哪侧控制？",
    o: ["left hemisphere", "right hemisphere", "cerebellum", "medulla"],
    oz: ["左半球", "右半球", "小脑", "延髓"],
    a: 0,
    why: "多数人语言在左半球；右半球更负责空间关系与情绪表情的解读。"
  },
  {
    id: "bio-14", ch: "bio",
    en: "Epigenetics deals with:",
    zh: "表观遗传学（epigenetics）研究：",
    o: ["changes in gene expression due to environment without changing DNA sequence", "random mutations in DNA", "the number of chromosomes a person has", "how hormones travel in the blood"],
    oz: ["环境引起基因表达改变而不改变 DNA 序列", "DNA 的随机突变", "一个人的染色体数量", "激素如何在血液中运输"],
    a: 0,
    why: "Epigenetics = 环境因素改变 gene expression，但不修改 DNA sequence。"
  },
  {
    id: "bio-15", ch: "bio",
    en: "The multiplier effect refers to:",
    zh: "乘数效应（multiplier effect）指：",
    o: ["a small initial advantage leads to experiences that magnify it", "each gene multiplies into many traits", "neurons multiply during adulthood", "stress multiplies the risk of all diseases"],
    oz: ["最初的小优势带来经历，从而放大该优势", "每个基因变成许多特质", "成年后神经元增殖", "压力放大所有疾病风险"],
    a: 0,
    why: "Multiplier effect = 可能来自遗传的小优势，引发后续经历，把优势越放越大。"
  },

  /* ================= 4. Sensation and Perception ================= */
  {
    id: "sensation-1", ch: "sensation",
    en: "Vision occurs when:",
    zh: "视觉发生在：",
    o: ["sight rays leave the eyes and reach objects", "light rays strike the retina and cells send messages to the brain", "the lens sends images directly to the cortex", "the iris converts light into sound"],
    oz: ["视线从眼睛射出到达物体", "光线打到视网膜，细胞向大脑发消息", "晶状体把图像直接送到皮层", "虹膜把光变成声音"],
    a: 1,
    why: "视觉不是眼睛发射视线；是 light rays 打到视网膜（retina），感光细胞再把信号传给大脑。"
  },
  {
    id: "sensation-2", ch: "sensation",
    en: "Receptors are:",
    zh: "感受器（receptors）是：",
    o: ["specialized cells that convert environmental energies into signals for the nervous system", "glands that release hormones", "areas of the brain that store memories", "muscles that control the pupil"],
    oz: ["把环境能量转换为神经系统信号的特化细胞", "释放激素的腺体", "大脑储存记忆的区域", "控制瞳孔的肌肉"],
    a: 0,
    why: "Receptors = specialized cells，把环境能量（光、声、化学物质等）转换成 nervous system signals。"
  },
  {
    id: "sensation-3", ch: "sensation",
    en: "The blind spot is the retinal area where:",
    zh: "盲点是视网膜上哪个部位？",
    o: ["cones are most concentrated", "the optic nerve exits, so there are no receptors", "rods are most concentrated", "light is focused most sharply"],
    oz: ["视锥细胞最密集", "视神经离开，因此没有感受器", "视杆细胞最密集", "光线聚焦最清晰"],
    a: 1,
    why: "Blind spot = optic nerve 离开视网膜的地方，没有空间放 receptors，所以看不见。"
  },
  {
    id: "sensation-4", ch: "sensation",
    en: "The Young-Helmholtz (trichromatic) theory says color vision depends on:",
    zh: "杨—亥姆霍兹（三色）理论认为颜色视觉取决于：",
    o: ["the relative rate of response of three types of cones", "paired opposites of red-green and yellow-blue", "the total number of rods", "the lens bending light"],
    oz: ["三种视锥细胞的相对反应速率", "红绿、黄蓝的对立配对", "视杆细胞的总数", "晶状体折射光线"],
    a: 0,
    why: "Trichromatic theory：三种 cones 各自对特定波长范围敏感，颜色由它们的相对反应速率决定。"
  },
  {
    id: "sensation-5", ch: "sensation",
    en: "Seeing a green afterimage after staring at red is best explained by:",
    zh: "盯着红色看后看到绿色后像，最好用什么解释？",
    o: ["trichromatic theory", "opponent-process theory", "place theory", "gate theory"],
    oz: ["三色理论", "对立过程理论", "位置理论", "闸门理论"],
    a: 1,
    why: "Opponent-process theory：颜色以配对对立方式加工（红—绿、黄—蓝、白—黑），负后像就是对立反应的表现。"
  },
  {
    id: "sensation-6", ch: "sensation",
    en: "An object looks nearly the same color under very different lighting. This is:",
    zh: "物体在很不同的光照下看起来颜色几乎不变，这是：",
    o: ["brightness contrast", "color constancy", "negative afterimage", "subliminal perception"],
    oz: ["亮度对比", "颜色恒常性", "负后像", "阈下知觉"],
    a: 1,
    why: "Color constancy = 物体在多种光照条件下仍显得颜色大致相同（Retinex theory 解释）。"
  },
  {
    id: "sensation-7", ch: "sensation",
    en: "Pitch is the perception most closely related to:",
    zh: "音高（pitch）最与什么相关？",
    o: ["frequency of sound waves", "intensity of sound waves", "complexity of the tone", "reverberation"],
    oz: ["声波的频率", "声波的强度", "音调的复杂性", "混响"],
    a: 0,
    why: "Pitch 与 frequency（Hz）密切相关；loudness 对应 intensity，timbre 对应 tone complexity。"
  },
  {
    id: "sensation-8", ch: "sensation",
    en: "The snail-shaped, fluid-filled organ of the inner ear is the:",
    zh: "内耳中蜗牛状、充满液体的器官是：",
    o: ["cochlea", "retina", "vestibular sac", "tympanic membrane"],
    oz: ["耳蜗", "视网膜", "前庭囊", "鼓膜"],
    a: 0,
    why: "Cochlea（耳蜗）= 内耳蜗牛状、充满液体的管道，是听觉转导的关键部位。"
  },
  {
    id: "sensation-9", ch: "sensation",
    en: "We localize the direction of a sound mainly by:",
    zh: "我们主要靠什么判断声音的方向？",
    o: ["detecting differences in time and loudness between the two ears", "measuring reverberation", "comparing the size of the pupils", "using the vestibular sense"],
    oz: ["察觉两耳之间时间与响度的差异", "测量混响", "比较瞳孔大小", "使用前庭觉"],
    a: 0,
    why: "方向定位靠两耳的时间差与响度差；距离定位靠主声之后的 reverberation 多少。"
  },
  {
    id: "sensation-10", ch: "sensation",
    en: "The vestibular sense detects:",
    zh: "前庭觉（vestibular sense）检测：",
    o: ["the tilt and acceleration of the head", "airborne molecules", "painful heat", "the color of objects"],
    oz: ["头部的倾斜与加速", "空气中的分子", "灼热痛", "物体的颜色"],
    a: 0,
    why: "Vestibular sense = 检测头部 tilt/acceleration 以及相对重力的 orientation，与平衡有关。"
  },
  {
    id: "sensation-11", ch: "sensation",
    en: "Gate theory is an explanation of:",
    zh: "闸门理论（gate theory）解释的是：",
    o: ["color vision", "pain", "hearing", "smell"],
    oz: ["颜色视觉", "疼痛", "听觉", "嗅觉"],
    a: 1,
    why: "Gate theory 解释疼痛：疼痛信号在脊髓处可被「闸门」调节，因此分心、内啡肽等能减轻疼痛。"
  },
  {
    id: "sensation-12", ch: "sensation",
    en: "Continuing sensations, including pain, in a limb long after it has been amputated is called:",
    zh: "肢体截除很久后仍感到该肢体存在（包括疼痛），叫：",
    o: ["phantom limb", "synesthesia", "subliminal perception", "negative afterimage"],
    oz: ["幻肢", "联觉", "阈下知觉", "负后像"],
    a: 0,
    why: "Phantom limb = 截肢后仍持续出现该肢体的感觉，包括疼痛。"
  },
  {
    id: "sensation-13", ch: "sensation",
    en: "Which is one of the basic taste sensations?",
    zh: "下列哪项是基本味觉之一？",
    o: ["umami", "pungent", "metallic", "starchy"],
    oz: ["鲜味（umami）", "辛辣", "金属味", "淀粉味"],
    a: 0,
    why: "基本味觉：sweet, sour, salty, bitter, umami（鲜味）。"
  },
  {
    id: "sensation-14", ch: "sensation",
    en: "Synesthesia is a condition in which:",
    zh: "联觉（synesthesia）是：",
    o: ["a stimulus of one type also elicits another experience, such as sound producing color", "a person cannot feel pain", "a person sees only black and white", "two eyes produce different images"],
    oz: ["一种刺激也引发另一种体验，如声音产生颜色", "人感觉不到疼痛", "人只能看见黑白", "两眼产生不同图像"],
    a: 0,
    why: "Synesthesia = 一种刺激（如声音）同时引发另一种感觉（如颜色）。"
  },
  {
    id: "sensation-15", ch: "sensation",
    en: "A specialized visual cortex neuron that responds to simple features such as lines and angles is a:",
    zh: "视觉皮层中对线条、角度等简单特征反应的专门神经元是：",
    o: ["feature detector", "mirror neuron", "motor neuron", "glia cell"],
    oz: ["特征检测器", "镜像神经元", "运动神经元", "胶质细胞"],
    a: 0,
    why: "Feature detector = 视觉皮层中对 lines, angles 等简单特征反应的专门神经元。"
  },
  {
    id: "sensation-16", ch: "sensation",
    en: "Applying experience and expectations to interpret what we perceive is a:",
    zh: "用经验与预期来解释我们所知觉到的内容，是：",
    o: ["bottom-up process", "top-down process", "subliminal process", "opponent process"],
    oz: ["自下而上过程", "自上而下过程", "阈下过程", "对立过程"],
    a: 1,
    why: "Top-down = 用 experience/expectations 解释感官输入；bottom-up = 由个别 sensory elements 组合成更大整体。"
  },

  /* ================= 5. Development ================= */
  {
    id: "development-1", ch: "development",
    en: "A major advantage of cross-sectional research is that it is:",
    zh: "横断研究（cross-sectional）的一大优点是：",
    o: ["quick and has no risk of confusing age with social change", "able to follow the same people for decades", "free of cohort effects", "always more accurate than longitudinal research"],
    oz: ["快速，且不会把年龄效应与社会变化混淆", "能跟踪同一批人数十年", "没有世代效应", "总比纵向研究准确"],
    a: 0,
    why: "Cross-sectional 同时比较不同年龄组，快、无社会变迁混淆；缺点是 cohort effects 与抽样差异。"
  },
  {
    id: "development-2", ch: "development",
    en: "A major disadvantage of longitudinal research is that:",
    zh: "纵向研究（longitudinal）的一大缺点是：",
    o: ["it confuses age with cohort effects", "it takes a long time and some participants quit", "it cannot study consistency within individuals", "it uses different people at each age"],
    oz: ["把年龄与世代效应混淆", "耗时长，且部分参与者会退出", "无法研究个体内的一致性", "每个年龄用不同的人"],
    a: 1,
    why: "Longitudinal 跟踪同一批人，能看个体内一致性，但耗时长、会流失被试，也难分离年龄与社会变化。"
  },
  {
    id: "development-3", ch: "development",
    en: "Habituation is:",
    zh: "习惯化（habituation）是：",
    o: ["an increase in response to a repeated stimulus", "a decreased response to a repeated stimulus", "a sudden response to a new stimulus", "learning by observing others"],
    oz: ["对重复刺激反应增强", "对重复刺激反应减弱", "对新刺激突然反应", "通过观察他人学习"],
    a: 1,
    why: "Habituation = 对重复刺激的反应减弱；dishabituation = 刺激改变后，原本习惯化的反应又增强。"
  },
  {
    id: "development-4", ch: "development",
    en: "A baby who has stopped looking at a repeated picture looks again when a new picture appears. This is:",
    zh: "婴儿已不再看重复的图片，换成新图片后又看起来，这是：",
    o: ["habituation", "dishabituation", "assimilation", "conservation"],
    oz: ["习惯化", "去习惯化", "同化", "守恒"],
    a: 1,
    why: "Dishabituation = 刺激改变后，先前已习惯化的反应重新增强，说明婴儿能区分新旧刺激。"
  },
  {
    id: "development-5", ch: "development",
    en: "According to Piaget, modifying an old schema to fit a new object or problem is:",
    zh: "按皮亚杰，修改旧图式以适应新对象或新问题，是：",
    o: ["assimilation", "accommodation", "conservation", "habituation"],
    oz: ["同化", "顺应", "守恒", "习惯化"],
    a: 1,
    why: "Accommodation（顺应）= 修改旧 schema 以适应新对象；assimilation（同化）= 用旧 schema 套新对象。"
  },
  {
    id: "development-6", ch: "development",
    en: "Object permanence is typically lacking in which Piagetian stage?",
    zh: "客体永久性通常在皮亚杰的哪个阶段尚不具备？",
    o: ["sensorimotor (early part)", "preoperational", "concrete operations", "formal operations"],
    oz: ["感知运动阶段（早期）", "前运算阶段", "具体运算阶段", "形式运算阶段"],
    a: 0,
    why: "Sensorimotor（出生至约 1 岁半）早期似乎不理解 object permanence；前运算阶段已能记住不在眼前的物体。"
  },
  {
    id: "development-7", ch: "development",
    en: "A preoperational child lacks conservation because she:",
    zh: "前运算阶段的儿童缺乏守恒，因为她：",
    o: ["cannot use language", "focuses on one property at a time rather than both", "cannot remember objects", "has no reflexes"],
    oz: ["不会使用语言", "一次只关注一个属性，而非同时关注两个", "记不住物体", "没有反射"],
    a: 1,
    why: "Preoperational 儿童缺乏 operations（可逆心理过程），且一次只关注一个属性（如长度或宽度），因此不守恒。"
  },
  {
    id: "development-8", ch: "development",
    en: "A key limitation of the concrete operations stage is difficulty with:",
    zh: "具体运算阶段的一个关键局限是难以处理：",
    o: ["conservation of mass", "abstract and hypothetical concepts", "understanding numbers", "remembering familiar objects"],
    oz: ["质量守恒", "抽象与假设性概念", "理解数字", "记住熟悉物体"],
    a: 1,
    why: "Concrete operations（7–11 岁）能对看得见摸得着的具体事物逻辑推理，但对 abstract/hypothetical 概念有困难。"
  },
  {
    id: "development-9", ch: "development",
    en: "Vygotsky's zone of proximal development is:",
    zh: "维果茨基的最近发展区（ZPD）是：",
    o: ["the distance between what a child can do alone and what is possible with help", "the age at which a child enters school", "the stage when object permanence appears", "the difference between IQ and mental age"],
    oz: ["儿童独立能做到与在帮助下能做到之间的差距", "儿童入学的年龄", "客体永久性出现的阶段", "IQ 与心理年龄之差"],
    a: 0,
    why: "ZPD = 独立表现与在他人帮助下可达到水平之间的距离，强调教学应落在这个区间。"
  },
  {
    id: "development-10", ch: "development",
    en: "Erikson's stage for adolescence is:",
    zh: "埃里克森理论中青春期的阶段是：",
    o: ["identity versus role confusion", "intimacy versus isolation", "industry versus inferiority", "generativity versus stagnation"],
    oz: ["同一性对角色混乱", "亲密对孤独", "勤奋对自卑", "繁殖对停滞"],
    a: 0,
    why: "Adolescent = identity vs role confusion（我是谁）；young adult = intimacy vs isolation。"
  },
  {
    id: "development-11", ch: "development",
    en: "The strange situation procedure is used to study:",
    zh: "陌生情境（strange situation）程序用于研究：",
    o: ["attachment", "conservation", "moral reasoning", "gender identity"],
    oz: ["依恋", "守恒", "道德推理", "性别认同"],
    a: 0,
    why: "Strange situation：母亲与婴儿进入有玩具的房间，母亲和陌生人轮流进出，用来观察 attachment 行为。"
  },
  {
    id: "development-12", ch: "development",
    en: "A teenager's conviction that 'I am special; what is true for everyone else is not true for me' is the:",
    zh: "青少年相信「我很特别，别人适用的规律对我不适用」，这叫：",
    o: ["personal fable", "identity crisis", "midlife transition", "imaginary audience"],
    oz: ["个人寓言", "同一性危机", "中年过渡", "假想观众"],
    a: 0,
    why: "Personal fable = 青少年认为自己独一无二、别人适用的规则不适用于自己。"
  },
  {
    id: "development-13", ch: "development",
    en: "Which parenting style sets high standards and controls but is also warm and responsive?",
    zh: "哪种教养方式既设高标准、加以控制，又温暖并回应孩子？",
    o: ["authoritative", "authoritarian", "permissive", "indifferent"],
    oz: ["权威型", "专制型", "放任型", "冷漠型"],
    a: 0,
    why: "Authoritative = 高标准 + 控制 + 温暖回应；authoritarian = 规则多但不解释、情感疏远；permissive = 温暖但不要求。"
  },
  {
    id: "development-14", ch: "development",
    en: "Terror-management theory proposes that we cope with fear of death by:",
    zh: "恐惧管理理论（terror-management theory）认为，我们通过什么来应对死亡恐惧？",
    o: ["avoiding thoughts of death and affirming a worldview that gives self-esteem and value", "denying that death exists", "seeking constant medical care", "isolating ourselves from others"],
    oz: ["回避死亡念头，并肯定能提供自尊与价值的世界观", "否认死亡存在", "不断求医", "与他人隔离"],
    a: 0,
    why: "Terror-management theory：通过回避死亡思考、affirming worldview 来获得 self-esteem、hope 与 life value。"
  },

  /* ================= 6. Learning ================= */
  {
    id: "learning-1", ch: "learning",
    en: "Classical conditioning is the process by which an organism learns:",
    zh: "经典条件作用是生物体学会：",
    o: ["a new association between two stimuli", "a new response by trial and error", "by observing others", "to suppress all reflexive responses"],
    oz: ["两个刺激之间的新联结", "通过试误学会新反应", "通过观察他人学习", "压抑所有反射反应"],
    a: 0,
    why: "Classical conditioning = 学会两个刺激之间的新联系：一个中性刺激 + 一个已能引发反射反应的刺激。"
  },
  {
    id: "learning-2", ch: "learning",
    en: "In Pavlov's original experiment, the food is the:",
    zh: "在巴甫洛夫原始实验中，食物是：",
    o: ["conditioned stimulus (CS)", "unconditioned stimulus (US)", "conditioned response (CR)", "neutral stimulus"],
    oz: ["条件刺激（CS）", "无条件刺激（US）", "条件反应（CR）", "中性刺激"],
    a: 1,
    why: "食物天生能引发唾液分泌，是 US；铃声开始时是 neutral stimulus，配对后成为 CS。"
  },
  {
    id: "learning-3", ch: "learning",
    en: "Before any conditioning, the tone in Pavlov's experiment is:",
    zh: "条件作用之前，巴甫洛夫实验中的铃声是：",
    o: ["a CS", "a US", "a neutral stimulus", "a CR"],
    oz: ["条件刺激", "无条件刺激", "中性刺激", "条件反应"],
    a: 2,
    why: "配对前铃声不引发唾液分泌，是 neutral stimulus；反复与食物配对后才变成 CS。"
  },
  {
    id: "learning-4", ch: "learning",
    en: "After conditioning, salivation produced by the tone alone is the:",
    zh: "条件作用后，仅由铃声引起的唾液分泌是：",
    o: ["unconditioned response (UR)", "conditioned response (CR)", "unconditioned stimulus (US)", "neutral response"],
    oz: ["无条件反应（UR）", "条件反应（CR）", "无条件刺激（US）", "中性反应"],
    a: 1,
    why: "对 CS（铃声）产生的、学来的反应是 CR；对 US（食物）的先天反应才是 UR。"
  },
  {
    id: "learning-5", ch: "learning",
    en: "For strongest classical conditioning, the usual best order is:",
    zh: "经典条件作用最强时，通常最佳的顺序是：",
    o: ["US first, then CS", "CS first, then US after a short delay", "CS and US at exactly the same instant", "CS alone repeatedly"],
    oz: ["先 US 后 CS", "先 CS，短暂间隔后给 US", "CS 与 US 完全同时", "只反复呈现 CS"],
    a: 1,
    why: "先 CS、短暂间隔再 US 效果最好（约半秒）；倒序或完全同时效果差。"
  },
  {
    id: "learning-6", ch: "learning",
    en: "Presenting the CS repeatedly without the US, so the CR fades, is:",
    zh: "反复只呈现 CS 而不给 US，使 CR 逐渐减弱，这是：",
    o: ["acquisition", "extinction", "spontaneous recovery", "generalization"],
    oz: ["习得", "消退", "自发恢复", "泛化"],
    a: 1,
    why: "Extinction = 只给 CS 不给 US，条件反应逐渐减弱。注意消退不是把记忆删除。"
  },
  {
    id: "learning-7", ch: "learning",
    en: "After extinction, the CR reappears when the CS is presented again following a delay. This is:",
    zh: "消退后，隔一段时间再呈现 CS，CR 又出现，这是：",
    o: ["spontaneous recovery", "reacquisition", "higher-order conditioning", "discrimination"],
    oz: ["自发恢复", "再习得", "高级条件作用", "分化"],
    a: 0,
    why: "Spontaneous recovery = 消退的反应在延迟后暂时回来，说明原来的联结并未完全消失。"
  },
  {
    id: "learning-8", ch: "learning",
    en: "A child conditioned to fear a white rat also fears a white rabbit. This is:",
    zh: "被训练成害怕白鼠的孩子也害怕白兔，这是：",
    o: ["stimulus generalization", "stimulus discrimination", "extinction", "preparedness"],
    oz: ["刺激泛化", "刺激分化", "消退", "准备性"],
    a: 0,
    why: "Stimulus generalization = 条件反应从训练刺激扩展到相似刺激（白鼠→白兔）。"
  },
  {
    id: "learning-9", ch: "learning",
    en: "Responding to the white rat but not to the white rabbit is:",
    zh: "只对白鼠反应、不对白兔反应，是：",
    o: ["generalization", "discrimination", "spontaneous recovery", "shaping"],
    oz: ["泛化", "分化", "自发恢复", "形塑"],
    a: 1,
    why: "Discrimination = 对不同刺激作出不同反应（只对会被强化的那个刺激反应）。"
  },
  {
    id: "learning-10", ch: "learning",
    en: "Operant conditioning changes behavior mainly by:",
    zh: "操作性条件作用主要通过什么改变行为？",
    o: ["pairing two stimuli", "providing a reinforcer after a response", "observing others", "blocking neurotransmitters"],
    oz: ["把两个刺激配对", "在反应之后提供强化物", "观察他人", "阻断神经递质"],
    a: 1,
    why: "Operant（instrumental）conditioning = 在反应后提供 reinforcer，从而改变行为频率。"
  },
  {
    id: "learning-11", ch: "learning",
    en: "A parent gives candy for finishing homework, and homework gets done more often. This is:",
    zh: "做完作业就给糖，之后做作业变多，这是：",
    o: ["positive reinforcement", "negative reinforcement", "positive punishment", "negative punishment"],
    oz: ["正强化", "负强化", "正惩罚", "负惩罚"],
    a: 0,
    why: "加入愉快刺激（糖）→ 行为增加 = positive reinforcement。"
  },
  {
    id: "learning-12", ch: "learning",
    en: "A headache disappears after taking a pill, and pill-taking increases. This is:",
    zh: "吃药后头痛消失，之后吃药变多，这是：",
    o: ["positive reinforcement", "negative reinforcement", "positive punishment", "negative punishment"],
    oz: ["正强化", "负强化", "正惩罚", "负惩罚"],
    a: 1,
    why: "撤走厌恶刺激（头痛）→ 行为增加 = negative reinforcement。负强化不是惩罚。"
  },
  {
    id: "learning-13", ch: "learning",
    en: "A phone is taken away after a student texts in class, and texting decreases. This is:",
    zh: "上课发消息被没收手机，之后发消息变少，这是：",
    o: ["positive reinforcement", "negative reinforcement", "positive punishment", "negative punishment"],
    oz: ["正强化", "负强化", "正惩罚", "负惩罚"],
    a: 3,
    why: "撤走愉快刺激（手机）→ 行为减少 = negative punishment。判断关键看行为是增加还是减少。"
  },
  {
    id: "learning-14", ch: "learning",
    en: "Which schedule produces the highest response rate and greatest resistance to extinction?",
    zh: "哪种强化程序产生最高反应率、最抗消退？",
    o: ["fixed ratio", "variable ratio", "fixed interval", "variable interval"],
    oz: ["定比", "变比", "定间隔", "变间隔"],
    a: 1,
    why: "Variable ratio（变比）反应率最高、最难消退，赌博机就是典型例子。"
  },
  {
    id: "learning-15", ch: "learning",
    en: "Reinforcing successive approximations of a desired behavior is called:",
    zh: "对逐步接近目标行为的表现逐一强化，叫：",
    o: ["shaping", "chaining", "extinction", "discrimination"],
    oz: ["形塑", "连锁", "消退", "分化"],
    a: 0,
    why: "Shaping = 强化 successive approximations，从零建立新反应；chaining 是把已有行为串成链。"
  },
  {
    id: "learning-16", ch: "learning",
    en: "Preparedness means that:",
    zh: "准备性（preparedness）指：",
    o: ["organisms learn all associations equally easily", "evolution has prepared us to learn some associations more easily than others", "punishment is always more effective than reinforcement", "learning requires conscious awareness"],
    oz: ["所有联结都同样容易学", "进化使我们更容易学会某些联结", "惩罚总比强化有效", "学习必须有意识"],
    a: 1,
    why: "Preparedness = 进化让我们对某些联结更易学习，如 conditioned taste aversion（食物—生病）。"
  },

  /* ================= 7. Memory ================= */
  {
    id: "memory-1", ch: "memory",
    en: "Memory is best defined as:",
    zh: "记忆最好定义为：",
    o: ["the retention of information", "the ability to solve problems", "the capacity to pay attention", "the process of language production"],
    oz: ["信息的保持", "解决问题的能力", "注意的能力", "语言产生的过程"],
    a: 0,
    why: "Memory = the retention of information，涵盖编码、储存、提取等多种过程。"
  },
  {
    id: "memory-2", ch: "memory",
    en: "A fill-in-the-blank question mainly measures:",
    zh: "填空题主要测量：",
    o: ["free recall", "cued recall", "recognition", "savings"],
    oz: ["自由回忆", "线索回忆", "再认", "节省法"],
    a: 1,
    why: "句子本身提供了线索，属于 cued recall（线索回忆）。"
  },
  {
    id: "memory-3", ch: "memory",
    en: "A multiple-choice test is an example of:",
    zh: "选择题属于：",
    o: ["recall", "cued recall", "recognition", "relearning"],
    oz: ["回忆", "线索回忆", "再认", "重学"],
    a: 2,
    why: "选项就在眼前，只需认出正确项，属于 recognition（再认）。"
  },
  {
    id: "memory-4", ch: "memory",
    en: "Relearning a poem in 12 minutes when the first learning took 30 minutes demonstrates:",
    zh: "重学一首诗只花 12 分钟，而第一次花了 30 分钟，这说明：",
    o: ["recognition", "savings", "spontaneous recovery", "source amnesia"],
    oz: ["再认", "节省法", "自发恢复", "来源遗忘"],
    a: 1,
    why: "Savings（节省法）看重学省下多少时间；省下时间说明记忆痕迹仍在，即使无法自由回忆。"
  },
  {
    id: "memory-5", ch: "memory",
    en: "In a police lineup, a witness picks one face from several. This is:",
    zh: "列队指认时，目击者从几张脸中挑一个，这是：",
    o: ["free recall", "recognition", "savings", "priming"],
    oz: ["自由回忆", "再认", "节省法", "启动"],
    a: 1,
    why: "从若干备选中挑出之前见过的脸 = recognition。目击者可能挑「最像的」而非真正的人，这是其弱点。"
  },
  {
    id: "memory-6", ch: "memory",
    en: "Forgetting when, where, or how you learned something is:",
    zh: "忘记自己何时、何地、如何学到某内容，是：",
    o: ["source amnesia", "retrograde amnesia", "anterograde amnesia", "hindsight bias"],
    oz: ["来源遗忘", "逆行性遗忘", "顺行性遗忘", "后见之明偏差"],
    a: 0,
    why: "Source amnesia = 记得内容，却忘了来源（时间、地点、方式）。"
  },
  {
    id: "memory-7", ch: "memory",
    en: "Converting a short-term memory into a long-term memory is called:",
    zh: "把短时记忆转化为长时记忆，叫：",
    o: ["consolidation", "retrieval", "encoding specificity", "interference"],
    oz: ["巩固", "提取", "编码特异性", "干扰"],
    a: 0,
    why: "Consolidation（巩固）= 将 short-term memory 转成 long-term memory 的过程。"
  },
  {
    id: "memory-8", ch: "memory",
    en: "Working memory is best described as:",
    zh: "工作记忆最好描述为：",
    o: ["a relatively permanent store of facts", "a system for working with current information", "the memory for childhood events", "the memory of how to ride a bike"],
    oz: ["相对永久的事实储存", "处理当前信息的系统", "童年事件的记忆", "骑自行车的记忆"],
    a: 1,
    why: "Working memory = 处理当前信息的系统；executive functioning 负责注意的转移。"
  },
  {
    id: "memory-9", ch: "memory",
    en: "The tendency to remember the first items of a list especially well is the:",
    zh: "特别容易记住列表开头项目的倾向是：",
    o: ["recency effect", "primacy effect", "hindsight bias", "spacing effect"],
    oz: ["近因效应", "首因效应", "后见之明偏差", "间隔效应"],
    a: 1,
    why: "Primacy effect = 记住开头项目；recency effect = 记住末尾项目。"
  },
  {
    id: "memory-10", ch: "memory",
    en: "The encoding specificity principle states that:",
    zh: "编码特异性原则指出：",
    o: ["we remember things best that are unusual", "associations formed at learning are the most effective retrieval cues later", "later information always interferes with earlier information", "memories are stored in the hippocampus"],
    oz: ["越不寻常的事记得越牢", "学习时形成的联想是之后最有效的提取线索", "后面的信息总会干扰前面的信息", "记忆储存在海马体"],
    a: 1,
    why: "Encoding specificity = 学习时形成的 associations 会成为之后最有效的 retrieval cues（如按同一方式组织复习）。"
  },
  {
    id: "memory-11", ch: "memory",
    en: "Molding our recollection of the past to fit how events later turned out is:",
    zh: "把对过去的回忆调整成符合后来结果的样子，是：",
    o: ["hindsight bias", "false memory", "source amnesia", "primacy effect"],
    oz: ["后见之明偏差", "虚假记忆", "来源遗忘", "首因效应"],
    a: 0,
    why: "Hindsight bias = 事后觉得「我早就知道会这样」，并据此改变对过去的记忆。"
  },
  {
    id: "memory-12", ch: "memory",
    en: "An inability to form new long-term memories after brain damage is:",
    zh: "脑损伤后无法形成新的长时记忆，是：",
    o: ["retrograde amnesia", "anterograde amnesia", "source amnesia", "infantile amnesia"],
    oz: ["逆行性遗忘", "顺行性遗忘", "来源遗忘", "婴儿期遗忘"],
    a: 1,
    why: "Anterograde amnesia = 损伤后难以形成新记忆；retrograde = 丢失损伤前的旧记忆。海马体损伤是典型原因。"
  },
  {
    id: "memory-13", ch: "memory",
    en: "A false memory is:",
    zh: "虚假记忆是：",
    o: ["a memory that is forgotten quickly", "an inaccurate report that someone believes to be a memory", "a memory from a dream", "a memory that cannot be verbalized"],
    oz: ["很快被遗忘的记忆", "某人相信是记忆的不准确报告", "来自梦的记忆", "无法用语言表达的记忆"],
    a: 1,
    why: "False memory = 不准确的报告，但本人真诚地相信它是一段记忆。"
  },

  /* ================= 8. Cognition and Language ================= */
  {
    id: "cognition-1", ch: "cognition",
    en: "Cognition refers to:",
    zh: "认知（cognition）指：",
    o: ["thinking and using knowledge", "the detection of physical energy", "the control of muscles", "the experience of emotion"],
    oz: ["思考与运用知识", "检测物理能量", "控制肌肉", "情绪体验"],
    a: 0,
    why: "Cognition = thinking and using knowledge，包括注意、分类、问题解决、决策、语言等。"
  },
  {
    id: "cognition-2", ch: "cognition",
    en: "Attention is best described as:",
    zh: "注意（attention）最好描述为：",
    o: ["the tendency to respond to and remember some stimuli more than others", "the ability to store information permanently", "the process of producing speech", "the detection of pain"],
    oz: ["对某些刺激反应和记忆多于其他刺激的倾向", "永久储存信息的能力", "产生言语的过程", "疼痛检测"],
    a: 0,
    why: "Attention = 对某些 stimuli 反应更多、记得更多；注意有限，指向一个项目就要从另一个项目减去。"
  },
  {
    id: "cognition-3", ch: "cognition",
    en: "Perceptual activity in which individual sensory elements combine to produce larger items is:",
    zh: "个别感觉元素组合成更大整体的知觉活动是：",
    o: ["bottom-up processing", "top-down processing", "priming", "framing"],
    oz: ["自下而上加工", "自上而下加工", "启动", "框架效应"],
    a: 0,
    why: "Bottom-up = 由个别 sensory elements 组合成 larger items；top-down = 用经验与预期解释。"
  },
  {
    id: "cognition-4", ch: "cognition",
    en: "The Stroop effect is the tendency to:",
    zh: "斯特鲁普效应（Stroop effect）是指：",
    o: ["read the word instead of naming the ink color", "remember the first word of a list", "judge a frequency by availability", "choose the most typical category member"],
    oz: ["读单词而不是说出墨水颜色", "记住列表第一个词", "根据易得性判断频率", "选择最典型的类别成员"],
    a: 0,
    why: "Stroop effect = 当字义与墨水颜色冲突时，人倾向读字而不是说颜色，说明阅读高度自动化、注意有限。"
  },
  {
    id: "cognition-5", ch: "cognition",
    en: "Failure to detect changes in parts of a scene is:",
    zh: "未能察觉场景中某部分的变化，是：",
    o: ["change blindness", "the Stroop effect", "priming", "synesthesia"],
    oz: ["变化盲视", "斯特鲁普效应", "启动", "联觉"],
    a: 0,
    why: "Change blindness = 注意有限，场景变化若未被注意就察觉不到。"
  },
  {
    id: "cognition-6", ch: "cognition",
    en: "A familiar or typical example of a category is a:",
    zh: "一个类别中熟悉或典型的例子是：",
    o: ["prototype", "heuristic", "algorithm", "schema"],
    oz: ["原型", "启发式", "算法", "图式"],
    a: 0,
    why: "Prototype = 类别的 familiar/typical example，我们常以原型来判断某物是否属于某类别。"
  },
  {
    id: "cognition-7", ch: "cognition",
    en: "Exposing someone to an experience that facilitates thinking of or recognizing something else is:",
    zh: "让人先接触某种经验，从而更容易想到或认出另一事物，是：",
    o: ["priming", "framing", "chunking", "consolidation"],
    oz: ["启动", "框架", "组块", "巩固"],
    a: 0,
    why: "Priming = 先前经验提高之后想到/认出某事物的可能性。"
  },
  {
    id: "cognition-8", ch: "cognition",
    en: "An explicit procedure for calculating an answer or testing every hypothesis is a(n):",
    zh: "明确计算答案或逐一检验每个假设的程序是：",
    o: ["algorithm", "heuristic", "prototype", "insight"],
    oz: ["算法", "启发式", "原型", "顿悟"],
    a: 0,
    why: "Algorithm = 明确的逐步程序，保证（若执行正确）得到答案；heuristic 是简化问题的捷径。"
  },
  {
    id: "cognition-9", ch: "cognition",
    en: "A strategy that simplifies a problem and generates a satisfactory guess is a(n):",
    zh: "简化问题并产生满意猜测的策略是：",
    o: ["algorithm", "heuristic", "prototype", "schema"],
    oz: ["算法", "启发式", "原型", "图式"],
    a: 1,
    why: "Heuristic = 简化问题的策略，快速但不保证正确；算法保证正确但可能很慢。"
  },
  {
    id: "cognition-10", ch: "cognition",
    en: "The representative heuristic leads us astray when:",
    zh: "代表性启发式何时会误导我们？",
    o: ["something resembles members of a rare category", "a category gets more publicity", "we remember the first item of a list", "we focus on ink color"],
    oz: ["某事物像某个稀有类别的成员时", "某类别获得更多宣传时", "我们记得列表第一项时", "我们关注墨水颜色时"],
    a: 0,
    why: "Representative heuristic：越像某类别的成员就越可能属于该类别；当它像的是稀有类别时，会高估概率。"
  },
  {
    id: "cognition-11", ch: "cognition",
    en: "The availability heuristic leads us to judge a category as more common when:",
    zh: "易得性启发式让我们在什么情况下判断某类别更常见？",
    o: ["its members are easier to think of", "its members are more typical", "it has fewer members", "it is described in simpler words"],
    oz: ["其成员更容易被想到", "其成员更典型", "其成员更少", "用更简单的词描述"],
    a: 0,
    why: "Availability heuristic：越容易想到某类别的例子，就越觉得它常见； publicity 或 memorable 会造成偏差。"
  },
  {
    id: "cognition-12", ch: "cognition",
    en: "Accepting a hypothesis and then looking only for evidence that supports it is:",
    zh: "先接受一个假设，然后只找支持它的证据，是：",
    o: ["confirmation bias", "framing effect", "sunk cost effect", "overconfidence"],
    oz: ["确认偏差", "框架效应", "沉没成本效应", "过度自信"],
    a: 0,
    why: "Confirmation bias = 接受假设后只寻找支持证据，不考虑其他可能性。"
  },
  {
    id: "cognition-13", ch: "cognition",
    en: "Answering a question differently depending on how it is worded is the:",
    zh: "同一个问题因表述方式不同而给出不同答案，是：",
    o: ["framing effect", "confirmation bias", "availability heuristic", "Stroop effect"],
    oz: ["框架效应", "确认偏差", "易得性启发式", "斯特鲁普效应"],
    a: 0,
    why: "Framing effect = 问题的框架/措辞改变答案（如「90% 存活」vs「10% 死亡」）。"
  },
  {
    id: "cognition-14", ch: "cognition",
    en: "Continuing a project only because of money or effort already spent is the:",
    zh: "仅因为已经投入了金钱或努力而继续一个项目，是：",
    o: ["sunk cost effect", "framing effect", "mere exposure effect", "self-handicapping"],
    oz: ["沉没成本效应", "框架效应", "单纯曝光效应", "自我妨碍"],
    a: 0,
    why: "Sunk cost effect = 因为已投入的成本（钱/努力）而继续做，即使继续并不理性。"
  },
  {
    id: "cognition-15", ch: "cognition",
    en: "The word-superiority effect is the tendency to:",
    zh: "词优效应（word-superiority effect）是指：",
    o: ["identify a letter more accurately when it is part of a word", "remember words better than pictures", "read words faster than numbers", "prefer familiar words"],
    oz: ["字母在单词中时识别得更准确", "记单词比记图片好", "读单词比读数字快", "偏好熟悉的词"],
    a: 0,
    why: "Word-superiority effect = 同一个字母在单词中比单独呈现时更容易被正确识别，说明自上而下加工。"
  },

  /* ================= 9. Intelligence ================= */
  {
    id: "intelligence-1", ch: "intelligence",
    en: "Spearman's g factor refers to:",
    zh: "斯皮尔曼的 g 因素指：",
    o: ["a general intelligence underlying many specific abilities", "a specific skill such as music", "the average IQ of a population", "the speed of a single neuron"],
    oz: ["支撑多种具体能力的一般智力", "音乐等具体技能", "人群的平均 IQ", "单个神经元的速度"],
    a: 0,
    why: "g = general intelligence，各种 s（specific abilities）彼此相关，因为它们共享 g。"
  },
  {
    id: "intelligence-2", ch: "intelligence",
    en: "Fluid intelligence is best described as:",
    zh: "流体智力最好描述为：",
    o: ["accumulated knowledge and skills", "the power of reasoning and solving new problems", "the ability to remember facts", "the speed of reading"],
    oz: ["积累的知识与技能", "推理与解决新问题的能力", "记住事实的能力", "阅读速度"],
    a: 1,
    why: "Fluid intelligence = 推理、灵活思考、解决新问题的能力；crystallized = 积累的知识与技能。"
  },
  {
    id: "intelligence-3", ch: "intelligence",
    en: "Crystallized intelligence is:",
    zh: "晶体智力是：",
    o: ["the ability to solve novel puzzles", "acquired skills and knowledge and the ability to apply them", "the speed of processing", "the capacity of working memory"],
    oz: ["解决新颖谜题的能力", "习得的技能与知识及其应用能力", "加工速度", "工作记忆容量"],
    a: 1,
    why: "Crystallized intelligence = 通过学习与经验积累的技能和知识，并能在具体情境中应用。"
  },
  {
    id: "intelligence-4", ch: "intelligence",
    en: "A test designed to measure a person's potential to learn or perform well in the future is a(n):",
    zh: "旨在测量个人未来学习或表现潜力的测验是：",
    o: ["achievement test", "aptitude test", "personality test", "projective test"],
    oz: ["成就测验", "能力倾向测验", "人格测验", "投射测验"],
    a: 1,
    why: "Aptitude test 测未来潜力；achievement test 测已经学会的内容。"
  },
  {
    id: "intelligence-5", ch: "intelligence",
    en: "A final exam that tests what you have already learned is a(n):",
    zh: "测试你已学内容的期末考试是：",
    o: ["aptitude test", "achievement test", "culture-reduced test", "adaptive test"],
    oz: ["能力倾向测验", "成就测验", "文化公平测验", "自适应测验"],
    a: 1,
    why: "Achievement test 测量已经掌握的知识与技能。"
  },
  {
    id: "intelligence-6", ch: "intelligence",
    en: "Binet and Simon originally developed their intelligence test to:",
    zh: "比奈与西蒙最初编制智力测验是为了：",
    o: ["rank children from best to worst", "identify children who needed extra help in school", "select soldiers for the army", "measure adult personality"],
    oz: ["把孩子从最好排到最差", "找出需要额外帮助的儿童", "为军队挑选士兵", "测量成人人格"],
    a: 1,
    why: "Binet & Simon 的目的不是贴标签，而是找出需要额外学业支持的儿童。"
  },
  {
    id: "intelligence-7", ch: "intelligence",
    en: "Raven's Progressive Matrices is widely used as a:",
    zh: "瑞文推理测验被广泛用作：",
    o: ["culture-reduced test using patterns without language", "verbal IQ test", "personality inventory", "memory test"],
    oz: ["不使用语言、以图形为主的文化公平测验", "言语 IQ 测验", "人格问卷", "记忆测验"],
    a: 0,
    why: "Progressive matrices 只用图形、不用语言或事实知识，是最广泛使用的 culture-reduced test。"
  },
  {
    id: "intelligence-8", ch: "intelligence",
    en: "Standardization of a test involves:",
    zh: "测验的标准化包括：",
    o: ["evaluating questions and establishing uniform rules for administering and scoring", "making all items easier", "giving the test only to experts", "removing all difficult items"],
    oz: ["评估题目并建立统一的施测与评分规则", "让所有题目更简单", "只给专家施测", "删除所有难题"],
    a: 0,
    why: "Standardization = 评估题目、建立统一施测/评分/解释规则，使分数可比较。"
  },
  {
    id: "intelligence-9", ch: "intelligence",
    en: "Norms are:",
    zh: "常模（norms）是：",
    o: ["descriptions of how frequently various scores occur", "the highest possible score", "the rules for administering a test", "the average age of test takers"],
    oz: ["各种分数出现频率的描述", "可能的最高分", "施测规则", "受测者的平均年龄"],
    a: 0,
    why: "Norms = 描述不同分数在人群中出现的频率，用来解释个体分数的相对位置。"
  },
  {
    id: "intelligence-10", ch: "intelligence",
    en: "On most IQ tests, the mean is set at ____ and the standard deviation is usually ____.",
    zh: "多数 IQ 测验把平均数设为 ____，标准差通常为 ____。",
    o: ["100; 15 (or 16)", "50; 10", "0; 1", "100; 50"],
    oz: ["100；15（或 16）", "50；10", "0；1", "100；50"],
    a: 0,
    why: "IQ 平均 100；Wechsler 的 SD 为 15，Stanford-Binet 为 16。"
  },
  {
    id: "intelligence-11", ch: "intelligence",
    en: "The Flynn effect is the tendency for:",
    zh: "弗林效应（Flynn effect）是指：",
    o: ["IQ scores to improve from one generation to the next", "IQ to decline with age", "test scores to be higher in smaller samples", "reliability to increase with practice"],
    oz: ["IQ 分数逐代提高", "IQ 随年龄下降", "样本越小分数越高", "信度随练习提高"],
    a: 0,
    why: "Flynn effect = 平均 IQ 一代比一代高（约每十年 3 分），说明智力受环境、教育、营养等影响。"
  },
  {
    id: "intelligence-12", ch: "intelligence",
    en: "Reliability refers to:",
    zh: "信度（reliability）指：",
    o: ["the repeatability or consistency of a test's scores", "the accuracy of what a test measures", "the fairness of test items", "the difficulty of a test"],
    oz: ["测验分数的可重复性/一致性", "测验测量内容的准确性", "题目的公平性", "测验难度"],
    a: 0,
    why: "Reliability = 分数是否稳定可重复，用相关系数表示；validity = 是否测到了它声称要测的东西。"
  },
  {
    id: "intelligence-13", ch: "intelligence",
    en: "A thermometer that always reads 32°C is:",
    zh: "一支总是显示 32°C 的温度计：",
    o: ["reliable but not valid", "valid but not reliable", "both reliable and valid", "neither reliable nor valid"],
    oz: ["信度高但效度低", "效度高但信度低", "信效度都高", "信效度都低"],
    a: 0,
    why: "每次都读出同样温度 = reliable；但它测不准真实温度 = not valid。信度高不代表效度高。"
  },
  {
    id: "intelligence-14", ch: "intelligence",
    en: "Stereotype threat occurs when:",
    zh: "刻板印象威胁（stereotype threat）发生在：",
    o: ["people worry about confirming a negative stereotype about their group, and anxiety harms performance", "a test is translated into another language", "a test has too many easy items", "people are given extra time"],
    oz: ["人们担心印证本群体的负面刻板印象，焦虑反而损害表现", "测验被翻译成另一种语言", "测验太简单", "人们获得额外时间"],
    a: 0,
    why: "Stereotype threat = 担心自己的表现会证实群体负面刻板印象，这种焦虑会拉低表现。"
  },

  /* ================= 10. Motivated Behavior ================= */
  {
    id: "motivation-1", ch: "motivation",
    en: "Motivation is defined as:",
    zh: "动机（motivation）被定义为：",
    o: ["the process that determines the reinforcement value of an outcome", "the ability to control emotions", "the storage of energy in fat cells", "the perception of bodily changes"],
    oz: ["决定某一结果强化价值的过程", "控制情绪的能力", "脂肪细胞储存能量", "对身体变化的知觉"],
    a: 0,
    why: "Motivation = 决定某个结果对个体有多大 reinforcement value 的过程。"
  },
  {
    id: "motivation-2", ch: "motivation",
    en: "A major weakness of drive theories is that they:",
    zh: "驱力理论的一大弱点是：",
    o: ["imply we always try to reduce stimulation, never increase it", "ignore biological needs entirely", "cannot explain homeostasis", "apply only to animals"],
    oz: ["暗示我们总是降低刺激、从不增加刺激", "完全忽视生理需要", "无法解释稳态", "只适用于动物"],
    a: 0,
    why: "Drive theories 的弱点：好像我们总在降低 stimulation，从不主动增加；也忽略外部刺激。"
  },
  {
    id: "motivation-3", ch: "motivation",
    en: "Homeostasis is:",
    zh: "稳态（homeostasis）是：",
    o: ["the body's tendency to maintain a stable internal state", "the tendency to seek new stimulation", "the influence of external incentives", "the phase of sexual resolution"],
    oz: ["身体维持稳定内部状态的倾向", "寻求新刺激的倾向", "外部诱因的影响", "性反应的消退期"],
    a: 0,
    why: "Homeostasis = 身体把某些变量维持在稳定水平（如体温、血糖）。"
  },
  {
    id: "motivation-4", ch: "motivation",
    en: "Incentive theories emphasize:",
    zh: "诱因理论强调：",
    o: ["internal drive reduction only", "external stimuli that pull behavior", "unconscious conflict", "cognitive dissonance"],
    oz: ["只强调内部驱力降低", "拉动行为的外部刺激", "无意识冲突", "认知失调"],
    a: 1,
    why: "Incentive theories 强调外部刺激（incentives）对行为的吸引；单独使用不完整，需与 drive/homeostasis 结合。"
  },
  {
    id: "motivation-5", ch: "motivation",
    en: "An intrinsic reward is:",
    zh: "内在奖励（intrinsic reward）是：",
    o: ["an incentive external to the activity", "internal motivation, such as enjoyment of the activity itself", "a reward given by a teacher", "a deadline set by someone else"],
    oz: ["活动之外的外部诱因", "内部动机，如享受活动本身", "老师给的奖励", "别人设定的截止时间"],
    a: 1,
    why: "Intrinsic reward = internal motivation（兴趣、成就感）；extrinsic reward = incentives（钱、分数）。"
  },
  {
    id: "motivation-6", ch: "motivation",
    en: "The most powerful goals for motivating people are:",
    zh: "最能激励人的目标通常是：",
    o: ["vague and easy", "specific, difficult, and realistic", "impossible but exciting", "set by others without feedback"],
    oz: ["模糊而容易", "具体、困难但现实", "不可能但刺激", "别人设定且无反馈"],
    a: 1,
    why: "具体、困难但现实的目标最有力，配合承诺、反馈与公平奖励。"
  },
  {
    id: "motivation-7", ch: "motivation",
    en: "The mere measurement effect is the finding that:",
    zh: "单纯测量效应（mere measurement effect）是指：",
    o: ["estimating your probability of doing an activity increases the probability you do it", "measuring a variable changes the instrument", "people work harder when watched", "deadlines always reduce performance"],
    oz: ["估计自己做某事的概率会提高实际去做的概率", "测量变量会改变仪器", "被观察时更努力", "截止时间总会降低表现"],
    a: 0,
    why: "Mere measurement effect = 让你估计「我会不会做某事」，这个估计本身提高了你去做该事的概率。"
  },
  {
    id: "motivation-8", ch: "motivation",
    en: "The scientific-management approach assumes that:",
    zh: "科学管理取向假设：",
    o: ["employees like variety and responsibility", "most employees are lazy and the job should be made simple and foolproof", "workers are motivated only by intrinsic rewards", "leadership should be transformational"],
    oz: ["员工喜欢多样性与责任", "多数员工懒惰，工作应简化到傻瓜化", "工人只受内在奖励驱动", "领导应是变革型的"],
    a: 1,
    why: "Scientific management（泰勒制）= 认为员工 lazy, indifferent, uncreative，工作应简单、foolproof；human-relations 才强调 variety/responsibility。"
  },
  {
    id: "motivation-9", ch: "motivation",
    en: "A transformational leader is one who:",
    zh: "变革型领导（transformational leader）是：",
    o: ["focuses on rewards and punishments for performance", "inspires and changes followers' goals and values", "makes all decisions alone", "avoids giving feedback"],
    oz: ["以绩效奖惩为核心", "激励并改变下属的目标与价值观", "独自做所有决定", "避免给反馈"],
    a: 1,
    why: "Transformational leader 激励、改变下属目标与价值观；transactional leader 以奖惩交换绩效。"
  },
  {
    id: "motivation-10", ch: "motivation",
    en: "Job burnout is:",
    zh: "职业倦怠（job burnout）是：",
    o: ["a long-lasting sense of mental and physical exhaustion and discouragement", "a temporary feeling of boredom", "high job satisfaction", "a type of leadership style"],
    oz: ["长期的心理与身体疲惫、挫败感", "暂时的无聊感", "高工作满意度", "一种领导风格"],
    a: 0,
    why: "Job burnout = long-lasting mental and physical exhaustion and discouragement。"
  },
  {
    id: "motivation-11", ch: "motivation",
    en: "Which is the brain's main energy source?",
    zh: "大脑的主要能量来源是：",
    o: ["glucose", "insulin", "leptin", "estradiol"],
    oz: ["葡萄糖", "胰岛素", "瘦素", "雌二醇"],
    a: 0,
    why: "Glucose 是血液中最丰富的糖，也是大脑最主要的能量来源；insulin 帮助葡萄糖进入细胞。"
  },
  {
    id: "motivation-12", ch: "motivation",
    en: "Leptin is a hormone released by:",
    zh: "瘦素（leptin）由什么释放？",
    o: ["fat cells, in amounts proportional to their mass", "the pancreas, in response to glucose", "the ovaries, during the menstrual cycle", "the brain, during sleep"],
    oz: ["脂肪细胞，释放量与脂肪量成正比", "胰腺，响应葡萄糖", "卵巢，月经周期中", "大脑，睡眠时"],
    a: 0,
    why: "Leptin = 脂肪细胞按 mass 比例释放的激素，参与长期能量平衡与饱腹信号。"
  },
  {
    id: "motivation-13", ch: "motivation",
    en: "Body mass index (BMI) is calculated as:",
    zh: "身体质量指数（BMI）的计算方式是：",
    o: ["weight in kg divided by height in meters squared", "height in meters divided by weight in kg", "weight in pounds times height in inches", "waist circumference divided by height"],
    oz: ["体重（kg）除以身高（米）的平方", "身高（米）除以体重（kg）", "体重（磅）乘身高（英寸）", "腰围除以身高"],
    a: 0,
    why: "BMI = kg / m²，用于衡量体重相对身高的比例。"
  },
  {
    id: "motivation-14", ch: "motivation",
    en: "The four stages of sexual arousal, in order, are:",
    zh: "性唤起的四个阶段依次是：",
    o: ["excitement → plateau → orgasm → resolution", "plateau → excitement → resolution → orgasm", "excitement → orgasm → plateau → resolution", "resolution → plateau → orgasm → excitement"],
    oz: ["兴奋→平台→高潮→消退", "平台→兴奋→消退→高潮", "兴奋→高潮→平台→消退", "消退→平台→高潮→兴奋"],
    a: 0,
    why: "四阶段：excitement, plateau, orgasm, resolution。"
  },
  {
    id: "motivation-15", ch: "motivation",
    en: "Which hormone is present in higher quantities in males than in females?",
    zh: "哪种激素在男性体内含量高于女性？",
    o: ["estradiol", "testosterone", "leptin", "insulin"],
    oz: ["雌二醇", "睾酮", "瘦素", "胰岛素"],
    a: 1,
    why: "Testosterone 在男性中更高；estradiol 在女性中更高。"
  },

  /* ================= 11. Emotions, Stress, and Health ================= */
  {
    id: "emotion-1", ch: "emotion",
    en: "Very brief, sudden emotional expressions are called:",
    zh: "非常短暂、突然的情绪表情叫：",
    o: ["microexpressions", "self-reports", "polygraphs", "flashbacks"],
    oz: ["微表情", "自我报告", "测谎仪", "闪回"],
    a: 0,
    why: "Microexpressions = very brief, sudden emotional expressions，属于 behavioral observations。"
  },
  {
    id: "emotion-2", ch: "emotion",
    en: "The broaden-and-build hypothesis states that a happy mood:",
    zh: "拓展—建构假说（broaden-and-build）认为，愉快情绪：",
    o: ["narrows attention to a single detail", "increases readiness to explore new ideas and opportunities", "blocks moral reasoning", "reduces social behavior"],
    oz: ["把注意缩窄到单一细节", "提高探索新想法与新机会的准备度", "阻断道德推理", "减少社会行为"],
    a: 1,
    why: "Broaden-and-build = 好心情拓宽认知与行为库，让人更愿意探索新想法和机会。"
  },
  {
    id: "emotion-3", ch: "emotion",
    en: "The James-Lange theory says the feeling aspect of emotion comes from:",
    zh: "詹姆斯—兰格理论认为，情绪的感受方面来自：",
    o: ["cognitive appraisal of the situation", "perception of bodily changes", "facial feedback only", "the amygdala"],
    oz: ["对情境的认知评价", "对身体变化的知觉", "仅面部反馈", "杏仁核"],
    a: 1,
    why: "James-Lange：先有身体变化（心跳、出汗等），对 bodily changes 的知觉才产生情绪感受。"
  },
  {
    id: "emotion-4", ch: "emotion",
    en: "Schachter and Singer's theory emphasizes that:",
    zh: "沙赫特—辛格理论强调：",
    o: ["bodily changes alone determine emotion", "cognitive appraisal of the situation identifies the type of emotion", "emotions are entirely innate", "facial expressions are unrelated to emotion"],
    oz: ["身体变化单独决定情绪", "对情境的认知评价决定情绪类型", "情绪完全先天", "面部表情与情绪无关"],
    a: 1,
    why: "Schachter-Singer：生理唤醒 + 对情境的 cognitive appraisal，评价决定你体验到的情绪类型。"
  },
  {
    id: "emotion-5", ch: "emotion",
    en: "Which is NOT one of the criteria for a basic emotion?",
    zh: "下列哪项不是「基本情绪」的判定标准？",
    o: ["emerges early in life", "similar across cultures", "has a distinct physiology", "can be measured by an IQ test"],
    oz: ["生命早期出现", "跨文化相似", "有独特生理反应", "能用 IQ 测验测量"],
    a: 3,
    why: "基本情绪标准：早期出现、跨文化相似、有 distinct physiology、可能有独特面部表情；与 IQ 测验无关。"
  },
  {
    id: "emotion-6", ch: "emotion",
    en: "Emotional intelligence is the ability to:",
    zh: "情绪智力（emotional intelligence）是：",
    o: ["suppress all emotions", "perceive, understand, and use emotions in making decisions", "score high on IQ tests", "avoid stress completely"],
    oz: ["压抑所有情绪", "感知、理解情绪并用于决策", "在 IQ 测验中得高分", "完全避免压力"],
    a: 1,
    why: "Emotional intelligence = 感知、想象、理解情绪，并把情绪信息用于决策。"
  },
  {
    id: "emotion-7", ch: "emotion",
    en: "Disgust is a reaction to:",
    zh: "厌恶（disgust）是对什么反应？",
    o: ["something that would make you feel contaminated if it got into your mouth", "a violation of community standards", "a violation of your rights", "a loss"],
    oz: ["如果进入嘴里会让你觉得被污染的东西", "违反社区标准", "侵犯你的权利", "失去"],
    a: 0,
    why: "Disgust = 对可能污染口腔之物的反应；contempt 对应违反社区标准，anger 对应权利/期望被侵犯。"
  },
  {
    id: "emotion-8", ch: "emotion",
    en: "Variations in fear and anxiety are most closely related to activity of the:",
    zh: "恐惧与焦虑的个体差异最与哪个脑区活动相关？",
    o: ["amygdala", "hippocampus", "cerebellum", "corpus callosum"],
    oz: ["杏仁核", "海马体", "小脑", "胼胝体"],
    a: 0,
    why: "Amygdala 与 fear/anxiety 密切相关；anxiety 也表现为 startle reflex 增强。"
  },
  {
    id: "emotion-9", ch: "emotion",
    en: "A polygraph mainly measures:",
    zh: "测谎仪主要测量：",
    o: ["brain waves during sleep", "sympathetic nervous system arousal", "the size of the amygdala", "verbal memory"],
    oz: ["睡眠时的脑电波", "交感神经系统的唤醒", "杏仁核大小", "言语记忆"],
    a: 1,
    why: "Polygraph 记录 sympathetic arousal：血压、心率、呼吸率、皮肤电导等。"
  },
  {
    id: "emotion-10", ch: "emotion",
    en: "Subjective well-being is:",
    zh: "主观幸福感（subjective well-being）是：",
    o: ["a self-evaluation of one's life as pleasant, interesting, satisfying, and meaningful", "the absence of all negative events", "the amount of money a person earns", "the ability to hide emotions"],
    oz: ["对自己生活愉快、有趣、满意且有意义的自我评价", "没有任何负面事件", "个人收入", "隐藏情绪的能力"],
    a: 0,
    why: "Subjective well-being = 对自己生活的 self-evaluation，是 positive psychology 的核心概念。"
  },
  {
    id: "emotion-11", ch: "emotion",
    en: "Selye defined stress as:",
    zh: "塞利（Selye）把压力定义为：",
    o: ["the nonspecific response of the body to any demand made upon it", "a purely psychological feeling of worry", "the absence of coping resources", "a specific response to danger only"],
    oz: ["身体对任何要求的非特异性反应", "纯粹的心理担忧", "缺乏应对资源", "仅对危险的特定反应"],
    a: 0,
    why: "Selye：stress = nonspecific response of the body to any demand，愉快或不愉快的变化都能引起。"
  },
  {
    id: "emotion-12", ch: "emotion",
    en: "The three stages of the general adaptation syndrome are:",
    zh: "一般适应综合征（GAS）的三个阶段是：",
    o: ["alarm → resistance → exhaustion", "excitement → plateau → resolution", "appraisal → coping → reappraisal", "alarm → recovery → growth"],
    oz: ["警觉→抵抗→衰竭", "兴奋→平台→消退", "评价→应对→再评价", "警觉→恢复→成长"],
    a: 0,
    why: "GAS：alarm（警觉）、resistance（抵抗）、exhaustion（衰竭）。"
  },
  {
    id: "emotion-13", ch: "emotion",
    en: "PTSD is a condition marked by:",
    zh: "创伤后应激障碍（PTSD）的特征是：",
    o: ["prolonged anxiety and depression after a traumatic event", "a complete loss of memory", "excessive happiness", "a single panic attack"],
    oz: ["创伤事件后长期的焦虑与抑郁", "完全失忆", "过度快乐", "一次惊恐发作"],
    a: 0,
    why: "PTSD = 创伤后 prolonged anxiety and depression，有些人情绪反应长期改变，且个体易感性不同。"
  },
  {
    id: "emotion-14", ch: "emotion",
    en: "Resilience is:",
    zh: "心理韧性（resilience）是：",
    o: ["the ability to handle difficult situations with a minimum of distress", "the tendency to avoid all challenges", "the inability to recover from stress", "a type of coping that changes the situation"],
    oz: ["以最小痛苦应对困难情境的能力", "回避一切挑战的倾向", "无法从压力中恢复", "改变情境的应对方式"],
    a: 0,
    why: "Resilience = 面对困难情境时把痛苦降到最低的能力。"
  },
  {
    id: "emotion-15", ch: "emotion",
    en: "Which is a problem-focused coping strategy?",
    zh: "下列哪项是问题聚焦应对（problem-focused coping）？",
    o: ["making a plan to change the stressful situation", "denying that the problem exists", "reappraising the event as less threatening", "seeking emotional support only"],
    oz: ["制定计划改变压力情境", "否认问题存在", "把事件重新评价为威胁较小", "只寻求情感支持"],
    a: 0,
    why: "Problem-focused coping 直接改变压力源；reappraisal 是重新评价；emotion-focused 是调节情绪反应。"
  },

  /* ================= 12. Social Psychology ================= */
  {
    id: "social-1", ch: "social",
    en: "Altruistic behavior is:",
    zh: "利他行为（altruistic behavior）是：",
    o: ["helping others without a benefit to ourselves", "helping only when rewarded", "competing for limited resources", "following group norms to fit in"],
    oz: ["帮助他人而不求自身利益", "只在有奖励时帮助", "争夺有限资源", "为合群而遵守群体规范"],
    a: 0,
    why: "Altruism = helping others without a benefit to ourselves；人们也想获得公平、乐于助人的声誉。"
  },
  {
    id: "social-2", ch: "social",
    en: "Diffusion of responsibility is the tendency to:",
    zh: "责任分散（diffusion of responsibility）是指：",
    o: ["feel less responsible when others are present", "take more responsibility in groups", "blame others for one's own failure", "conform to a wrong majority"],
    oz: ["他人在场时感到责任更小", "在群体中承担更多责任", "把自己的失败怪别人", "顺从错误的多数"],
    a: 0,
    why: "Diffusion of responsibility：在场人越多，每个人越觉得「不该我管」，导致旁观者不行动。"
  },
  {
    id: "social-3", ch: "social",
    en: "Pluralistic ignorance occurs when people:",
    zh: "多元无知（pluralistic ignorance）发生在人们：",
    o: ["assume others understand the situation, so no one acts", "publicly agree while privately disagree", "work less hard in a group", "become more extreme after discussion"],
    oz: ["以为别人明白情况，于是没人行动", "公开同意但私下反对", "在群体中少出力", "讨论后变得更极端"],
    a: 0,
    why: "Pluralistic ignorance：每个人都以为别人知道该怎么做/不觉得有问题，于是都不行动。"
  },
  {
    id: "social-4", ch: "social",
    en: "Social loafing is the tendency to:",
    zh: "社会惰化（social loafing）是指：",
    o: ["work less hard when sharing work with others", "work harder in a group", "help others without reward", "conform to group pressure"],
    oz: ["与他人共同工作时少出力", "在群体中更努力", "不求回报地帮助他人", "顺从群体压力"],
    a: 0,
    why: "Social loafing = 与他人分担工作时，个人努力下降（「搭便车」）。"
  },
  {
    id: "social-5", ch: "social",
    en: "Deindividuation is:",
    zh: "去个体化（deindividuation）是：",
    o: ["perceiving oneself or others as anonymous, without a real personality", "perceiving others as less than human", "taking personal credit for success", "changing behavior to match others"],
    oz: ["把自己或他人视为匿名、没有真实人格", "把他人视为非人", "把成功归功于自己", "改变行为以符合他人"],
    a: 0,
    why: "Deindividuation = 感到匿名、失去个人身份与责任；dehumanization 才是把他人视为非人。"
  },
  {
    id: "social-6", ch: "social",
    en: "A belief or expectation about a group of people is a:",
    zh: "对某一群体持有的信念或预期是：",
    o: ["stereotype", "prejudice", "discrimination", "attribution"],
    oz: ["刻板印象", "偏见", "歧视", "归因"],
    a: 0,
    why: "Stereotype = 对群体的 belief/expectation（认知）；prejudice = 不利的 attitude（情感）；discrimination = 行为。"
  },
  {
    id: "social-7", ch: "social",
    en: "An unfavorable attitude toward a group of people is:",
    zh: "对某一群体的不利态度是：",
    o: ["stereotype", "prejudice", "discrimination", "conformity"],
    oz: ["刻板印象", "偏见", "歧视", "从众"],
    a: 1,
    why: "Prejudice = 对群体的 unfavorable attitude；stereotype 是认知信念，discrimination 是差别对待行为。"
  },
  {
    id: "social-8", ch: "social",
    en: "The Implicit Association Test (IAT) measures:",
    zh: "内隐联想测验（IAT）测量：",
    o: ["reaction times to combinations of categories", "explicit attitudes by questionnaire", "intelligence quotient", "memory span"],
    oz: ["对类别组合的反应时", "通过问卷测外显态度", "智商", "记忆广度"],
    a: 0,
    why: "IAT 通过测量对类别组合（如花与愉快）的反应时，间接评估内隐联想。"
  },
  {
    id: "social-9", ch: "social",
    en: "In Kelley's covariation model, high consensus information suggests:",
    zh: "凯利协变模型中，高一致性（consensus）信息提示：",
    o: ["an internal attribution", "an external attribution", "a stable personality trait", "self-serving bias"],
    oz: ["内部归因", "外部归因", "稳定人格特质", "自利偏差"],
    a: 1,
    why: "Consensus 高 = 大家都这样 → 外部/情境归因；consensus 低才更可能归因于这个人。"
  },
  {
    id: "social-10", ch: "social",
    en: "Attributing someone's behavior to their personality or ability is:",
    zh: "把某人的行为归因于其人格或能力，是：",
    o: ["internal attribution", "external attribution", "situational attribution", "diffusion of responsibility"],
    oz: ["内部归因", "外部归因", "情境归因", "责任分散"],
    a: 0,
    why: "Internal attribution 基于 attitudes, personality, abilities；external 基于情境。"
  },
  {
    id: "social-11", ch: "social",
    en: "The actor-observer effect is the tendency to:",
    zh: "行动者—观察者效应是指：",
    o: ["attribute our own actions to external causes while attributing others' behavior to internal causes", "take credit for success and blame others for failure", "conform to a wrong majority", "work less hard in groups"],
    oz: ["把自己的行为归因于外部，把别人的行为归因于内部", "成功归自己、失败怪别人", "顺从错误多数", "在群体中少出力"],
    a: 0,
    why: "Actor-observer effect：对自己宽容（情境），对别人苛刻（人格）。"
  },
  {
    id: "social-12", ch: "social",
    en: "The fundamental attribution error is the tendency to:",
    zh: "基本归因错误（FAE）是指：",
    o: ["overestimate internal causes and underestimate external factors for others' behavior", "overestimate the situation for our own behavior", "assume everyone agrees with us", "change our behavior to match others"],
    oz: ["解释他人行为时高估内部原因、低估外部因素", "解释自己行为时高估情境", "以为所有人都同意自己", "改变行为以符合他人"],
    a: 0,
    why: "FAE = 对别人的行为作 internal attribution，低估情境力量（如湿楼梯滑倒却说人笨拙）。"
  },
  {
    id: "social-13", ch: "social",
    en: "Taking credit for success but blaming the situation for failure is:",
    zh: "成功归功于自己、失败归咎于情境，是：",
    o: ["self-serving bias", "fundamental attribution error", "actor-observer effect", "self-fulfilling prophecy"],
    oz: ["自利偏差", "基本归因错误", "行动者—观察者效应", "自证预言"],
    a: 0,
    why: "Self-serving bias = 用对自尊有利的方式归因：成功归己、失败归环境。"
  },
  {
    id: "social-14", ch: "social",
    en: "A student stays up all night before an exam, creating an excuse for possible failure. This is:",
    zh: "学生考前一晚故意不睡，为可能的失败准备借口，这是：",
    o: ["self-handicapping", "self-serving bias", "learned helplessness", "social loafing"],
    oz: ["自我妨碍", "自利偏差", "习得性无助", "社会惰化"],
    a: 0,
    why: "Self-handicapping = 故意给自己制造不利条件，失败时就有借口（没睡、没复习）。"
  },
  {
    id: "social-15", ch: "social",
    en: "The central route to persuasion involves:",
    zh: "说服的中心路径涉及：",
    o: ["superficial factors such as attractiveness", "evaluating the evidence and reasoning logically", "relying on fear only", "following social norms automatically"],
    oz: ["吸引力等表面因素", "评估证据并进行逻辑推理", "只依赖恐惧", "自动跟随社会规范"],
    a: 1,
    why: "Central route = 认真评估论据、逻辑推理；peripheral route = 用表面因素（吸引力、数量等）说服。"
  },
  {
    id: "social-16", ch: "social",
    en: "Starting with a modest request and then following it with a larger request is the:",
    zh: "先提出一个小请求，再提出更大请求，是：",
    o: ["foot-in-the-door technique", "door-in-the-face technique", "bait-and-switch technique", "that's-not-all technique"],
    oz: ["登门槛技术", "留面子技术", "诱饵调包", "额外赠送技术"],
    a: 0,
    why: "Foot-in-the-door：先答应小请求，之后更难拒绝大请求。"
  },
  {
    id: "social-17", ch: "social",
    en: "Group polarization is the tendency for a group that already leans in one direction to:",
    zh: "群体极化（group polarization）是指原本有倾向的群体在讨论后：",
    o: ["become more extreme", "become more moderate", "split into two equal groups", "avoid making any decision"],
    oz: ["变得更极端", "变得更温和", "分裂成两个相等群体", "避免做任何决定"],
    a: 0,
    why: "Group polarization = 讨论后群体立场向原倾向更极端的方向移动。"
  },
  {
    id: "social-18", ch: "social",
    en: "Groupthink is the tendency for group members to:",
    zh: "群体思维（groupthink）是指群体成员：",
    o: ["suppress doubts for fear of disrupting harmony", "become more extreme after discussion", "work less hard when sharing work", "change behavior to match others"],
    oz: ["因害怕破坏和谐而压抑疑虑", "讨论后变得更极端", "共同工作时少出力", "改变行为以符合他人"],
    a: 0,
    why: "Groupthink = 为维持群体和谐而压制异议，导致决策质量下降。"
  },
  {
    id: "social-19", ch: "social",
    en: "Milgram's obedience study demonstrated that:",
    zh: "米尔格拉姆的服从研究说明：",
    o: ["people will often obey an authority even when told to harm others", "people never obey harmful orders", "group discussion makes people more moderate", "altruism is always rewarded"],
    oz: ["即使被要求伤害他人，人们也常服从权威", "人们从不服从有害命令", "群体讨论让人更温和", "利他总会被奖励"],
    a: 0,
    why: "Milgram：多数普通人在权威指令下会持续施加（自以为的）电击，说明情境与权威的力量。"
  },
  {
    id: "social-20", ch: "social",
    en: "The Stanford prison experiment illustrated the power of:",
    zh: "斯坦福监狱实验说明了什么的力量？",
    o: ["roles and situational forces on behavior", "genetic inheritance", "intelligence differences", "classical conditioning"],
    oz: ["角色与情境力量对行为的影响", "遗传", "智力差异", "经典条件作用"],
    a: 0,
    why: "Stanford prison experiment 显示 assigned roles 与情境会强烈塑造行为（也因伦理问题备受争议）。"
  }
];
