/* PSY1000 · Week 15 Disorders and Treatment（补充题库）
 * 课程 deck 为 “Disorders and Treatment (Slides)”；这里补 24 道常考概念/治疗题。
 */
(function () {
  "use strict";

  var P = [
    {
      id: "clinical-11", ch: "clinical", past: false,
      en: "The DSM-5 is best described as:",
      zh: "DSM-5 最好描述为：",
      o: ["A classification manual for mental disorders", "A textbook of psychotherapy techniques", "A law regulating psychiatric hospitals", "A test of intelligence"],
      oz: ["精神障碍的分类手册", "心理治疗技术教材", "监管精神病院的法律", "智力测验"],
      a: 0,
      why: "DSM-5（Diagnostic and Statistical Manual of Mental Disorders, 5th ed.）是精神障碍的诊断与分类手册，提供症状标准、病程与排除标准。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR（APA, 2022）。"
    },
    {
      id: "clinical-12", ch: "clinical", past: false,
      en: "Anxiety disorders are characterized primarily by:",
      zh: "焦虑障碍的主要特征是：",
      o: ["Excessive fear or anxiety and related behavioral disturbances", "A complete loss of contact with reality", "Persistent memory loss", "Lack of motivation to eat"],
      oz: ["过度的恐惧或焦虑及相关行为紊乱", "完全脱离现实", "持续记忆丧失", "缺乏进食动机"],
      a: 0,
      why: "Anxiety disorders 以过度、持续的 fear/anxiety 及回避等行为紊乱为核心；精神病性障碍才以脱离现实为主。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 焦虑障碍总论。"
    },
    {
      id: "clinical-13", ch: "clinical", past: false,
      en: "Generalized anxiety disorder (GAD) is best described as:",
      zh: "广泛性焦虑障碍（GAD）最好描述为：",
      o: ["Excessive worry occurring more days than not for at least 6 months", "A sudden 10-minute panic attack", "Fear of one specific object", "A manic episode lasting one week"],
      oz: ["超过一半日子出现过度担忧，持续至少 6 个月", "突然发作的 10 分钟惊恐", "对某一特定物体的恐惧", "持续一周的躁狂发作"],
      a: 0,
      why: "GAD = 难以控制的过度担忧，more days than not，持续至少 6 个月，伴坐立不安、易疲劳、注意力难集中、易怒、肌肉紧张、睡眠障碍。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR GAD 诊断标准。"
    },
    {
      id: "clinical-14", ch: "clinical", past: false,
      en: "A specific phobia is:",
      zh: "特定恐惧症（specific phobia）是：",
      o: ["Marked fear or anxiety about a specific object or situation", "Fear of all social situations", "A false belief of persecution", "A mood episode lasting two weeks"],
      oz: ["对特定物体或情境的显著恐惧或焦虑", "对所有社交情境的恐惧", "被迫害的错误信念", "持续两周的心境发作"],
      a: 0,
      why: "Specific phobia = 对特定对象/情境（如蛇、 heights、飞行）的显著恐惧，通常立即引发焦虑并导致回避。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 特定恐惧症。"
    },
    {
      id: "clinical-15", ch: "clinical", past: false,
      en: "Social anxiety disorder is characterized by fear of:",
      zh: "社交焦虑障碍的核心恐惧是：",
      o: ["Negative evaluation or embarrassment in social situations", "Contamination from germs", "Losing a loved one", "Having a panic attack while asleep"],
      oz: ["在社交情境中被负面评价或出丑", "被细菌污染", "失去亲人", "睡眠中惊恐发作"],
      a: 0,
      why: "Social anxiety disorder = 对社交/表演情境中可能被 negative evaluation、羞辱或尴尬的显著恐惧，常导致回避。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 社交焦虑障碍。"
    },
    {
      id: "clinical-16", ch: "clinical", past: false,
      en: "A panic attack is:",
      zh: "惊恐发作（panic attack）是：",
      o: ["An abrupt surge of intense fear or discomfort that peaks within minutes", "A gradual increase in worry over six months", "A persistent low mood for two weeks", "A false sensory perception"],
      oz: ["突然出现的强烈恐惧或不适，几分钟内达到高峰", "六个月里逐渐增加的担忧", "持续两周的低落心境", "错误的感官知觉"],
      a: 0,
      why: "Panic attack = abrupt surge of intense fear/discomfort，通常在几分钟内达峰，伴心悸、出汗、发抖、气短、胸痛、濒死感等。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 惊恐发作标准。"
    },
    {
      id: "clinical-17", ch: "clinical", past: false,
      en: "In OCD, an obsession is a ______ and a compulsion is a ______.",
      zh: "在强迫症中，obsession 是 ______，compulsion 是 ______。",
      o: ["recurrent intrusive thought; repetitive behavior or mental act", "repetitive behavior; intrusive thought", "false belief; hallucination", "mood episode; anxiety attack"],
      oz: ["反复闯入的想法；重复行为或心理动作", "重复行为；闯入性想法", "错误信念；幻觉", "心境发作；焦虑发作"],
      a: 0,
      why: "Obsession = 反复、闯入性的想法/冲动/意象；compulsion = 为降低焦虑而重复进行的行为或心理动作（如洗手、检查）。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 强迫症。"
    },
    {
      id: "clinical-18", ch: "clinical", past: false,
      en: "Which is a core symptom cluster of PTSD?",
      zh: "下列哪项是 PTSD 的核心症状群？",
      o: ["Reexperiencing, avoidance, negative cognitions/mood, and hyperarousal", "Delusions and hallucinations only", "Manic episodes and grandiosity", "Compulsions and obsessions only"],
      oz: ["再体验、回避、负性认知/情绪、过度唤醒", "只有妄想和幻觉", "躁狂发作与夸大", "只有强迫行为与强迫观念"],
      a: 0,
      why: "PTSD 四大症状群：intrusion/reexperiencing（闪回、噩梦）、avoidance（回避线索）、negative alterations in cognition/mood、hyperarousal（警觉增高、易惊）。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR PTSD。"
    },
    {
      id: "clinical-19", ch: "clinical", past: false,
      en: "Major depressive disorder requires depressed mood or loss of interest for at least:",
      zh: "重性抑郁障碍要求抑郁心境或兴趣丧失持续至少：",
      o: ["2 weeks", "2 days", "6 months", "2 years"],
      oz: ["2 周", "2 天", "6 个月", "2 年"],
      a: 0,
      why: "MDD = 抑郁心境或 anhedonia 持续至少 2 周，并伴睡眠、食欲、精力、注意力、自责、自杀意念等症状。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 重性抑郁障碍。"
    },
    {
      id: "clinical-20", ch: "clinical", past: false,
      en: "Bipolar I disorder is defined by the presence of:",
      zh: "双相 I 型障碍的定义性特征是：",
      o: ["At least one manic episode", "At least one panic attack", "At least one obsession", "At least one phobia"],
      oz: ["至少一次躁狂发作", "至少一次惊恐发作", "至少一个强迫观念", "至少一个恐惧症"],
      a: 0,
      why: "Bipolar I = 至少一次 manic episode（情绪高涨/易怒、精力增加、睡眠需求减少、夸大、冲动），通常也有抑郁发作。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 双相 I 型。"
    },
    {
      id: "clinical-21", ch: "clinical", past: false,
      en: "Which are positive symptoms of schizophrenia?",
      zh: "下列哪些是精神分裂症的阳性症状？",
      o: ["Delusions and hallucinations", "Flat affect and avolition", "Alogia and social withdrawal", "Anhedonia and apathy"],
      oz: ["妄想与幻觉", "情感平淡与意志减退", "言语贫乏与社交退缩", "快感缺失与冷漠"],
      a: 0,
      why: "Positive symptoms = 正常功能之外的附加表现，如 delusions、hallucinations、disorganized speech/behavior；negative symptoms 是功能缺失（flat affect、avolition、alogia）。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 精神分裂症。"
    },
    {
      id: "clinical-22", ch: "clinical", past: false,
      en: "Flat affect, alogia, and avolition are examples of:",
      zh: "情感平淡、言语贫乏、意志减退属于：",
      o: ["Negative symptoms of schizophrenia", "Positive symptoms of schizophrenia", "Manic symptoms", "Anxiety symptoms"],
      oz: ["精神分裂症的阴性症状", "精神分裂症的阳性症状", "躁狂症状", "焦虑症状"],
      a: 0,
      why: "Negative symptoms = 正常功能缺损：flat affect（情感平淡）、alogia（言语贫乏）、avolition（意志减退）、anhedonia、social withdrawal。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 精神分裂症。"
    },
    {
      id: "clinical-23", ch: "clinical", past: false,
      en: "A hallucination differs from a delusion because a hallucination is:",
      zh: "幻觉与妄想的区别在于，幻觉是：",
      o: ["A false sensory perception without external stimulus", "A false belief held despite evidence", "A repetitive behavior", "An exaggerated mood"],
      oz: ["没有外部刺激的错误感官知觉", "不顾证据坚持的错误信念", "重复行为", "夸大的心境"],
      a: 0,
      why: "Hallucination = 无外部刺激的虚假感知（如听声）；delusion = 与证据不符、坚信不疑的错误信念（如被害妄想）。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 精神病性症状。"
    },
    {
      id: "clinical-24", ch: "clinical", past: false,
      en: "The diathesis-stress model proposes that mental disorders result from:",
      zh: "素质—压力模型（diathesis-stress model）认为精神障碍来自：",
      o: ["A genetic/biological vulnerability interacting with environmental stress", "A single gene mutation only", "Childhood trauma only", "A virus infection only"],
      oz: ["遗传/生物易感性与环境压力的交互作用", "仅单个基因突变", "仅童年创伤", "仅病毒感染"],
      a: 0,
      why: "Diathesis-stress：个体先有 vulnerability（遗传、气质、早期经历），在环境 stress 触发下发展出障碍；不是单一原因。",
      src: "依据：课程教材 Disorders and Treatment 章节；diathesis-stress model。"
    },
    {
      id: "clinical-25", ch: "clinical", past: false,
      en: "Antisocial personality disorder is characterized by:",
      zh: "反社会人格障碍的特征是：",
      o: ["Disregard for and violation of the rights of others", "Extreme fear of abandonment and unstable relationships", "Two or more distinct identities", "Excessive worry about many things"],
      oz: ["漠视并侵犯他人权利", "极度害怕被抛弃、关系不稳定", "两个或以上不同身份", "对许多事情过度担忧"],
      a: 0,
      why: "Antisocial PD = 漠视/侵犯他人权利，欺骗、冲动、攻击、不负责任、缺乏悔意；通常在 15 岁前有 conduct disorder 迹象。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 反社会人格障碍。"
    },
    {
      id: "clinical-26", ch: "clinical", past: false,
      en: "Borderline personality disorder is most associated with:",
      zh: "边缘型人格障碍最与什么相关？",
      o: ["Instability in relationships, self-image, and affect, with fear of abandonment", "Grandiose delusions and hallucinations", "Persistent low mood for two weeks", "Specific fear of heights"],
      oz: ["关系、自我形象与情绪不稳定，害怕被抛弃", "夸大妄想与幻觉", "持续两周的低落心境", "对高处的特定恐惧"],
      a: 0,
      why: "Borderline PD = 人际关系、自我形象、情感的不稳定与明显冲动，常有 abandonment fear、identity disturbance、自伤。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 边缘型人格障碍。"
    },
    {
      id: "clinical-27", ch: "clinical", past: false,
      en: "Dissociative identity disorder is characterized by:",
      zh: "解离性身份障碍的特征是：",
      o: ["Two or more distinct personality states or identities", "One persistent delusion", "A manic episode", "A specific phobia"],
      oz: ["两个或以上不同的人格状态/身份", "一个持续妄想", "一次躁狂发作", "一个特定恐惧症"],
      a: 0,
      why: "DID = 出现两个或以上 distinct personality states/identities，伴记忆断裂；常与严重童年创伤相关。",
      src: "依据：课程教材 Disorders and Treatment 章节；DSM-5-TR 解离性身份障碍。"
    },
    {
      id: "clinical-28", ch: "clinical", past: false,
      en: "Cognitive-behavioral therapy (CBT) primarily targets:",
      zh: "认知行为疗法（CBT）主要针对：",
      o: ["Maladaptive thoughts and behaviors", "Unconscious conflicts from childhood only", "Genetic mutations", "Brain surgery"],
      oz: ["适应不良的想法与行为", "仅童年无意识冲突", "基因突变", "脑手术"],
      a: 0,
      why: "CBT 认为想法、行为与情绪相互影响，通过识别/改变 maladaptive cognitions 与 behaviors 来减轻症状；不是只挖童年。",
      src: "依据：课程教材 Disorders and Treatment 章节；Beck 的认知疗法。"
    },
    {
      id: "clinical-29", ch: "clinical", past: false,
      en: "SSRI antidepressants work mainly by:",
      zh: "SSRI 类抗抑郁药主要如何起作用？",
      o: ["Increasing serotonin availability at synapses", "Blocking dopamine receptors", "Stimulating GABA receptors", "Destroying the amygdala"],
      oz: ["增加突触间隙的血清素可用性", "阻断多巴胺受体", "刺激 GABA 受体", "破坏杏仁核"],
      a: 0,
      why: "SSRI = selective serotonin reuptake inhibitor，抑制血清素回收，提高突触间隙 serotonin 水平；不是阻断多巴胺。",
      src: "依据：课程教材 Disorders and Treatment 章节；SSRI 药理。"
    },
    {
      id: "clinical-30", ch: "clinical", past: false,
      en: "Antipsychotic drugs, such as haloperidol, mainly work by:",
      zh: "抗精神病药（如氟哌啶醇）主要如何起作用？",
      o: ["Blocking dopamine receptors", "Increasing serotonin reuptake", "Blocking histamine only", "Stimulating endorphin receptors"],
      oz: ["阻断多巴胺受体", "增加血清素回收", "只阻断组胺", "刺激内啡肽受体"],
      a: 0,
      why: "典型 antipsychotics 主要阻断 dopamine D2 受体，减轻阳性症状；可能引起锥体外系副作用。",
      src: "依据：课程教材 Disorders and Treatment 章节；抗精神病药药理。"
    },
    {
      id: "clinical-31", ch: "clinical", past: false,
      en: "Lithium is most commonly used as a:",
      zh: "锂盐最常用作：",
      o: ["Mood stabilizer for bipolar disorder", "Stimulant for ADHD", "SSRI for depression", "Anti-anxiety drug for panic"],
      oz: ["双相障碍的心境稳定剂", "ADHD 的兴奋剂", "抑郁的 SSRI", "惊恐的抗焦虑药"],
      a: 0,
      why: "Lithium 是经典 mood stabilizer，用于双相障碍的躁狂/抑郁发作预防；需监测血药浓度。",
      src: "依据：课程教材 Disorders and Treatment 章节；锂盐治疗指南。"
    },
    {
      id: "clinical-32", ch: "clinical", past: false,
      en: "Electroconvulsive therapy (ECT) is most clearly indicated for:",
      zh: "电休克治疗（ECT）最明确的适应证是：",
      o: ["Severe or treatment-resistant depression", "Mild specific phobia", "Antisocial personality disorder", "Adjustment disorder with anxiety"],
      oz: ["严重或难治性抑郁", "轻度特定恐惧症", "反社会人格障碍", "伴焦虑的适应障碍"],
      a: 0,
      why: "ECT 对 severe/refractory depression、紧张症、严重自杀风险有效；不是恐惧症或人格障碍的首选。",
      src: "依据：课程教材 Disorders and Treatment 章节；ECT 临床适应证。"
    },
    {
      id: "clinical-33", ch: "clinical", past: false,
      en: "Deinstitutionalization refers to:",
      zh: "去机构化（deinstitutionalization）指：",
      o: ["Moving people with mental disorders from long-term hospitals to community-based care", "Closing all psychotherapy clinics", "Banning all psychiatric drugs", "Increasing long-term hospitalization"],
      oz: ["把精神障碍患者从长期住院转向社区照护", "关闭所有心理治疗诊所", "禁用所有精神科药物", "增加长期住院"],
      a: 0,
      why: "Deinstitutionalization = 减少长期精神病院收治，转向社区 mental health care；也带来社区支持不足的问题。",
      src: "依据：课程教材 Disorders and Treatment 章节；社区精神卫生运动。"
    },
    {
      id: "clinical-34", ch: "clinical", past: false,
      en: "Confidentiality in therapy may be broken when:",
      zh: "心理治疗中的保密原则可能在什么情况下被打破？",
      o: ["There is imminent danger to the client or others", "The client asks a question about the therapist", "The client is late for a session", "The client disagrees with the therapist"],
      oz: ["来访者或他人面临紧迫危险", "来访者问治疗师一个私人问题", "来访者迟到", "来访者不同意治疗师"],
      a: 0,
      why: "保密有法律/伦理例外：对自伤、伤人的紧迫风险，儿童/老人虐待，法院命令等；普通分歧或迟到不构成例外。",
      src: "依据：课程教材 Disorders and Treatment 章节；APA 伦理守则保密条款。"
    }
  ];

  window.QUESTIONS.push.apply(window.QUESTIONS, P);
})();
