(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("nq_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("nq_" + k, JSON.stringify(v)); } catch (e) {} }
  };
  const state = {
    single: store.get("single", {}),
    judge: store.get("judge", {}),
    known: store.get("known", []),
    read: store.get("read", []),
    examDate: store.get("examDate", "2027-01-15")
  };
  const save = () => { store.set("single", state.single); store.set("judge", state.judge); store.set("known", state.known); store.set("read", state.read); };

  const chName = (id) => { const c = CHAPTERS.find((c) => c.id === id); return c ? "第" + id + "章 " + c.title : ""; };
  const chLink = (id) => `<a href="#/chapter/${id}" class="tag-chip">${esc(chName(id))}</a>`;

  /* ---------- nav ---------- */
  function buildNav() {
    const groups = [
      { t: "开始", items: [["#/home", "首页 · 复习指南"]] },
      { t: "知识点", items: [["#/chapters", "全部章节"]].concat(CHAPTERS.map((c) => ["#/chapter/" + c.id, "第" + c.id + "章 " + c.title, true])) },
      { t: "客观题 40 分", items: [["#/quiz/single", "选择题（单选 + 判断）"]] },
      { t: "主观题 60 分", items: [["#/short", "简答题"], ["#/calc", "计算题"], ["#/analysis", "分析题"], ["#/cases", "综合应用题"]] },
      { t: "巩固", items: [["#/cards", "速记卡"], ["#/video", "讲解视频"]] }
    ];
    $("#nav").innerHTML = groups.map((g) =>
      `<div class="group">${g.t}</div>` + g.items.map(([h, t, sub]) => `<a href="${h}" data-h="${h}" class="${sub ? "sub" : ""}">${esc(t)}</a>`).join("")
    ).join("");
  }
  function setActiveNav() {
    const h = location.hash || "#/home";
    document.querySelectorAll("#nav a").forEach((a) => {
      const ah = a.dataset.h;
      a.classList.toggle("active", ah === h || (h.startsWith("#/quiz/") && ah === "#/quiz/single"));
    });
    $("#sidebar").classList.remove("open");
  }

  /* ---------- blocks renderer ---------- */
  function renderBlocks(blocks) {
    return blocks.map((b) => {
      if (b.type === "h") return `<div class="h2">${esc(b.text)}</div>`;
      if (b.type === "p") return `<p class="p">${b.text}</p>`;
      if (b.type === "list") return `<ul class="list">${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      if (b.type === "table") return `<div style="overflow-x:auto"><table class="tbl"><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      if (b.type === "code") return `<div class="code-title">${esc(b.title)}</div><pre class="code">${esc(b.text)}</pre>`;
      if (b.type === "callout") return `<div class="callout ${b.kind}"><div class="ct">${esc(b.title)}</div><ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul></div>`;
      return "";
    }).join("");
  }

  /* ---------- pages ---------- */
  function pageHome() {
    const done = state.read.length;
    const singleDone = Object.keys(state.single).length, judgeDone = Object.keys(state.judge).length;
    const correct = Object.values(state.single).filter((v) => v.ok).length + Object.values(state.judge).filter((v) => v.ok).length;
    const total = singleDone + judgeDone;
    const known = state.known.length;
    const days = Math.ceil((new Date(state.examDate) - Date.now()) / 86400000);
    const V = window.VIDEO || {};
    return `
    <div class="hero">
      <h1>大数据存储（NoSQL）期末复习</h1>
      <p>教材：郭旦怀《大数据存储 NoSQL》（清华大学出版社）· 学习通课程 9 章 · 配套期末卷 + 题库整理</p>
      <div class="tags"><span class="tag">选择题 40 分</span><span class="tag">简答题</span><span class="tag">计算题</span><span class="tag">分析题</span><span class="tag">综合应用题</span><span class="tag">主观题合计 60 分</span></div>
    </div>
    <div class="stat-row">
      <div class="stat"><div class="num">${days > 0 ? days + " 天" : "已到期"}</div><div class="lbl">距离考试日</div><input type="date" id="examDate" value="${esc(state.examDate)}"></div>
      <div class="stat"><div class="num">${done} / ${CHAPTERS.length}</div><div class="lbl">章节已复习</div><div class="sub"><a href="#/chapters">去复习 →</a></div></div>
      <div class="stat"><div class="num">${correct} / ${total}</div><div class="lbl">客观题正确（已做 ${total} / ${SINGLE.length + JUDGE.length}）</div><div class="sub"><a href="#/quiz/single">继续刷题 →</a></div></div>
      <div class="stat"><div class="num">${known} / ${CARDS.length}</div><div class="lbl">速记卡已掌握</div><div class="sub"><a href="#/cards">去记忆 →</a></div></div>
    </div>
    <div class="card">
      <div class="h2" style="margin-top:0">试卷结构</div>
      <table class="tbl"><thead><tr><th>题型</th><th>分值</th><th>本站对应栏目</th><th>复习重点</th></tr></thead><tbody>
        <tr><td>选择题（客观题）</td><td>40 分</td><td><a href="#/quiz/single">选择题</a></td><td>NoSQL 四大类型、CAP / BASE、HDFS 节点、HBase 组件、Redis 特性、MongoDB 引擎、Neo4j 特点</td></tr>
        <tr><td>简答题</td><td rowspan="4">合计 60 分</td><td><a href="#/short">简答题</a></td><td>NoSQL 特点、HBase 组件、BASE 与 ACID、BSON 类型、Cassandra 场景</td></tr>
        <tr><td>计算题</td><td><a href="#/calc">计算题</a></td><td>Redis 内存 / 槽迁移、HBase Region / 刷写、MongoDB 容量 / chunk、Cypher 路径计数、图库容量</td></tr>
        <tr><td>分析题</td><td><a href="#/analysis">分析题</a></td><td>CAP 取舍、选型分析、RowKey 热点、聚合纠错、2PC 与最终一致</td></tr>
        <tr><td>综合应用题</td><td><a href="#/cases">综合应用题</a></td><td>核酸、电商、网约车、病历、银行风控：特点 → 选型 → 设计 → 保障</td></tr>
      </tbody></table>
      <div class="muted small">各题型的具体分值以老师公布为准。</div>
    </div>
    <div class="card">
      <div class="h2" style="margin-top:0">建议复习顺序（3 轮）</div>
      <ul class="list">
        <li><b>第 1 轮 · 过知识点</b>：按 9 章顺序看<a href="#/chapters">知识点</a>，每章读完点“标记已复习”，再配合<a href="#/video">讲解视频</a>对应的章节时间点回看。</li>
        <li><b>第 2 轮 · 刷题</b>：先做<a href="#/quiz/single">选择题</a>（期末卷原题 + 解析），再做<a href="#/calc">计算题</a>，简答和分析题先自己口述再看答案。</li>
        <li><b>第 3 轮 · 背诵与默写</b>：用<a href="#/cards">速记卡</a>做主动回忆，<a href="#/cases">综合应用题</a>按“特点 → 选型 → 设计 → 保障”四步默写模板。</li>
      </ul>
    </div>
    <div class="card">
      <div class="h2" style="margin-top:0">讲解视频</div>
      ${V.src ? `<div class="video-wrap"><video controls preload="metadata" src="${esc(V.src)}"></video></div><div class="chap-jumps">${(V.chapters || []).map((c) => `<a class="btn small" href="#/video?t=${c.id}">第${c.id}章 ${esc(CHAPTERS.find(x => x.id === c.id).title)} ${esc(c.time)}</a>`).join("")}</div>` : `<div class="alert">视频正在生成中，稍后刷新即可播放。</div>`}
    </div>`;
  }

  function pageChapters() {
    return `<h1 class="page-title">知识点 · 9 章</h1><p class="page-sub">按学习通课程章节顺序整理，每章末尾有“必背结论”和“易错点”。</p>
    <div class="grid grid-3">${CHAPTERS.map((c) => {
      const read = state.read.includes(c.id);
      return `<div class="card ch-card" onclick="location.hash='#/chapter/${c.id}'"><div class="ch-no">第 ${c.id} 章 · CHAPTER ${c.id}</div><div class="ch-name">${esc(c.title)}</div><div class="ch-desc">${esc(c.en)}</div><div class="ch-progress">${read ? '<span class="known">✔ 已复习</span>' : '未读'} · ${c.blocks.length} 个知识块</div><div class="bar"><div style="width:${read ? 100 : 0}%"></div></div></div>`;
    }).join("")}</div>`;
  }

  function pageChapter(id) {
    const c = CHAPTERS.find((c) => c.id === id);
    if (!c) return pageChapters();
    const read = state.read.includes(id);
    const rel = [
      ["选择题", "#/quiz/single"], ["简答题", "#/short"], ["计算题", "#/calc"], ["分析题", "#/analysis"], ["综合应用题", "#/cases"]
    ];
    const V = window.VIDEO || {};
    const v = (V.chapters || []).find((x) => x.id === id);
    return `<a class="back" href="#/chapters">← 全部章节</a>
      <h1 class="page-title">第 ${id} 章 ${esc(c.title)}</h1>
      <p class="page-sub">${v ? `讲解视频：<a href="#/video?t=${id}">第 ${id} 章片段 ${esc(v.time)}</a> · ` : ""}<a href="#" id="markRead">${read ? "✔ 已复习（点击取消）" : "标记为已复习"}</a></p>
      <div class="card">${renderBlocks(c.blocks)}</div>
      <div class="card"><div class="h2" style="margin-top:0">本章配套练习</div><div class="tag-row">${rel.map(([t, h]) => `<a class="btn small" href="${h}">${t} →</a>`).join("")}</div>
      <div class="muted small" style="margin-top:8px">选择题 / 计算题 / 简答 / 分析 / 综合题都标注了所属章节，做题时留意题目上方的章节标签。</div></div>`;
  }

  /* ---------- quiz ---------- */
  function quizStats(list, keyName) {
    const st = state[keyName];
    const done = Object.keys(st).length, ok = Object.values(st).filter((v) => v.ok).length, wrong = Object.values(st).filter((v) => !v.ok).length;
    return { done, ok, wrong };
  }
  function pageQuiz() {
    const s = quizStats(SINGLE, "single"), j = quizStats(JUDGE, "judge");
    const total = s.done + j.done, ok = s.ok + j.ok;
    return `<h1 class="page-title">选择题 · 客观题 40 分</h1>
      <p class="page-sub">期末卷原题：判断 10 题 + 单选 15 题，点击选项立即判分并显示解析；进度自动保存在本机。</p>
      <div class="quiz-toolbar">
        <div class="score-bar">已做 <b>${total}</b> / ${SINGLE.length + JUDGE.length}　正确 <span class="pill ok">${ok}</span>　错误 <span class="pill bad">${s.wrong + j.wrong}</span></div>
        <div class="spacer"></div><label class="toggle"><input type="checkbox" id="onlyWrong"> 只看错题</label>
        <button class="btn small" id="resetQuiz">清空答题记录</button>
      </div>
      <div class="h2">一、判断题（10 题）</div>
      ${JUDGE.map((q, i) => renderJudge(q, i)).join("")}
      <div class="h2">二、单选题（15 题）</div>
      ${SINGLE.map((q, i) => renderSingle(q, i)).join("")}`;
  }
  function renderJudge(q, i) {
    const r = state.judge[i];
    const correct = q.a;
    const mark = (val) => {
      const chosen = val, ok = chosen === correct;
      return `class="opt ${r ? (val === correct ? "correct" : (r.val === val ? "wrong" : "")) : ""}"`;
    };
    return `<div class="card q-card ${r && !r.ok ? "is-wrong" : ""}" data-ch="${q.ch}" data-wrong="${r ? (r.ok ? 0 : 1) : 0}">
      <div class="q-head"><div class="q-meta">判断题 ${i + 1} · ${chName(q.ch)}</div>${r ? `<span class="pill ${r.ok ? "ok" : "bad"}">${r.ok ? "答对" : "答错"}</span>` : ""}</div>
      <div class="q-text">${esc(q.q)}</div>
      <div class="judge-row">
        <button ${r ? "disabled" : ""} data-i="${i}" data-v="1" ${mark(true)}>√ 正确</button>
        <button ${r ? "disabled" : ""} data-i="${i}" data-v="0" ${mark(false)}>× 错误</button>
      </div>
      ${r ? `<div class="exp ${r.ok ? "ok" : "bad"}"><b>答案：${correct ? "√" : "×"}</b>　${esc(q.exp)}</div>${q.doubt ? doubtNote() : ""}` : ""}
    </div>`;
  }
  function renderSingle(q, i) {
    const r = state.single[i];
    const L = "ABCD";
    return `<div class="card q-card ${r && !r.ok ? "is-wrong" : ""}" data-ch="${q.ch}" data-wrong="${r ? (r.ok ? 0 : 1) : 0}">
      <div class="q-head"><div class="q-meta">单选题 ${i + 1} · ${chName(q.ch)}</div>${r ? `<span class="pill ${r.ok ? "ok" : "bad"}">${r.ok ? "答对" : "答错"}</span>` : ""}</div>
      <div class="q-text">${esc(q.q)}</div>
      <div class="opts">${q.opts.map((o, k) => {
        let cls = "opt";
        if (r) { if (k === q.a) cls += " correct"; else if (k === r.val) cls += " wrong"; }
        return `<button ${r ? "disabled" : ""} class="${cls}" data-i="${i}" data-k="${k}"><span class="letter">${L[k]}</span><span>${o.length > 80 ? `<code>${esc(o)}</code>` : esc(o)}</span></button>`;
      }).join("")}</div>
      ${r ? `<div class="exp ${r.ok ? "ok" : "bad"}"><b>答案：${L[q.a]}</b>　${esc(q.exp)}</div>${q.doubt ? doubtNote() : ""}` : ""}
    </div>`;
  }
  const doubtNote = () => `<div class="doubt">⚠ 这道题的<b>配套答案与常规理解有出入</b>，解析里已说明，考试时以老师课堂讲解为准，建议向老师确认。</div>`;

  /* ---------- calc / short / analysis / cases ---------- */
  function pageCalc() {
    return `<h1 class="page-title">计算题</h1>
      <p class="page-sub">题库 8 道计算题，每题按“步骤 → 答案”展示。先自己算，再点开核对。</p>
      <div class="quiz-toolbar"><button class="btn small" id="openAll">展开全部</button><button class="btn small" id="closeAll">收起全部</button><span class="muted small">公式汇总见各章“必背结论”</span></div>
      ${CALC.map((c) => `<div class="card"><div class="q-head"><div class="q-meta">计算题 ${c.no} · ${chLink(c.ch)}</div></div>
        <div class="q-text">${esc(c.title)}</div>
        <ul class="given">${c.given.map((g) => `<li>题目：${esc(g)}</li>`).join("")}</ul>
        ${c.parts.map((p, k) => `<details class="part"><summary>（${k + 1}）${esc(p.q)}</summary><div class="body"><ol class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><div class="answer">答：${esc(p.ans)}</div></div></details>`).join("")}
      </div>`).join("")}`;
  }
  function pageShort() {
    return `<h1 class="page-title">简答题</h1>
      <p class="page-sub">期末卷 5 题 + 题库补充 3 题。先口述要点，再展开对照标准答案。</p>
      ${SHORT.map((s) => `<div class="card"><div class="q-head"><div class="q-meta">简答题 ${s.no} · ${chLink(s.ch)}</div></div>
        <div class="q-text">${esc(s.q)}</div>
        <div class="tag-row">${s.key.map((k) => `<span class="tag-chip">${esc(k)}</span>`).join("")}</div>
        <details class="part"><summary>查看标准答案</summary><div class="body"><ol>${s.ans.map((a) => `<li>${esc(a)}</li>`).join("")}</ol></div></details>
      </div>`).join("")}`;
  }
  function pageAnalysis() {
    return `<h1 class="page-title">分析题</h1>
      <p class="page-sub">按“结论 → 依据 → 代价 / 影响”三步作答。先自己分析，再对照答案。</p>
      ${ANALYSIS.map((a) => `<div class="card"><div class="q-head"><div class="q-meta">分析题 ${a.no} · ${chLink(a.ch)} · ${esc(a.title)}</div></div>
        <div class="q-text">${esc(a.q)}</div>
        <div class="tag-row">${a.key.map((k) => `<span class="tag-chip">${esc(k)}</span>`).join("")}</div>
        <details class="part"><summary>查看参考答案</summary><div class="body"><ol>${a.ans.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div></details>
      </div>`).join("")}`;
  }
  function pageCases() {
    return `<h1 class="page-title">综合应用题</h1>
      <p class="page-sub">答题模板：<b>① 特点分析 → ② 数据库选型 → ③ 选型理由 → ④ 详细设计 → ⑤ 保障措施</b>。每题先自己写，再对照。</p>
      ${CASES.map((c, i) => `<div class="card"><div class="q-head"><div class="q-meta">综合题 ${i + 1} · ${chLink(c.ch)}</div></div>
        <div class="q-text">${esc(c.title)}</div>
        <div class="case-scenario">${esc(c.scenario)}</div>
        ${c.parts.map((p) => `<details class="part"><summary>${esc(p.q)}</summary><div class="body"><ol>${p.ans.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div></details>`).join("")}
      </div>`).join("")}`;
  }

  /* ---------- cards ---------- */
  let cardIdx = 0, cardFilter = 0, cardUnknownOnly = false, flipped = false;
  function pageCards() {
    return `<h1 class="page-title">速记卡</h1>
      <p class="page-sub">点击卡片翻面，然后选择“认识”或“不认识”，已掌握的卡片可在“只看未掌握”中过滤。</p>
      <div class="quiz-toolbar">
        <span class="muted small">章节：</span>
        <select id="cardCh" class="btn small"><option value="0">全部</option>${CHAPTERS.map((c) => `<option value="${c.id}" ${cardFilter === c.id ? "selected" : ""}>第${c.id}章 ${esc(c.title)}</option>`).join("")}</select>
        <label class="toggle"><input type="checkbox" id="cardUnknown" ${cardUnknownOnly ? "checked" : ""}> 只看未掌握</label>
        <div class="spacer"></div><span class="score-bar">已掌握 <b>${state.known.length}</b> / ${CARDS.length}</span>
      </div>
      <div class="fc-wrap"><div class="fc" id="fc"><div class="fc-inner"><div class="fc-face fc-front"><div class="fc-label">问题 · 点击翻面</div><div id="fcFront"></div></div><div class="fc-face fc-back"><div class="fc-label">答案</div><div id="fcBack"></div></div></div></div>
      <div class="score-bar" id="fcPos"></div>
      <div class="fc-actions"><button class="btn" id="fcPrev">上一张</button><button class="btn" id="fcFlip">翻面</button><button class="btn primary" id="fcKnow">认识 ✔</button><button class="btn" id="fcDont">不认识</button></div></div>`;
  }
  function cardList() { return CARDS.map((c, i) => ({ c, i })).filter(({ c }) => (cardFilter === 0 || c.ch === cardFilter) && (!cardUnknownOnly || !state.known.includes(CARDS.indexOf(c)))); }
  function showCard() {
    const list = cardList();
    if (!list.length) { $("#fcFront").textContent = "没有符合条件的卡片"; $("#fcBack").textContent = ""; $("#fcPos").textContent = ""; return; }
    if (cardIdx >= list.length) cardIdx = 0;
    const { c, i } = list[cardIdx];
    $("#fcFront").textContent = c.f; $("#fcBack").textContent = c.b;
    $("#fcPos").textContent = `${cardIdx + 1} / ${list.length} · ${chName(c.ch)}${state.known.includes(i) ? " · 已掌握" : ""}`;
    $("#fc").classList.remove("flipped"); flipped = false;
  }

  /* ---------- video ---------- */
  function pageVideo() {
    const V = window.VIDEO || {};
    if (!V.src) return `<h1 class="page-title">讲解视频</h1><div class="alert">视频正在生成中，稍后刷新。</div>`;
    return `<h1 class="page-title">讲解视频 · 全书串讲</h1>
      <p class="page-sub">配音：云希（Edge TTS）· 字幕已烧录进画面 · 时长约 ${esc(V.duration)} · <a href="${esc(V.srt)}" download>下载 SRT 字幕</a></p>
      <div class="video-wrap"><video controls id="lecture" preload="metadata" src="${esc(V.src)}"></video></div>
      <div class="chap-jumps">${V.chapters.map((c) => `<button class="btn small" data-t="${c.sec}">第${c.id}章 ${esc(CHAPTERS.find(x => x.id === c.id).title)} · ${esc(c.time)}</button>`).join("")}</div>
      <div class="card" style="margin-top:18px"><div class="h2" style="margin-top:0">怎么用这个视频</div><ul class="list">
        <li>第一遍：按章节跳转看，看完一章就去做对应的<a href="#/quiz/single">选择题</a>。</li>
        <li>第二遍：重点看“考点 / 易错”片段，配合<a href="#/cards">速记卡</a>回忆。</li>
        <li>计算题部分会逐题演算，建议先暂停自己做一遍。</li></ul></div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const hash = location.hash || "#/home";
    const [path, qs] = hash.slice(1).split("?");
    const main = $("#main");
    let html = "";
    if (path === "/home") html = pageHome();
    else if (path === "/chapters") html = pageChapters();
    else if (path.startsWith("/chapter/")) html = pageChapter(parseInt(path.split("/")[2]));
    else if (path === "/quiz/single") html = pageQuiz();
    else if (path === "/short") html = pageShort();
    else if (path === "/calc") html = pageCalc();
    else if (path === "/analysis") html = pageAnalysis();
    else if (path === "/cases") html = pageCases();
    else if (path === "/cards") { cardIdx = 0; html = pageCards(); }
    else if (path === "/video") html = pageVideo();
    else html = pageHome();
    main.innerHTML = html;
    setActiveNav();
    window.scrollTo(0, 0);
    bind(hash);
  }

  function bind(hash) {
    document.onkeydown = null;
    const q = (s) => $(s);
    const examDate = q("#examDate"); if (examDate) examDate.onchange = () => { state.examDate = examDate.value; store.set("examDate", state.examDate); route(); };
    const mark = q("#markRead"); if (mark) { mark.onclick = (e) => { e.preventDefault(); const id = parseInt(location.hash.split("/")[2]); const i = state.read.indexOf(id); i >= 0 ? state.read.splice(i, 1) : state.read.push(id); save(); route(); }; }
    const reset = q("#resetQuiz"); if (reset) reset.onclick = () => { if (confirm("清空所有选择题的答题记录？")) { state.single = {}; state.judge = {}; save(); route(); } };
    const only = q("#onlyWrong"); if (only) only.onchange = () => document.querySelectorAll(".q-card").forEach((c) => c.style.display = only.checked && c.dataset.wrong !== "1" ? "none" : "");
    document.querySelectorAll(".q-card .opt").forEach((b) => b.onclick = () => {
      const el = b.closest(".q-card");
      const pos = Array.from(document.querySelectorAll(".q-card")).indexOf(el);
      const i = +b.dataset.i;
      if (b.dataset.v !== undefined) { const v = b.dataset.v === "1"; state.judge[i] = { val: v, ok: v === JUDGE[i].a }; }
      else { const k = +b.dataset.k; state.single[i] = { val: k, ok: k === SINGLE[i].a }; }
      save(); route();
      const cards = document.querySelectorAll(".q-card");
      const target = cards[Math.min(pos + 1, cards.length - 1)];
      if (only.checked) document.querySelectorAll(".q-card").forEach((c) => c.style.display = c.dataset.wrong === "1" ? "" : "none");
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 10, behavior: "smooth" });
    });
    const openAll = q("#openAll"); if (openAll) openAll.onclick = () => document.querySelectorAll("details.part").forEach((d) => d.open = true);
    const closeAll = q("#closeAll"); if (closeAll) closeAll.onclick = () => document.querySelectorAll("details.part").forEach((d) => d.open = false);
    // cards
    if (q("#fc")) {
      showCard();
      q("#fc").onclick = () => { flipped = !flipped; q("#fc").classList.toggle("flipped", flipped); };
      q("#fcFlip").onclick = () => { flipped = !flipped; q("#fc").classList.toggle("flipped", flipped); };
      q("#fcPrev").onclick = () => { const n = cardList().length; cardIdx = (cardIdx - 1 + n) % n; showCard(); };
      const know = (k) => { const list = cardList(); if (!list.length) return; const i = list[cardIdx].i; const ix = state.known.indexOf(i); if (k) { if (ix < 0) state.known.push(i); } else if (ix >= 0) state.known.splice(ix, 1); save(); if (cardUnknownOnly) { const n = cardList().length; if (cardIdx >= n) cardIdx = Math.max(0, n - 1); } else cardIdx = (cardIdx + 1) % cardList().length; showCard(); const sb = q(".fc-wrap .score-bar"); const top = document.querySelector(".quiz-toolbar .score-bar"); if (top) top.innerHTML = `已掌握 <b>${state.known.length}</b> / ${CARDS.length}`; };
      q("#fcKnow").onclick = () => know(true);
      q("#fcDont").onclick = () => know(false);
      q("#cardCh").onchange = (e) => { cardFilter = +e.target.value; cardIdx = 0; showCard(); };
      q("#cardUnknown").onchange = (e) => { cardUnknownOnly = e.target.checked; cardIdx = 0; showCard(); };
      document.onkeydown = (e) => { if (location.hash !== "#/cards") return; if (e.code === "Space") { e.preventDefault(); flipped = !flipped; q("#fc").classList.toggle("flipped", flipped); } if (e.code === "ArrowRight") q("#fcKnow").click(); };
    }
    // video
    const vid = q("#lecture");
    if (vid) {
      const t = new URLSearchParams(hash.split("?")[1] || "").get("t");
      const chapters = (window.VIDEO.chapters || []);
      const jump = (sec) => { vid.currentTime = sec; vid.play().catch(() => {}); window.scrollTo({ top: vid.getBoundingClientRect().top + window.scrollY - 20, behavior: "smooth" }); };
      document.querySelectorAll(".chap-jumps button").forEach((b) => b.onclick = () => jump(+b.dataset.t));
      if (t) { const c = chapters.find((x) => x.id === +t); vid.addEventListener("loadedmetadata", () => jump(c.sec)); }
    }
  }

  /* ---------- boot ---------- */
  $("#themeBtn").onclick = () => { const d = document.documentElement.dataset.theme === "dark"; document.documentElement.dataset.theme = d ? "" : "dark"; store.set("theme", d ? "" : "dark"); $("#themeBtn").textContent = d ? "切换深色模式" : "切换浅色模式"; };
  if (store.get("theme", "") === "dark") { document.documentElement.dataset.theme = "dark"; $("#themeBtn").textContent = "切换浅色模式"; }
  $("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
  buildNav();
  window.onhashchange = route;
  route();
})();
