(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const toFaDigits = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

  /* ---------- Global Persian toggle ---------- */
  const globalFa = $("#globalFa");
  const setGlobalFa = (on) => {
    document.body.classList.toggle("show-fa", on);
    globalFa.setAttribute("aria-pressed", on);
    globalFa.textContent = on ? "فارسی ✓" : "فارسی";
    localStorage.setItem("showFa", on ? "1" : "0");
  };
  globalFa.addEventListener("click", () => setGlobalFa(!document.body.classList.contains("show-fa")));
  setGlobalFa(localStorage.getItem("showFa") === "1");

  // Per-card Persian toggle (event delegation)
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".btn-fa-sm");
    if (b) { e.stopPropagation(); b.closest(".card").classList.toggle("show-fa"); }
  });

  /* ---------- Tabs ---------- */
  document.querySelectorAll(".tab").forEach((t) =>
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
      $("#study").classList.toggle("hidden", t.dataset.mode !== "study");
      $("#quiz").classList.toggle("hidden", t.dataset.mode !== "quiz");
      window.scrollTo(0, 0);
    })
  );

  /* ---------- Study mode ---------- */
  const optHTML = ([pt, fa], cls = "") =>
    `<li class="opt ${cls}"><span class="dot"></span><div class="body">${esc(pt)}<div class="fa">${esc(fa)}</div></div></li>`;

  const studyList = $("#studyList");
  studyList.innerHTML = QUESTIONS.map((q, i) => `
    <article class="card" data-search="${esc((q.q + " " + q.fa + " " + q.o.flat().join(" ")).toLowerCase())}">
      <div class="q-head">
        <span class="q-num">${i + 1}</span>
        <div class="q-text">${esc(q.q)}<div class="fa">${esc(q.fa)}</div></div>
        <button class="btn-fa-sm" title="Ver tradução em persa">فا</button>
      </div>
      <ul class="opts">${q.o.map((o, j) => optHTML(o, j === q.a ? "correct" : "")).join("")}</ul>
      <button class="btn reveal hidden">Mostrar resposta <span class="fa-inline">نمایش پاسخ</span></button>
    </article>`).join("");

  $("#search").addEventListener("input", (e) => {
    const term = e.target.value.trim().toLowerCase();
    studyList.querySelectorAll(".card").forEach((c) =>
      c.classList.toggle("hidden", term && !c.dataset.search.includes(term)));
  });

  const hideAnswers = $("#hideAnswers");
  hideAnswers.addEventListener("change", () => {
    document.body.classList.toggle("hide-answers", hideAnswers.checked);
    studyList.querySelectorAll(".card").forEach((c) => {
      c.classList.remove("revealed");
      c.querySelector(".reveal").classList.toggle("hidden", !hideAnswers.checked);
    });
  });
  studyList.addEventListener("click", (e) => {
    const r = e.target.closest(".reveal");
    if (!r) return;
    const card = r.closest(".card");
    card.querySelectorAll(".opt.correct").forEach((o) => {
      o.style.background = "var(--green-soft)";
      o.querySelector(".dot").style.cssText = "background:var(--green);border-color:var(--green)";
      o.querySelector(".dot").textContent = "✓";
    });
    r.classList.add("hidden");
  });
  // reset inline reveal styles when toggling hide mode
  hideAnswers.addEventListener("change", () =>
    studyList.querySelectorAll(".opt.correct").forEach((o) => {
      o.style.background = ""; o.querySelector(".dot").style.cssText = ""; o.querySelector(".dot").textContent = "";
    }));

  /* ---------- Quiz mode ---------- */
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  $("#totalQ").textContent = QUESTIONS.length;
  $("#totalQfa").textContent = toFaDigits(QUESTIONS.length);
  const showBest = () => {
    const best = localStorage.getItem("bestScore");
    $("#bestScore").textContent = best ? `Melhor resultado: ${best}% · بهترین نتیجه: ${toFaDigits(best)}٪` : "";
  };
  showBest();

  let order = [], pos = 0, score = 0, wrong = [], answered = false;

  const start = (indices) => {
    order = $("#shuffleQ").checked ? shuffle(indices) : indices.slice();
    pos = 0; score = 0; wrong = [];
    $("#quizStart").classList.add("hidden");
    $("#quizEnd").classList.add("hidden");
    $("#quizRun").classList.remove("hidden");
    render();
  };

  const render = () => {
    answered = false;
    const qi = order[pos], q = QUESTIONS[qi];
    let opts = q.o.map((o, j) => ({ o, j }));
    // keep "Todas as respostas..." style answers last when shuffling
    if ($("#shuffleO").checked) {
      const last = opts.filter((x) => /^Todas as respostas/i.test(x.o[0]));
      opts = shuffle(opts.filter((x) => !last.includes(x))).concat(last);
    }
    const card = $("#quizCard");
    card.className = "card";
    card.innerHTML = `
      <div class="q-head">
        <span class="q-num">${qi + 1}</span>
        <div class="q-text">${esc(q.q)}<div class="fa">${esc(q.fa)}</div></div>
        <button class="btn-fa-sm" title="Ver tradução em persa">فا</button>
      </div>
      <ul class="opts">${opts.map(({ o, j }) =>
        `<li class="opt" data-j="${j}"><span class="dot"></span><div class="body">${esc(o[0])}<div class="fa">${esc(o[1])}</div></div></li>`).join("")}</ul>`;
    $("#qCounter").textContent = `Pergunta ${pos + 1} / ${order.length}`;
    $("#liveScore").textContent = `✓ ${score}`;
    $("#progressBar").style.width = `${(pos / order.length) * 100}%`;
    $("#nextBtn").disabled = true;
    $("#nextBtn").innerHTML = pos === order.length - 1
      ? 'Ver resultado <span class="fa-inline">دیدن نتیجه</span>'
      : 'Próxima <span class="fa-inline">بعدی</span>';
  };

  $("#quizCard").addEventListener("click", (e) => {
    const li = e.target.closest(".opt");
    if (!li || answered) return;
    answered = true;
    const qi = order[pos], correct = QUESTIONS[qi].a, picked = +li.dataset.j;
    $("#quizCard").classList.add("answered");
    $("#quizCard").querySelector(`.opt[data-j="${correct}"]`).classList.add("correct");
    if (picked === correct) score++;
    else { li.classList.add("wrong"); wrong.push(qi); }
    $("#liveScore").textContent = `✓ ${score}`;
    $("#nextBtn").disabled = false;
  });

  $("#nextBtn").addEventListener("click", () => {
    if (++pos < order.length) { render(); window.scrollTo(0, 0); return; }
    finish();
  });

  const finish = () => {
    $("#quizRun").classList.add("hidden");
    $("#quizEnd").classList.remove("hidden");
    $("#progressBar").style.width = "100%";
    const pct = Math.round((score / order.length) * 100);
    $("#finalPct").textContent = pct + "%";
    $(".ring").classList.toggle("bad", pct < 50);
    $("#endMsg").innerHTML = pct >= 50
      ? 'Parabéns! <span class="fa-inline">آفرین!</span>'
      : 'Continue a praticar <span class="fa-inline">به تمرین ادامه دهید</span>';
    $("#endDetail").innerHTML = `${score} de ${order.length} certas · <span class="fa-inline" dir="rtl">${toFaDigits(score)} از ${toFaDigits(order.length)} درست</span>`;
    $("#retryWrong").classList.toggle("hidden", wrong.length === 0);
    if (order.length === QUESTIONS.length) {
      const best = +localStorage.getItem("bestScore") || 0;
      if (pct > best) localStorage.setItem("bestScore", pct);
      showBest();
    }
  };

  $("#startBtn").addEventListener("click", () => start(QUESTIONS.map((_, i) => i)));
  $("#retryWrong").addEventListener("click", () => start(wrong));
  $("#restartBtn").addEventListener("click", () => {
    $("#quizEnd").classList.add("hidden");
    $("#quizStart").classList.remove("hidden");
  });
})();
