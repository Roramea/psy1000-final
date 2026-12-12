(function () {
  "use strict";

  var CH = window.CHAPTERS;
  var QS = window.QUESTIONS;
  var GLOSSARY = window.GLOSSARY || [];
  var LS_STATUS = "psy1000.status.v1";
  var LS_PREFS = "psy1000.prefs.v1";
  var EXAM_AT = new Date("2026-12-12T20:15:00+08:00").getTime();
  var LETTERS = ["A", "B", "C", "D"];
  var EXAM_SCOPE = ["cognition", "intelligence", "motivation", "emotion", "clinical"];
  var EXAM_SECONDS = 105 * 60;

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- persistence ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var status = load(LS_STATUS, {});        // id -> 1 correct / 0 wrong (latest attempt)
  var prefs = load(LS_PREFS, {
    showZh: true,
    instant: true,
    chapters: CH.map(function (c) { return c.id; }),
    mode: "all"
  });
  if (!Array.isArray(prefs.chapters) || !prefs.chapters.length) {
    prefs.chapters = CH.map(function (c) { return c.id; });
  }
  // Drop chapter ids that no longer exist (e.g. an earlier personality chapter),
  // then add any newly introduced chapter once.
  var validChapterIds = CH.map(function (c) { return c.id; });
  prefs.chapters = prefs.chapters.filter(function (id) {
    return validChapterIds.indexOf(id) >= 0;
  });
  if (!prefs.chapters.length) prefs.chapters = validChapterIds.slice();
  // v4: final scope corrected to Week 11-15 (no personality/social).
  // Add any newly introduced chapter once, without overriding later deselections.
  if (!prefs.v || prefs.v < 4) {
    CH.forEach(function (c) {
      if (prefs.chapters.indexOf(c.id) < 0) prefs.chapters.push(c.id);
    });
    prefs.v = 4;
    save(LS_PREFS, prefs);
  }

  var selected = {};
  prefs.chapters.forEach(function (id) { selected[id] = true; });

  var session = null;   // {pool, idx, correct, wrongIds, answered, start, instant, mode, settings}
  var answeredCurrent = false;
  var selectedChoice = -1;

  /* ---------- helpers ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // The source bank clusters correct answers at A/B; shuffle every question's
  // options at load so practice does not become a position-guessing game.
  function randomizeOptions() {
    QS.forEach(function (q) {
      var order = [0, 1, 2, 3];
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = order[i]; order[i] = order[j]; order[j] = t;
      }
      var newO = [], newZ = [];
      for (var k = 0; k < order.length; k++) {
        newO.push(q.o[order[k]]);
        newZ.push(q.oz[order[k]]);
      }
      q.a = order.indexOf(q.a);
      q.o = newO;
      q.oz = newZ;
    });
  }
  function chapterName(id) {
    for (var i = 0; i < CH.length; i++) if (CH[i].id === id) return CH[i];
    return { en: id, zh: id };
  }
  function wrongIds() {
    return Object.keys(status).filter(function (id) { return status[id] === 0; });
  }
  function doneCount() { return Object.keys(status).length; }
  function correctCount() {
    return Object.keys(status).filter(function (id) { return status[id] === 1; }).length;
  }
  function fmtTime(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function fmtClock(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  var timerHandle = null;
  var advanceTimer = null;
  function clearAdvance() {
    if (advanceTimer) { clearTimeout(advanceTimer); advanceTimer = null; }
  }
  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  }
  function tickTimer() {
    if (!session || !session.timed) return;
    var left = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
    var el = $("q-timer");
    el.textContent = fmtClock(left);
    el.classList.toggle("low", left <= 300);
    if (left <= 0) {
      stopTimer();
      toast("时间到，自动交卷");
      showSummary();
    }
  }
  function startTimer() {
    stopTimer();
    if (session && session.timed) {
      $("q-timer").classList.remove("hidden");
      tickTimer();
      timerHandle = setInterval(tickTimer, 1000);
    } else {
      $("q-timer").classList.add("hidden");
    }
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function applyZh() {
    document.documentElement.classList.toggle("hide-zh", !prefs.showZh);
    $("zh-toggle").classList.toggle("on", prefs.showZh);
    $("zh-btn").textContent = prefs.showZh ? "中" : "EN";
    $("zh-btn").classList.toggle("off", !prefs.showZh);
  }
  function savePrefs() {
    prefs.chapters = Object.keys(selected);
    save(LS_PREFS, prefs);
  }

  /* ---------- home stats ---------- */
  function renderStats() {
    $("st-total").textContent = QS.length;
    if ($("hero-total")) $("hero-total").textContent = QS.length;
    if ($("scope-count")) {
      $("scope-count").textContent = QS.filter(function (q) {
        return EXAM_SCOPE.indexOf(q.ch) >= 0;
      }).length;
    }
    $("st-done").textContent = doneCount();
    var d = doneCount();
    $("st-acc").textContent = d ? Math.round(correctCount() / d * 100) + "%" : "—";
    $("st-wrong").textContent = wrongIds().length;
  }
  function renderChips() {
    var box = $("chips");
    box.innerHTML = "";
    CH.forEach(function (c) {
      var n = QS.filter(function (q) { return q.ch === c.id; }).length;
      var b = document.createElement("button");
      b.className = "chip" + (selected[c.id] ? " on" : "");
      b.innerHTML = c.zh + " <em>" + n + "</em>";
      b.title = c.en;
      b.addEventListener("click", function () {
        if (selected[c.id]) delete selected[c.id];
        else selected[c.id] = true;
        b.classList.toggle("on", !!selected[c.id]);
        savePrefs();
        updateChHint();
      });
      box.appendChild(b);
    });
    updateChHint();
  }
  function selectedPool() {
    return QS.filter(function (q) { return selected[q.ch]; });
  }
  function updateChHint() {
    var pool = selectedPool();
    var n = Object.keys(selected).length;
    $("ch-hint").textContent = "已选 " + n + " 章 · " + pool.length + " 题";
  }

  /* ---------- countdown ---------- */
  function tickCountdown() {
    var el = $("countdown");
    if (!el) return;
    var diff = EXAM_AT - Date.now();
    if (diff > 0) {
      var h = Math.floor(diff / 3600000);
      var m = Math.floor(diff % 3600000 / 60000);
      el.innerHTML = "<b>距考试</b> " + (h > 0 ? h + " 小时 " : "") + m + " 分";
    } else if (diff > -3 * 3600000) {
      el.innerHTML = "<b>考试时间</b> 到了，去考场";
    } else {
      el.innerHTML = "<b>PSY 期末</b> 已结束";
    }
  }

  /* ---------- mode buttons ---------- */
  var modeLabels = {
    all: "全部题库",
    "20": "20 题冲刺",
    "40": "40 题模拟",
    wrong: "错题重练",
    exam: "期末专项",
    scope: "范围全练",
    examWrong: "期末错题",
    paper: "试卷 50 题"
  };
  function setMode(mode) {
    prefs.mode = mode;
    save(LS_PREFS, prefs);
    var btns = $("modes").querySelectorAll(".mode");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-mode") === mode);
    }
  }

  /* ---------- session ---------- */
  function buildPool(mode, chapters) {
    var pool;
    if (mode === "wrong") {
      pool = QS.filter(function (q) { return status[q.id] === 0 && selected[q.ch]; });
      pool = shuffle(pool);
    } else {
      pool = shuffle(selectedPool());
      if (mode === "20") pool = pool.slice(0, 20);
      if (mode === "40") pool = pool.slice(0, 40);
    }
    return pool;
  }

  function startSession(opts) {
    var mode = opts.mode || prefs.mode;
    var pool = opts.pool || buildPool(mode, selected);
    if (!pool.length) {
      toast(mode === "wrong" ? "错题本是空的，先去刷几题吧" : "先选至少一个章节");
      return;
    }
    var isExam = !!opts.exam;
    clearAdvance();
    session = {
      pool: pool,
      idx: 0,
      correct: 0,
      wrongIds: [],
      answers: [],
      start: Date.now(),
      instant: isExam ? false : prefs.instant,
      timed: opts.timed || 0,
      deadline: opts.timed ? Date.now() + opts.timed * 1000 : 0,
      finished: false,
      qStart: Date.now(),
      mode: mode,
      kind: opts.kind || "normal",
      settings: {
        mode: mode,
        kind: opts.kind || "normal",
        exam: isExam,
        timed: opts.timed || 0,
        chapters: opts.chapters || Object.keys(selected)
      }
    };
    $("home").classList.add("hidden");
    $("summary").classList.add("hidden");
    $("quiz").classList.remove("hidden");
    $("q-mode").textContent = modeLabels[mode] || "练习";
    startTimer();
    window.scrollTo(0, 0);
    renderQuestion();
  }

  function renderQuestion() {
    var q = session.pool[session.idx];
    var ch = chapterName(q.ch);
    session.qStart = Date.now();
    answeredCurrent = false;
    selectedChoice = -1;

    $("q-count").textContent = (session.idx + 1) + " / " + session.pool.length;
    if (session.instant) {
      $("q-right").textContent = "✓ " + session.correct;
      $("q-wrong").textContent = "✗ " + session.wrongIds.length;
    } else {
      $("q-right").textContent = "已答 " + session.answers.length;
      $("q-wrong").textContent = "";
    }
    $("q-bar").style.width = ((session.idx + 1) / session.pool.length * 100) + "%";
    $("q-timer").classList.toggle("hidden", !session.timed);
    if (session.timed) tickTimer();
    $("q-chapter").innerHTML = ch.en + ' <span class="zh">· ' + ch.zh + "</span>";
    if (q.examset) {
      $("q-past").textContent = "去年真题";
      $("q-past").classList.remove("hidden");
    } else if (q.past) {
      $("q-past").textContent = "历年题";
      $("q-past").classList.remove("hidden");
    } else {
      $("q-past").classList.add("hidden");
    }
    $("q-id").textContent = q.id;
    $("q-en").textContent = q.en;
    $("q-zh").textContent = q.zh;

    var box = $("q-options");
    box.innerHTML = "";
    for (var i = 0; i < q.o.length; i++) {
      (function (i) {
        var b = document.createElement("button");
        b.className = "opt";
        b.type = "button";
        b.setAttribute("data-i", i);
        b.innerHTML = '<span class="key">' + LETTERS[i] + '</span>' +
          '<span class="txt">' + esc(q.o[i]) +
          '<span class="zh">' + esc((q.oz && q.oz[i]) || "") + "</span></span>";
        b.addEventListener("click", function () { choose(i); });
        box.appendChild(b);
      })(i);
    }

    var fb = $("q-feedback");
    fb.className = "feedback";
    fb.innerHTML = "";
    fb.style.background = "";
    fb.style.border = "";
    $("next-btn").disabled = true;
    $("next-btn").textContent = session.idx === session.pool.length - 1
      ? (session.instant ? "看结果 →" : "交卷 →")
      : "下一题 →";
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function choose(i) {
    if (answeredCurrent) return;
    answeredCurrent = true;
    var q = session.pool[session.idx];
    var ok = (i === q.a);
    selectedChoice = i;

    var opts = $("q-options").querySelectorAll(".opt");
    for (var k = 0; k < opts.length; k++) {
      opts[k].classList.add("disabled");
      if (session.instant) {
        if (k === i) opts[k].classList.add(ok ? "correct" : "wrong");
        else if (!ok && k === q.a) opts[k].classList.add("correct");
        else opts[k].classList.add("dim");
      } else if (k === i) {
        opts[k].classList.add("picked");
      }
    }

    session.answers.push({
      id: q.id,
      ch: q.ch,
      chosen: i,
      a: q.a,
      ok: ok,
      ms: Date.now() - session.qStart,
      chosenText: q.o[i],
      correctText: q.o[q.a],
      options: q.o.slice()
    });

    if (ok) {
      session.correct++;
      status[q.id] = 1;
      if (session.instant) $("q-right").textContent = "✓ " + session.correct;
    } else {
      session.wrongIds.push(q.id);
      status[q.id] = 0;
      if (session.instant) $("q-wrong").textContent = "✗ " + session.wrongIds.length;
    }
    if (!session.instant) $("q-right").textContent = "已答 " + session.answers.length;
    save(LS_STATUS, status);
    renderStats();

    if (session.instant) {
      var fb = $("q-feedback");
      fb.className = "feedback show " + (ok ? "good" : "bad");
      var head = ok ? "✓ 对了" : "✗ 不对";
      var ans = "答案：" + LETTERS[q.a] + ". " + esc(q.o[q.a]) +
        '<span class="zh">（' + esc((q.oz && q.oz[q.a]) || "") + "）</span>";
      fb.innerHTML = '<div class="fhead">' + head + "</div>" +
        '<div class="ans">' + ans + "</div>" +
        '<div class="why zh">' + esc(q.why) + "</div>" +
        (q.src ? '<div class="src zh">' + esc(q.src) + "</div>" : "");
    } else {
      var f2 = $("q-feedback");
      f2.className = "feedback show";
      f2.style.background = "#f7f8fd";
      f2.style.border = "1px solid #e4e7f1";
      var last = session.idx === session.pool.length - 1;
      f2.innerHTML = '<div class="fhead" style="color:#4f46e5">' +
        (last ? "已记录 · 点「交卷」看结果" : "已记录 · 自动下一题") +
        "</div>";
    }

    $("next-btn").disabled = false;
    // Exam / no-feedback mode: no explanation to read, so move on automatically.
    // On the final question keep the explicit 交卷 button so a stray tap does not submit.
    if (!session.instant && session.idx < session.pool.length - 1) {
      clearAdvance();
      advanceTimer = setTimeout(function () {
        advanceTimer = null;
        if (session && !session.finished && answeredCurrent) nextQuestion();
      }, 320);
    }
  }

  function nextQuestion() {
    clearAdvance();
    if (selectedChoice < 0) return;
    if (session.idx + 1 >= session.pool.length) {
      showSummary();
      return;
    }
    session.idx++;
    answeredCurrent = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderQuestion();
  }

  /* ---------- summary ---------- */
  function showSummary() {
    if (!session || session.finished) return;
    clearAdvance();
    session.finished = true;
    stopTimer();
    var total = session.pool.length;
    var right = session.correct;
    var wrong = session.wrongIds.length;
    var unanswered = total - session.answers.length;
    var pct = Math.round(right / total * 100);
    var elapsed = Date.now() - session.start;

    $("quiz").classList.add("hidden");
    $("summary").classList.remove("hidden");
    $("score-num").innerHTML = pct + "<small>%</small>";
    $("ring").style.setProperty("--pct", pct + "%");

    var title;
    if (pct >= 90) title = "稳了，去睡觉吧";
    else if (pct >= 75) title = "手感不错，错题再过一遍";
    else if (pct >= 60) title = "及格线附近，错题本刷干净";
    else title = "别慌，先把错题全吃透";
    $("sum-title").textContent = title;
    $("sum-sub").textContent = "本轮 " + total + " 题 · " + modeLabels[session.mode] +
      (unanswered ? " · 未答 " + unanswered : "") +
      (wrong === 0 && !unanswered ? " · 全对，漂亮" : "");
    $("sum-right").textContent = right;
    $("sum-wrong").textContent = wrong;
    $("sum-time").textContent = fmtTime(elapsed);

    var wl = $("wronglist");
    var wi = $("wrongitems");
    if (wrong) {
      wl.classList.remove("hidden");
      wi.innerHTML = "";
      session.wrongIds.forEach(function (id) {
        var q = QS.filter(function (x) { return x.id === id; })[0];
        if (!q) return;
        var ch = chapterName(q.ch);
        var d = document.createElement("div");
        d.className = "witem";
        d.innerHTML = '<span class="wch">' + ch.zh + "</span>" + esc(q.en) +
          '<br><span class="wa">✓ ' + LETTERS[q.a] + ". " + esc(q.o[q.a]) + "</span>" +
          '<span class="zh">（' + esc((q.oz && q.oz[q.a]) || "") + "）</span>";
        wi.appendChild(d);
      });
    } else {
      wl.classList.add("hidden");
    }

    $("wrong-again-btn").disabled = wrong === 0;
    $("wrong-again-btn").style.opacity = wrong === 0 ? ".4" : "1";
    window.scrollTo(0, 0);
  }

  function goHome() {
    stopTimer();
    clearAdvance();
    session = null;
    $("quiz").classList.add("hidden");
    $("summary").classList.add("hidden");
    $("home").classList.remove("hidden");
    renderStats();
    renderChips();
    window.scrollTo(0, 0);
  }

  /* ---------- final-scope and result export ---------- */
  function scopeQuestions() {
    return QS.filter(function (q) { return EXAM_SCOPE.indexOf(q.ch) >= 0; });
  }
  function startExam() {
    var pool = shuffle(scopeQuestions()).slice(0, 40);
    startSession({
      pool: pool,
      mode: "exam",
      exam: true,
      timed: EXAM_SECONDS,
      kind: "exam",
      chapters: EXAM_SCOPE.slice()
    });
  }
  function startScopePractice() {
    startSession({
      pool: shuffle(scopeQuestions()),
      mode: "scope",
      exam: false,
      kind: "scope",
      chapters: EXAM_SCOPE.slice()
    });
  }
  function startExamWrong() {
    var pool = QS.filter(function (q) {
      return EXAM_SCOPE.indexOf(q.ch) >= 0 && status[q.id] === 0;
    });
    if (!pool.length) {
      toast("期末范围里没有错题，漂亮");
      return;
    }
    startSession({
      pool: shuffle(pool),
      mode: "examWrong",
      exam: false,
      kind: "examWrong",
      chapters: EXAM_SCOPE.slice()
    });
  }
  function startPaper() {
    var pool = shuffle(QS.filter(function (q) { return q.examset; }));
    if (!pool.length) {
      toast("试卷题还没加载");
      return;
    }
    startSession({
      pool: pool,
      mode: "paper",
      exam: false,
      kind: "paper",
      chapters: EXAM_SCOPE.slice()
    });
  }
  function resultData() {
    var total = session.pool.length;
    var right = session.correct;
    var wrong = session.wrongIds.length;
    var pct = Math.round(right / total * 100);
    var elapsed = Math.round((Date.now() - session.start) / 1000);
    var by = {};
    session.settings.chapters.forEach(function (ch) {
      by[ch] = { right: 0, total: 0 };
    });
    session.answers.forEach(function (a) {
      if (!by[a.ch]) by[a.ch] = { right: 0, total: 0 };
      by[a.ch].total++;
      if (a.ok) by[a.ch].right++;
    });
    return {
      app: "PSY1000-review",
      schema: 1,
      exportedAt: new Date().toISOString(),
      examAt: "2026-12-12T20:15:00+08:00",
      mode: session.mode,
      modeLabel: modeLabels[session.mode] || session.mode,
      total: total,
      correct: right,
      wrong: wrong,
      unanswered: total - session.answers.length,
      accuracy: pct,
      elapsedSec: elapsed,
      chapters: session.settings.chapters,
      byChapter: by,
      answers: session.answers.map(function (a) {
        return {
          id: a.id,
          ch: a.ch,
          chosen: LETTERS[a.chosen],
          correct: LETTERS[a.a],
          chosenText: a.chosenText,
          correctText: a.correctText,
          options: a.options,
          ok: a.ok,
          ms: a.ms
        };
      })
    };
  }
  function resultText() {
    var d = resultData();
    var lines = [];
    lines.push("PSY1000 期末专项成绩单");
    lines.push(new Date().toLocaleString("zh-CN", { hour12: false }));
    lines.push(d.modeLabel + " · " + d.total + " 题 · " + d.correct + " 对 · " + d.wrong + " 错" +
      (d.unanswered ? " · " + d.unanswered + " 未答" : "") +
      " · 正确率 " + d.accuracy + "% · 用时 " + fmtTime(d.elapsedSec * 1000));
    var parts = Object.keys(d.byChapter).filter(function (k) { return d.byChapter[k].total > 0; })
      .map(function (k) {
        var c = chapterName(k);
        return c.zh + " " + d.byChapter[k].right + "/" + d.byChapter[k].total;
      });
    if (parts.length) lines.push("分章：" + parts.join(" / "));
    var ws = d.answers.filter(function (a) { return !a.ok; }).map(function (a) { return a.id; });
    if (ws.length) lines.push("错题ID：" + ws.join(", "));
    lines.push("完整作答：下载 JSON 发给鲸汐");
    return lines.join("\n");
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("成绩已复制"); }
    catch (e) { toast("复制失败，请长按选择文本"); }
    ta.remove();
  }
  function copyResult() {
    if (!session) return;
    var text = resultText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast("成绩已复制，发群里就行");
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }
  function downloadResult() {
    if (!session) return;
    var blob = new Blob([JSON.stringify(resultData(), null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    var stamp = d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
    a.href = url;
    a.download = "PSY1000-result-" + stamp + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("成绩 JSON 已下载");
  }

  /* ---------- glossary rescue ---------- */
  var glossaryOnlyCurrent = false;
  function glossaryTermsForCurrent() {
    if (!session) return [];
    var q = session.pool[session.idx];
    if (!q) return [];
    var text = [q.en].concat(q.o).join(" ").toLowerCase();
    return GLOSSARY.filter(function (g) {
      return text.indexOf(String(g.en).toLowerCase()) >= 0;
    });
  }
  function renderGlossary() {
    var box = $("glossary-list");
    var search = ($("glossary-search").value || "").trim().toLowerCase();
    var list = GLOSSARY.slice();
    if (glossaryOnlyCurrent) {
      var wanted = {};
      glossaryTermsForCurrent().forEach(function (g) { wanted[g.en] = true; });
      list = list.filter(function (g) { return wanted[g.en]; });
    }
    if (search) {
      list = list.filter(function (g) {
        return (g.en + " " + g.zh + " " + g.def).toLowerCase().indexOf(search) >= 0;
      });
    }
    list.sort(function (a, b) { return a.en.localeCompare(b.en); });
    $("glossary-hint").textContent = glossaryOnlyCurrent
      ? "本题相关术语 " + list.length + " 个；搜不到就点「查看全部术语」。"
      : "共 " + list.length + " 个术语，搜索英文或中文。";
    box.innerHTML = "";
    if (!list.length) {
      box.innerHTML = '<div class="gempty">没找到。换个关键词，或点「查看全部术语」。</div>';
      return;
    }
    list.forEach(function (g) {
      var d = document.createElement("div");
      d.className = "gitem";
      var ch = chapterName(g.ch);
      d.innerHTML = '<div><span class="gen">' + esc(g.en) + '</span>' +
        '<span class="gzh">' + esc(g.zh) + '</span>' +
        '<span class="gch">' + esc(ch.zh) + "</span></div>" +
        '<div class="gdef">' + esc(g.def) + "</div>";
      box.appendChild(d);
    });
  }
  function openGlossary(fromQuiz) {
    if (!GLOSSARY.length) { toast("术语表还没加载"); return; }
    glossaryOnlyCurrent = !!fromQuiz && !!session;
    $("glossary-search").value = "";
    if (glossaryOnlyCurrent && !glossaryTermsForCurrent().length) {
      glossaryOnlyCurrent = false;
    }
    $("glossary-context").style.display = session ? "" : "none";
    $("glossary-context").textContent = glossaryOnlyCurrent ? "查看全部术语" : "只看本题相关";
    $("glossary-modal").classList.remove("hidden");
    renderGlossary();
    setTimeout(function () { $("glossary-search").focus(); }, 60);
  }
  function closeGlossary() {
    $("glossary-modal").classList.add("hidden");
  }

  /* ---------- events ---------- */
  $("modes").addEventListener("click", function (e) {
    var b = e.target.closest(".mode");
    if (!b) return;
    setMode(b.getAttribute("data-mode"));
  });

  $("ch-all").addEventListener("click", function () {
    CH.forEach(function (c) { selected[c.id] = true; });
    savePrefs(); renderChips();
  });
  $("ch-none").addEventListener("click", function () {
    selected = {};
    savePrefs(); renderChips();
  });

  $("zh-toggle").addEventListener("click", function () {
    prefs.showZh = !prefs.showZh;
    save(LS_PREFS, prefs);
    applyZh();
  });
  $("instant-toggle").addEventListener("click", function () {
    prefs.instant = !prefs.instant;
    $("instant-toggle").classList.toggle("on", prefs.instant);
    save(LS_PREFS, prefs);
  });

  $("start-btn").addEventListener("click", function () {
    if (!Object.keys(selected).length) { toast("至少选一个章节"); return; }
    startSession({ mode: prefs.mode });
  });
  $("exam-start").addEventListener("click", startExam);
  $("exam-paper").addEventListener("click", startPaper);
  $("scope-practice").addEventListener("click", startScopePractice);
  $("exam-wrong").addEventListener("click", startExamWrong);

  $("zh-btn").addEventListener("click", function () {
    prefs.showZh = !prefs.showZh;
    save(LS_PREFS, prefs);
    applyZh();
  });

  $("next-btn").addEventListener("click", nextQuestion);
  $("quit-btn").addEventListener("click", function () {
    if (session && !confirm("退出本轮？已答的会记进统计和错题本。")) return;
    goHome();
  });
  $("home-btn").addEventListener("click", goHome);

  $("again-btn").addEventListener("click", function () {
    if (!session) { goHome(); return; }
    if (session.settings.kind === "exam") startExam();
    else if (session.settings.kind === "paper") startPaper();
    else if (session.settings.kind === "scope") startScopePractice();
    else if (session.settings.kind === "examWrong") startExamWrong();
    else startSession({ mode: session.settings.mode });
  });
  $("wrong-again-btn").addEventListener("click", function () {
    if (!session || !session.wrongIds.length) return;
    var pool = QS.filter(function (q) { return session.wrongIds.indexOf(q.id) >= 0; });
    startSession({ pool: shuffle(pool), mode: "wrong" });
  });
  $("copy-result").addEventListener("click", copyResult);
  $("download-result").addEventListener("click", downloadResult);
  $("glossary-open").addEventListener("click", function () { openGlossary(false); });
  $("glossary-btn").addEventListener("click", function () { openGlossary(true); });
  $("glossary-close").addEventListener("click", closeGlossary);
  $("glossary-modal").addEventListener("click", function (e) {
    if (e.target === $("glossary-modal")) closeGlossary();
  });
  $("glossary-search").addEventListener("input", renderGlossary);
  $("glossary-context").addEventListener("click", function () {
    glossaryOnlyCurrent = !glossaryOnlyCurrent;
    $("glossary-context").textContent = glossaryOnlyCurrent ? "查看全部术语" : "只看本题相关";
    renderGlossary();
  });

  document.addEventListener("keydown", function (e) {
    if (!$("glossary-modal").classList.contains("hidden")) {
      if (e.key === "Escape") closeGlossary();
      return;
    }
    if ($("quiz").classList.contains("hidden")) return;
    if (e.key >= "1" && e.key <= "4") {
      choose(parseInt(e.key, 10) - 1);
    } else if (/^[a-dA-D]$/.test(e.key)) {
      choose(e.key.toLowerCase().charCodeAt(0) - 97);
    } else if (e.key === "Enter" || e.key === " ") {
      if (!$("next-btn").disabled) { e.preventDefault(); nextQuestion(); }
    }
  });

  /* ---------- boot ---------- */
  randomizeOptions();
  applyZh();
  $("instant-toggle").classList.toggle("on", prefs.instant);
  renderChips();
  renderStats();
  setMode(prefs.mode);
  tickCountdown();
  setInterval(tickCountdown, 30000);
})();
