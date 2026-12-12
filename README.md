# PSY1000 期末 · 双语选择题海

PSY*1000 期末复习用的中英双语选择题网页。纯静态、零依赖，打开就能刷。

- 325 道选择题，13 章：心理学导论、科学方法、生物心理学、感觉与知觉、发展、学习、记忆、认知与语言、智力、动机、情绪/压力/健康、社会心理学、异常心理与治疗。
- 期末专项（Week 11–15）：认知与语言、智力、动机、情绪/压力、障碍与治疗，共 183 题；含 **去年期末真题 50 道**（8 张试卷照片整理），40 题模拟按 105 分钟计时、交卷后判分。
- 每题：英文题干 + 中文翻译、英文选项 + 中文对照、点选后立即判分、中文原因与课程依据。
- 模式：期末专项 40 题模拟 / 范围全练 / 全部题库 / 20 题冲刺 / 40 题模拟 / 错题重练；可按章节筛选。
- 成绩导出：交卷后可复制成绩单文本，或下载完整作答 JSON（题号、选项、对错、用时），方便发给别人分析。
- 术语急救：140 条 Week 11–15 术语（英文 / 中文 / 一句话解释），可搜索；做题时点右上角「词」只看本题相关术语。
- 错题本与已做进度存在浏览器 `localStorage`，刷新不丢；支持键盘 `1–4` / `A–D` 选项、`Enter` 下一题。
- 中文翻译可一键隐藏，模拟全英文考试。
- 手机适配，360px 无横向滚动。

## 文件

```
index.html      页面结构
style.css       样式
questions.js    按课件编写的 181 道题
past.js         过往 Canvas quiz 的 70 道题（含 citations）
clinical-extra.js  Week 15 障碍与治疗补充 24 题（含 citations）
examset.js      去年期末真题 50 题（8 张试卷照片整理，中英对照 + citations）
glossary.js     140 条术语急救表
app.js          交互逻辑（判题、错题本、模式、键盘）
```

## 本地打开

直接双击 `index.html` 即可；或在目录下运行：

```bash
python -m http.server 8898
```

然后访问 `http://127.0.0.1:8898/`。

## 题目来源与引用

- `questions.js`：依据 PSY1000 课程课件 12 份 PPTX 编写（What Is Psychology、Scientific Methods、Biological Psychology、Sensation and Perception、Development、Learning、Memory、Cognition and Language、Intelligence、Motivated Behavior、Emotions/Stress/Health、Social Psychology）。
- `past.js`：用户提供的 7 套 Canvas 随堂 quiz（70 题），逐题补中英对照、答案、原因与依据；异常心理/治疗部分标注课程教材章节、DSM-5-TR 与 APA 指南，未编造页码。
- 页面内每题解析下方有「依据」行，引用到具体课件 Slide 或教材章节/研究名。

## 说明

这是个人复习用途的题目整理，不是官方题库；考试范围与答案以老师与教材为准。代码可自由改用。
