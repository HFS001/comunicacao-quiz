(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fa = (s) => `<span class="fa-t">${esc(s)}</span>`; // Persian UI label, shown only when Persian is on
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------- Subject header ---------- */
  document.title = `${SUBJECT.title} — Treino IMT TVDE`;
  $("#subjTitle").textContent = SUBJECT.title;
  $("#subjIcon").textContent = SUBJECT.icon;
  $("#subjFa").textContent = SUBJECT.fa;
  const BEST = "bestScore:" + SUBJECT.id;

  /* ---------- Persian on/off (off by default) ---------- */
  const langBtn = $("#langToggle");
  const setLang = (on) => {
    document.body.classList.toggle("lang-fa", on);
    langBtn.setAttribute("aria-checked", on);
    store.set("faOn", on ? "1" : "0");
    requestAnimationFrame(() => $$(".seg").forEach(moveInd)); // labels change width
  };
  langBtn.addEventListener("click", () => setLang(!document.body.classList.contains("lang-fa")));

  // Per-question فا button: shows only that question's translation
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".fa-btn");
    if (b) { e.stopPropagation(); b.closest(".card").classList.toggle("show-fa"); }
  });

  /* ---------- Segmented controls (sliding indicator) ---------- */
  function moveInd(seg) {
    const act = $(".seg-btn.active", seg), ind = $(".seg-ind", seg);
    if (!act || !ind) return;
    ind.style.width = act.offsetWidth + "px";
    ind.style.transform = `translateX(${act.offsetLeft}px)`;
  }
  const activate = (seg, btn) => { $$(".seg-btn", seg).forEach((b) => b.classList.toggle("active", b === btn)); moveInd(seg); };
  window.addEventListener("resize", () => $$(".seg").forEach(moveInd));
  if (document.fonts) document.fonts.ready.then(() => $$(".seg").forEach(moveInd));
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => $$(".seg").forEach(moveInd));
    $$(".seg-btn").forEach((b) => ro.observe(b));
  }
  setLang(store.get("faOn") === "1");

  $$("#tabs .seg-btn").forEach((t) => t.addEventListener("click", () => {
    activate($("#tabs"), t);
    const quiz = t.dataset.mode === "quiz";
    $("#study").classList.toggle("hidden", quiz);
    $("#quiz").classList.toggle("hidden", !quiz);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!quiz) observeReveal();
  }));

  /* ---------- Shared question markup ---------- */
  const qHead = (num, q, extra = "") => `
    <div class="q-head">
      <span class="q-num">${num}</span>
      <div class="q-text">${esc(q.q)}<div class="fa">${esc(q.fa)}</div></div>
      ${extra}
      <button class="fa-btn" title="Ver tradução em persa">فا</button>
    </div>${q.img ? `<img class="q-img" src="${q.img}" alt="" loading="lazy">` : ""}`;
  const optLi = (o, cls = "", attrs = "", after = "") =>
    `<li class="opt ${cls}" ${attrs}><span class="dot"></span><div class="body">${esc(o[0])}${after}<div class="fa">${esc(o[1])}</div></div></li>`;

  /* ---------- Study mode ---------- */
  const studyList = $("#studyList");
  studyList.innerHTML = QUESTIONS.map((q, i) => `
    <article class="card reveal" data-search="${esc((q.q + " " + q.fa + " " + q.o.flat().join(" ")).toLowerCase())}">
      ${qHead(i + 1, q)}
      <ul class="opts">${q.o.map((o, j) => optLi(o, j === q.a ? "correct" : "")).join("")}</ul>
      <button class="btn btn-ghost show-btn">👁 Mostrar resposta ${fa("نمایش پاسخ")}</button>
    </article>`).join("");

  let io;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((c) => c.classList.add("in")); return; }
    io = io || new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.08 });
    $$(".reveal:not(.in)").forEach((c) => io.observe(c));
  }
  observeReveal();

  const updateCount = (n) => { $("#studyCount").textContent = `${n} de ${QUESTIONS.length} perguntas`; };
  updateCount(QUESTIONS.length);
  $("#search").addEventListener("input", (e) => {
    const term = e.target.value.trim().toLowerCase();
    let n = 0;
    $$(".card", studyList).forEach((c) => {
      const hit = !term || c.dataset.search.includes(term);
      c.classList.toggle("hidden", !hit);
      if (hit) { n++; c.classList.add("in"); }
    });
    updateCount(n);
  });

  $("#hideAnswers").addEventListener("change", (e) => {
    document.body.classList.toggle("hide-answers", e.target.checked);
    $$(".card.shown", studyList).forEach((c) => c.classList.remove("shown"));
  });
  studyList.addEventListener("click", (e) => {
    const b = e.target.closest(".show-btn");
    if (b) b.closest(".card").classList.add("shown");
  });

  /* ---------- Quiz mode ---------- */
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  $("#totalQ").textContent = QUESTIONS.length;
  const showBest = () => {
    const best = store.get(BEST);
    $("#bestScore").innerHTML = best ? `🏆 Melhor resultado: ${best}% ${fa("بهترین نتیجه")}` : "";
  };
  showBest();

  // order: question indices · optOrder[p]: option order · picks[p]: chosen option or null · cheats[p]: used cheat
  let order = [], optOrder = [], picks = [], cheats = [], pos = 0, wrong = [];

  const show = (id) => ["#quizStart", "#quizRun", "#quizEnd", "#review"].forEach((s) => $(s).classList.toggle("hidden", s !== id));

  const start = (indices) => {
    order = $("#shuffleQ").checked ? shuffle(indices) : indices.slice();
    optOrder = order.map((qi) => {
      let opts = QUESTIONS[qi].o.map((_, j) => j);
      const byPosition = QUESTIONS[qi].o.some(([pt]) => /R:\s?\d/.test(pt)); // "R:1 e R:3" only makes sense in the original order
      if ($("#shuffleO").checked && !byPosition) {
        const last = opts.filter((j) => /^(Todas|Ambas|Nenhuma) /i.test(QUESTIONS[qi].o[j][0])); // keep "all / none of the above" last
        opts = shuffle(opts.filter((j) => !last.includes(j))).concat(last);
      }
      return opts;
    });
    picks = order.map(() => null);
    cheats = order.map(() => false);
    pos = 0; wrong = [];
    show("#quizRun");
    render("next");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const score = () => picks.filter((p, i) => p !== null && p === QUESTIONS[order[i]].a).length;
  const answered = () => picks.filter((p) => p !== null).length;

  const render = (dir, justPicked = false) => {
    const qi = order[pos], q = QUESTIONS[qi], pick = picks[pos];
    const card = $("#quizCard");
    const keepFa = card.classList.contains("show-fa") && !dir;
    card.className = "card" + (pick !== null ? " answered" : "") + (keepFa ? " show-fa" : "");
    card.innerHTML = qHead(qi + 1, q) + `<ul class="opts">${optOrder[pos].map((j, k) => {
      let cls = "";
      if (pick !== null) cls = j === q.a ? "correct" : j === pick ? "wrong" : "";
      else if (cheats[pos] && j === q.a) cls = "hint";
      if (justPicked && (j === pick || j === q.a)) cls += " just";
      const style = dir ? `style="--i:${k}"` : `style="--i:0;animation:none;opacity:1"`;
      return optLi(q.o[j], cls, `data-j="${j}" ${style}`);
    }).join("")}</ul>`;
    if (justPicked) $$(".opt.just", card).forEach((li) => { li.style.animation = ""; });
    if (dir) { void card.offsetWidth; card.classList.add(dir === "prev" ? "slide-prev" : "slide-next"); }

    $("#qCounter").textContent = `${pos + 1} / ${order.length}`;
    $("#liveScore").textContent = `✓ ${score()}`;
    $("#progressBar").style.width = `${(answered() / order.length) * 100}%`;
    $("#prevBtn").disabled = pos === 0;
    $("#nextBtn").disabled = pos === order.length - 1;
    $("#cheatBtn").disabled = pick !== null;
    $("#cheatBtn").classList.toggle("on", cheats[pos]);
    $("#dots").innerHTML = order.map((qi2, i) => {
      const p = picks[i];
      const cls = [p === null ? "" : p === QUESTIONS[qi2].a ? "ok" : "bad", i === pos ? "cur" : "", cheats[i] ? "cheat" : ""].join(" ");
      return `<button data-p="${i}" class="${cls}" aria-label="Pergunta ${i + 1}">${i + 1}</button>`;
    }).join("");
  };

  const goTo = (p) => {
    if (p < 0 || p >= order.length || p === pos) return;
    const dir = p > pos ? "next" : "prev";
    pos = p;
    render(dir);
  };

  $("#quizCard").addEventListener("click", (e) => {
    const li = e.target.closest(".opt");
    if (!li || picks[pos] !== null) return;
    picks[pos] = +li.dataset.j;
    render(null, true);
  });
  $("#dots").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) goTo(+b.dataset.p); });
  $("#prevBtn").addEventListener("click", () => goTo(pos - 1));
  $("#nextBtn").addEventListener("click", () => goTo(pos + 1));
  $("#cheatBtn").addEventListener("click", () => {
    if (picks[pos] !== null) return;
    cheats[pos] = !cheats[pos];
    render(null);
  });
  document.addEventListener("keydown", (e) => {
    if ($("#quizRun").classList.contains("hidden") || !$("#modal").classList.contains("hidden") || e.target.matches("input")) return;
    if (e.key === "ArrowLeft") goTo(pos - 1);
    if (e.key === "ArrowRight") goTo(pos + 1);
  });

  /* ---------- Modal (custom confirm; works in every browser) ---------- */
  const askFinish = (left) => new Promise((resolve) => {
    $("#modalTitle").innerHTML = `Terminar o teste? ${fa("آزمون تمام شود؟")}`;
    $("#modalText").innerHTML = `Ainda tem <b>${left}</b> pergunta(s) sem resposta. Vão contar como erradas.` +
      `<br>${fa(`${left} سؤال بی‌پاسخ مانده و اشتباه حساب می‌شود.`)}`;
    $("#modal").classList.remove("hidden");
    const done = (v) => { $("#modal").classList.add("hidden"); $("#modalYes").onclick = $("#modalNo").onclick = $("#modal").onclick = null; resolve(v); };
    $("#modalYes").onclick = () => done(true);
    $("#modalNo").onclick = () => done(false);
    $("#modal").onclick = (e) => { if (e.target.id === "modal") done(false); };
  });

  $("#finishBtn").addEventListener("click", async () => {
    const left = order.length - answered();
    if (left > 0 && !(await askFinish(left))) return;
    finish();
  });

  const countUp = (el, to, ms = 1200) => {
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const finish = () => {
    show("#quizEnd");
    window.scrollTo({ top: 0, behavior: "smooth" });
    const total = order.length, s = score(), skip = total - answered(), bad = total - s - skip;
    const cheated = cheats.filter(Boolean).length;
    wrong = order.filter((qi, i) => picks[i] !== QUESTIONS[qi].a); // wrong + unanswered
    const pct = Math.round((s / total) * 100);

    $$(".stat").forEach((st) => { st.style.animation = "none"; void st.offsetWidth; st.style.animation = ""; });
    countUp($("#finalPct"), pct);
    [["#stOk", s], ["#stBad", bad], ["#stSkip", skip], ["#stCheat", cheated]].forEach(([id, v]) => countUp($(id), v, 900));
    const fg = $("#ringFg");
    fg.style.transition = "none"; fg.style.strokeDashoffset = 326.7; void fg.getBoundingClientRect();
    fg.style.transition = ""; requestAnimationFrame(() => { fg.style.strokeDashoffset = 326.7 * (1 - pct / 100); });

    $("#endMsg").innerHTML = pct >= 80 ? `Excelente! 🎉 ${fa("عالی!")}`
      : pct >= 50 ? `Muito bem! 👏 ${fa("آفرین!")}`
      : `Continue a praticar 💪 ${fa("به تمرین ادامه دهید")}`;
    $("#retryWrong").classList.toggle("hidden", wrong.length === 0);
    if (total === QUESTIONS.length && pct > (+store.get(BEST) || 0)) store.set(BEST, pct);
    showBest();
    if (pct >= 50) setTimeout(confetti, 500);
  };

  /* ---------- Review answers ---------- */
  let filter = "all";
  const renderReview = () => {
    const html = order.map((qi, i) => {
      const q = QUESTIONS[qi], p = picks[i];
      const st = p === null ? "skip" : p === q.a ? "ok" : "bad";
      if ((filter === "ok" && st !== "ok") || (filter === "wrong" && st === "ok")) return "";
      const tag = { ok: `✓ Certa ${fa("درست")}`, bad: `✕ Errada ${fa("اشتباه")}`, skip: `— Sem resposta ${fa("بی‌پاسخ")}` }[st];
      return `<article class="card reveal">
        ${qHead(i + 1, q, `<span class="tag ${st}">${tag}</span>`)}
        <ul class="opts">${optOrder[i].map((j) => optLi(q.o[j],
          j === q.a ? "correct" : j === p ? "wrong" : "", "",
          j === p ? `<span class="your">a sua resposta ${fa("پاسخ شما")}</span>` : "")).join("")}</ul>
      </article>`;
    }).join("");
    $("#reviewList").innerHTML = html || `<p class="muted" style="text-align:center">Nada aqui ✨</p>`;
    observeReveal();
  };
  $("#reviewBtn").addEventListener("click", () => {
    $("#review").classList.remove("hidden");
    renderReview();
    moveInd($("#reviewFilter"));
    $("#review").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $$("#reviewFilter .seg-btn").forEach((b) => b.addEventListener("click", () => {
    filter = b.dataset.f; activate($("#reviewFilter"), b); renderReview();
  }));

  $("#startBtn").addEventListener("click", () => start(QUESTIONS.map((_, i) => i)));
  $("#retryWrong").addEventListener("click", () => start(wrong));
  $("#restartBtn").addEventListener("click", () => { show("#quizStart"); window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Confetti ---------- */
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = $("#confetti"), ctx = cv.getContext("2d");
    const W = (cv.width = innerWidth), H = (cv.height = innerHeight);
    const colors = ["#6d5dfc", "#9b5cff", "#e05cc8", "#16c79a", "#f59e0b", "#38bdf8"];
    const parts = Array.from({ length: 140 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.35,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4,
      s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0],
    }));
    let frames = 0;
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p) => {
        p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      if (++frames < 160) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    })();
  }
})();
